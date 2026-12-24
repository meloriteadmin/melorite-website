import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { request } from 'node:http';
import { setTimeout } from 'node:timers/promises';
const base = process.env.SEO_TEST_URL || 'http://127.0.0.1:3187';
let server;
const pages = new Map();
const resourceData = await import('node:fs/promises').then(fs => fs.readFile(new URL('../src/data/resources.ts', import.meta.url), 'utf8'));
const resourceItems = JSON.parse(resourceData.split('export const resources: Resource[] = ')[1].split(';\nexport const resourceHref')[0]);
const resourcePaths = ['/resources', '/resources/blog', '/resources/guides', '/resources/case-studies', ...resourceItems.map(item => `/resources/${item.kind}/${item.slug}`)];
const canonicalOrigin = 'https://www.melorite.com';
const paths = ['/', '/products', ...['crm','clinic','ai-calling','orbit'].map(s => `/products/${s}`), '/platform', '/custom-solutions', '/company', '/contact', '/book-demo', ...resourcePaths, '/privacy', '/terms', '/security'];
const decode = value => value?.replaceAll('&amp;', '&').replaceAll('&#x27;', "'").replaceAll('&quot;', '"');
const attr = (html, attribute, value, target = 'content') => decode(html.match(new RegExp(`<[^>]*${attribute}="${value}"[^>]*${target}="([^"]+)"`))?.[1]);
const localRequest = (path, headers) => new Promise((resolve, reject) => {
  const target = new URL(base);
  const req = request({ hostname: target.hostname, port: target.port, path, method: 'GET', headers }, response => {
    response.resume();
    response.on('end', () => resolve(response));
  });
  req.on('error', reject);
  req.end();
});
before(async () => {
  if (!process.env.SEO_TEST_URL) {
    server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', '3187'], { stdio: 'ignore' });
    for (let i = 0; i < 60; i++) {
      if (server.exitCode !== null) throw new Error('Test server exited; build first or check port 3187.');
      try { if ((await fetch(base)).ok) break; } catch {}
      await setTimeout(250);
    }
  }
  for (const path of paths) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    pages.set(path, await response.text());
  }
});
after(() => server?.kill());
test('all public pages have unique metadata, clean canonicals, one H1 and matching social metadata', () => {
  const titles = new Set(), descriptions = new Set();
  for (const [path, html] of pages) {
    const title = decode(html.match(/<title>(.*?)<\/title>/s)?.[1]);
    const description = attr(html, 'name', 'description');
    assert.ok(title && description, path);
    assert.ok(!titles.has(title), `duplicate title: ${path}`); titles.add(title);
    assert.ok(!descriptions.has(description), `duplicate description: ${path}`); descriptions.add(description);
    assert.equal(attr(html, 'rel', 'canonical', 'href'), `${canonicalOrigin}${path === '/' ? '' : path}`, path);
    assert.equal(attr(html, 'property', 'og:title'), title, path);
    assert.equal(attr(html, 'property', 'og:description'), description, path);
    assert.equal(attr(html, 'name', 'twitter:title'), title, path);
    assert.equal(attr(html, 'name', 'twitter:description'), description, path);
    assert.equal(attr(html, 'property', 'og:url'), `${canonicalOrigin}${path === '/' ? '' : path}`, path);
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, path);
    assert.ok(!/name="robots" content="[^"]*noindex/.test(html), path);
  }
});
test('server-rendered structured data is valid and product breadcrumb matches visible navigation', () => {
  for (const [path, html] of pages) {
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]));
    const entities = schemas.flatMap(s => s['@graph'] || [s]);
    assert.ok(entities.some(s => s['@type'] === 'Organization'), path);
    if (path !== '/') assert.ok(entities.some(s => s['@type'] === 'BreadcrumbList'), path);
    if (/^\/products\/.+/.test(path)) {
      assert.ok(entities.some(s => s['@type'] === 'SoftwareApplication'), path);
      const breadcrumb = entities.find(s => s['@type'] === 'BreadcrumbList');
      assert.deepEqual(breadcrumb.itemListElement.map(s => s.name).slice(0,2), ['Home','Products']);
      assert.ok(html.includes(`/book-demo?product=${path.split('/').pop()}`), path);
    }
    assert.ok(!entities.some(s => s['@type'] === 'AggregateRating'), path);
  }
});
test('all rendered local links, fragment targets and image assets resolve', async () => {
  const urls = new Set();
  for (const [path, html] of pages) {
    for (const match of html.matchAll(/<(?:a|img)\b[^>]*(?:href|src)="([^"]+)"/g)) {
      const href = decode(match[1]);
      if (href.startsWith('#')) { assert.ok(html.includes(`id="${href.slice(1)}"`), `${path}: ${href}`); continue; }
      if (href.startsWith('/') && !href.startsWith('//')) urls.add(href);
    }
  }
  for (const href of urls) {
    const response = await fetch(base + href, { redirect: 'manual' });
    assert.equal(response.status, 200, href);
    const url = new URL(href, base);
    if (url.hash) assert.ok((await response.text()).includes(`id="${url.hash.slice(1)}"`), href);
  }
});
test('robots allows rendering assets and sitemap contains all clean public URLs without invented dates', async () => {
  const robots = await (await fetch(base + '/robots.txt')).text();
  assert.ok(!robots.includes('Disallow: /_next/'));
  assert.ok(robots.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`));
  const xml = await (await fetch(base + '/sitemap.xml')).text();
  assert.equal((xml.match(/<loc>/g) || []).length, paths.length);
  assert.ok(!xml.includes('<lastmod>'));
  for (const path of paths) assert.ok(xml.includes(`<loc>${canonicalOrigin}${path === '/' ? '' : path}</loc>`), path);
});
test('demo and custom enquiry query variants retain canonical metadata', async () => {
  for (const path of ['/book-demo?product=crm','/book-demo?type=custom-solution','/contact?enquiry=custom&product=custom-solution']) {
    const html = await (await fetch(base + path)).text();
    assert.equal(attr(html, 'rel', 'canonical', 'href'), `${canonicalOrigin}${path.split('?')[0]}`);
  }
});
test('legacy redirects reach direct equivalents; unknown resource and product paths return real 404s', async () => {
  for (const [source, dest] of [["/why-melorite", "/products"], ["/ai", "/products/ai-calling"], ["/ai/example", "/products/ai-calling"], ["/ai-agents", "/products/ai-calling"], ["/ai-calling", "/products/ai-calling"], ["/business-applications", "/products"], ["/business-applications/example", "/products"], ["/industries", "/products"], ["/industries/example", "/products"], ["/solutions/hospital", "/products/clinic"], ["/solutions/clinic", "/products/clinic"], ["/solutions/real-estate", "/products"], ["/solutions/marketing-agency", "/products"], ["/solutions/ecommerce", "/products"], ["/solutions/sales", "/products/crm"], ["/solutions", "/products"], ["/solutions/example", "/products"], ["/products/crm-growth", "/products/crm"], ["/products/real-estate-crm", "/products"], ["/products/clinic-management", "/products/clinic"], ["/products/agency-management", "/products"], ["/products/ecommerce", "/products"], ["/products/real-estate", "/products"], ["/products/agency", "/products"], ["/products/commerce", "/products"], ["/products/real-estate/lead-management", "/products"], ["/products/finance", "/products"], ["/products/hrms", "/products"], ["/products/projects", "/products"], ["/products/service", "/products"], ["/products/procurement-inventory", "/products"]]) {
    const response = await fetch(base + source, { redirect: 'manual' });
    assert.equal(response.status, 308, source);
    assert.equal(new URL(response.headers.get('location'), base).pathname, dest);
    assert.equal((await fetch(base + dest, { redirect: 'manual' })).status, 200);
  }
  for (const path of ['/does-not-exist','/products/does-not-exist','/resources/does-not-exist','/resources/blog/does-not-exist','/resources/case-studies/example']) {
    const response = await fetch(base + path);
    assert.equal(response.status, 404, path);
    assert.match(await response.text(), /noindex/);
  }
});
test('invalid and automated enquiry payloads are rejected without delivery', async () => {
  const headers = { 'Content-Type': 'application/json', 'x-forwarded-for': '192.0.2.123' };
  assert.equal((await fetch(base + '/api/enquiries', { method: 'POST', headers, body: '{}' })).status, 422);
  const body = { fullName: 'Local test', workEmail: 'test@example.invalid', phone: '', companyName: '', products: [], enquiryType: 'demo', message: 'Local validation check only', consent: true, website: 'automated', startedAt: Date.now() - 5000 };
  assert.equal((await fetch(base + '/api/enquiries', { method: 'POST', headers, body: JSON.stringify(body) })).status, 400);
});

test('navigation discovers the platform and resource articles link to products', () => {
  let platformLinks = 0;
  for (const [path, html] of pages) {
    if (path !== '/platform' && /href="\/platform(?:[?#"])/.test(html)) platformLinks++;
    if (/^\/resources\/(blog|guides|case-studies)\/.+/.test(path)) {
      const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]));
      assert.ok(schemas.some(s => s['@type'] === 'Article'), path);
      assert.ok(html.includes('href="/products/'), path);
    }
  }
  assert.ok(platformLinks >= 3, 'the platform should have meaningful internal links from multiple public pages');
});

test('canonical host is consistent across metadata, structured data and generated URLs', async () => {
  for (const [path, html] of pages) {
    assert.ok(!html.includes('https://melorite.com'), path);
  }
  const robots = await (await fetch(base + '/robots.txt')).text();
  const sitemap = await (await fetch(base + '/sitemap.xml')).text();
  assert.ok(!robots.includes('https://melorite.com'));
  assert.ok(!sitemap.includes('https://melorite.com'));
});

test('trust pages and privacy information are linked from conversion points', () => {
  const home = pages.get('/');
  assert.ok(home.includes('href="/privacy"'));
  assert.ok(home.includes('href="/terms"'));
  assert.ok(home.includes('href="/security"'));
  assert.ok(pages.get('/book-demo').includes('href="/privacy"'));
  assert.ok(pages.get('/contact').includes('href="/privacy"'));
});

test('the canonical host redirect preserves the path and query in one hop', async () => {
  if (process.env.SEO_TEST_URL) return;
  const apex = await localRequest('/platform?source=seo-test', { host: 'melorite.com' });
  assert.equal(apex.statusCode, 308);
  assert.equal(apex.headers.location, `${canonicalOrigin}/platform?source=seo-test`);
  const httpWww = await localRequest('/products/crm?source=seo-test', { host: 'www.melorite.com', 'x-forwarded-proto': 'http' });
  assert.equal(httpWww.statusCode, 308);
  assert.equal(httpWww.headers.location, `${canonicalOrigin}/products/crm?source=seo-test`);
});

test('sample case studies are explicitly labelled as fictional examples', () => {
  for (const item of resourceItems.filter(item => item.kind === 'case-studies')) {
    assert.equal(item.example, true, item.slug);
    const html = pages.get(`/resources/case-studies/${item.slug}`);
    assert.ok(html.includes('Illustrative example'), item.slug);
    assert.ok(html.includes('Fictional business scenario'), item.slug);
    assert.ok(html.includes('not verified customer results'), item.slug);
  }
});

test('all product pages replace audience and related-product promotions with the visual working details section', () => {
  for (const [path, html] of pages) {
    if (!/^\/products\/.+/.test(path)) continue;
    assert.ok(html.includes('The details that keep'), path);
    assert.ok(html.includes('One record. The whole context.'), path);
    assert.ok(!html.includes('Built for the people doing the work.'), path);
    assert.ok(!html.includes('Let AI Calling answer, qualify and update the CRM.'), path);
  }
});

test('requested routes retain their original design and navigation has no Contact Us CTA', () => {
  for (const [path, html] of pages) {
    if (path === '/' || path === '/contact' || path === '/book-demo' || path === '/products' || path.startsWith('/products/') || path === '/resources' || path.startsWith('/resources/')) {
      assert.ok(html.includes('data-original-design'), path);
      assert.ok(!html.includes('brand-product-hero'), path);
      assert.ok(!html.includes('brand-brief-stage'), path);
    }
    const header = html.match(/<header\b[\s\S]*?<\/header>/)?.[0] || '';
    assert.ok(!header.includes('Contact Us'), path);
  }
  assert.ok(pages.get('/custom-solutions').includes('data-custom-solution-design'));
});
