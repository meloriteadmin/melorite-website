import { ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FinalCTA } from "@/components/site/FinalCTA";
import { PlainHero } from "@/components/site/sections";
import { PageTransition } from "@/components/animation/PageTransition";
import { Reveal } from "@/components/animation/Reveal";
import { Btn, CheckItem } from "@/components/ui/kit";
import { comparisonBySlug, comparisons } from "@/data/comparisons";
import { site } from "@/data/site";
import { jsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return comparisons.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; const item = comparisonBySlug(slug); return item ? pageMetadata(`/resources/comparisons/${slug}`, `${item.title} | CRM Comparison`, item.description) : {}; }

export default async function ComparisonPage({ params }: Props) {
  const { slug } = await params;
  const item = comparisonBySlug(slug);
  if (!item) notFound();
  const schema = { "@context": "https://schema.org", "@type": "Article", headline: item.title, description: item.description, mainEntityOfPage: `${site.url}/resources/comparisons/${item.slug}`, dateModified: "2026-10-29", author: { "@type": "Organization", name: site.name, url: site.url }, publisher: { "@id": `${site.url}/#organization` }, image: `${site.url}/opengraph-image` };
  return (
    <PageTransition>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <PlainHero crumbs={[{ name: "Resources", href: "/resources" }, { name: "Comparisons", href: "/resources/comparisons" }, { name: item.title }]} tag="Reviewed 29 October 2026" lines={[item.title]} body={item.summary}>
        <div className="tray">
          <div className="hidden gap-6 px-5 py-3 md:grid md:grid-cols-[.6fr_1fr_1fr]"><span className="text-mute">Area</span><span className="font-medium text-brand-600">Melorite</span><span className="font-medium">{item.competitor}</span></div>
          {item.rows.map((row) => <Reveal key={row.area} kind="card" className="panel grid gap-4 md:grid-cols-[.6fr_1fr_1fr] md:gap-6"><h2 className="text-[20px] leading-7 tracking-[-.04em]">{row.area}</h2><p><span className="mb-1 block text-[14px] text-brand-600 md:hidden">Melorite</span>{row.melorite}</p><p className="text-mute"><span className="mb-1 block text-[14px] md:hidden">{item.competitor}</span>{row.competitor}</p></Reveal>)}
        </div>
        <p className="mx-auto mt-6 max-w-[88ch] text-center text-[14px] text-mute">This comparison uses Melorite product information and the official {item.competitor} sources linked below. Features, limits and prices can change. Confirm the current edition, contract and implementation scope directly with each vendor.</p>
      </PlainHero>
      <section className="section">
        <div className="wrap grid gap-4 lg:grid-cols-2">{[["Melorite", item.chooseMelorite], [item.competitor, item.chooseCompetitor]].map(([name, points], i) => <Reveal key={name as string} kind="card" delay={i * 0.1} className={`panel-grey md:!p-8 ${i ? "" : "panel-accent"}`}><h2 className="t-title">Consider {name} when</h2><ul className="mt-8 grid gap-4">{(points as string[]).map((point) => <CheckItem key={point}>{point}</CheckItem>)}</ul></Reveal>)}</div>
      </section>
      <section className="section !pt-0">
        <div className="wrap"><Reveal kind="card" className="panel-grey grid gap-8 md:!p-8 lg:grid-cols-2"><div><h2 className="t-title">Official sources checked</h2><p className="t-body mt-4">Use these pages to confirm current capabilities, limits and pricing. Ask both vendors to demonstrate your real workflow and identify anything that depends on configuration, an add-on, an integration or custom work.</p><Btn href="/pricing" className="mt-6">How our pricing works</Btn></div><ul className="grid content-start gap-2">{item.sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer" className="panel flex items-center justify-between gap-4 transition-colors hover:text-brand-600">{source.label}<ExternalLink className="size-4 shrink-0" /></a></li>)}</ul></Reveal></div>
      </section>
      <FinalCTA title={`Compare Melorite and ${item.competitor} with your process in view`} text="A useful evaluation starts with the same lead, pipeline or property workflow in both demonstrations." />
    </PageTransition>
  );
}
