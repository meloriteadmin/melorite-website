import { notFound } from "next/navigation";
import { pageMetadata, jsonLd } from "@/lib/seo";
import { resources, resourceHref } from "@/data/resources";
import { productBySlug, productHref } from "@/data/products";
import { site } from "@/data/site";
import { PageTransition } from "@/components/animation/PageTransition";
import { Reveal, Words } from "@/components/animation/Reveal";
import { ArticleCards, Cover, readingTime, resourceType } from "@/components/resources/ResourceCards";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { FinalCTA } from "@/components/site/FinalCTA";
import { Btn, Intro } from "@/components/ui/kit";

export function generateStaticParams() { return resources.map(item => ({ section: item.kind, slug: item.slug })); }
async function findResource(params: PageProps<"/resources/[section]/[slug]">["params"]) {
  const { section, slug } = await params;
  return resources.find(item => item.kind === section && item.slug === slug);
}
export async function generateMetadata({ params }: PageProps<"/resources/[section]/[slug]">) {
  const item = await findResource(params);
  if (!item) return {};
  const metadata = pageMetadata(resourceHref(item), item.title, item.description, true);
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article" as const } };
}
export default async function ResourceArticle({ params }: PageProps<"/resources/[section]/[slug]">) {
  const item = await findResource(params);
  if (!item) notFound();
  const product = productBySlug(item.product) ?? { slug: "", name: "Melorite products", short: "products", summary: site.tagline };
  const more = resources.filter((other) => other.slug !== item.slug && (other.product === item.product || other.kind === "guides")).slice(0, 3);
  const section = item.kind === "blog" ? "Blog" : item.kind === "guides" ? "Guides" : "Case Studies";
  const schema = { "@context": "https://schema.org", "@type": "Article", headline: item.title, description: item.description, mainEntityOfPage: `${site.url}${resourceHref(item)}`, author: { "@type": "Organization", name: site.name, url: site.url }, publisher: { "@id": `${site.url}/#organization` }, image: `${site.url}/opengraph-image`, articleSection: item.category };
  return (
    <PageTransition>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <Breadcrumbs items={[{ name: "Resources", href: "/resources" }, { name: section, href: `/resources/${item.kind}` }, { name: item.title }]} />
      <div className="wrap pt-12 md:pt-[72px]">
        <header className="intro !mb-10 !max-w-[860px]"><p className="tag a-rise">{item.category} · {readingTime(item)}</p><h1 className="t-h1 mt-5"><Words play="load" lines={[item.title]} /></h1><p className="t-body a-rise mt-5 max-w-[62ch]">{item.description}</p><p className="a-rise mt-4 text-[14px] text-mute">{resourceType(item)}</p></header>
        <Cover item={item} width={270} className="a-rise h-[340px] rounded-[24px] md:h-[520px]" />
        {item.example && <p className="panel-grey mx-auto mt-6 max-w-[976px] !py-4 text-center text-[15px]">Illustrative example · Fictional business scenario. The proposed implementation and intended outcomes below are not verified customer results.</p>}
        <div className="mx-auto mt-12 grid max-w-[1160px] items-start gap-10 lg:grid-cols-[280px_1fr] lg:gap-16">
          <nav aria-label="In this resource" className="panel-grey lg:sticky lg:top-6"><p className="font-medium">On this page</p><ol className="mb-5 mt-3 grid text-[15px]">{item.sections.map((part, i) => <li key={part.title}><a className="block py-1.5 text-mute transition-colors hover:text-ink" href={`#section-${i}`}>{part.title}</a></li>)}</ol><Btn href={productHref(product.slug)} className="w-full">See {product.short}</Btn></nav>
          <article className="prose-m min-w-0">
            {item.sections.map((part, i) => <section key={part.title} id={`section-${i}`} ><h2>{part.title}</h2>{part.paragraphs.map((copy) => <p key={copy}>{copy}</p>)}{part.steps.length > 0 && <ol>{part.steps.map((step) => <li key={step}>{step}</li>)}</ol>}</section>)}
            <Reveal as="div" kind="card"><aside className="on-dark mt-14 rounded-[24px] bg-ink p-6 text-white md:p-8"><p className="t-title !mt-0">{product.name}</p><p className="max-w-[52ch] text-white/80">{product.summary}</p><Btn href={productHref(product.slug)} tone="accent" className="mt-6 hover:!bg-white hover:!text-ink">Explore {product.short}</Btn></aside></Reveal>
          </article>
        </div>
      </div>
      <section className="section mt-10"><div className="wrap"><div className="intro-row"><Intro align="left" tag="Related" lines={["Keep reading"]} /><Btn href="/resources">View all</Btn></div><ArticleCards items={more} /></div></section>
      <FinalCTA href={product.slug ? `/book-demo?product=${product.slug}` : "/book-demo"} title="Bring your workflow to a demo" text="See the relevant product and discuss the setup your team needs." />
    </PageTransition>
  );
}
