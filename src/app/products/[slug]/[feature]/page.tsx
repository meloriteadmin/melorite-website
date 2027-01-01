import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { productIcons } from "@/components/layout/MegaMenu";
import { FinalCTA } from "@/components/site/FinalCTA";
import { SplitHero, Workspace } from "@/components/site/sections";
import { PageTransition } from "@/components/animation/PageTransition";
import { Reveal } from "@/components/animation/Reveal";
import { CheckItem, Faq, Intro, productScene } from "@/components/ui/kit";
import { featurePage, featurePages } from "@/data/feature-pages";
import { productBySlug } from "@/data/products";
import { jsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string; feature: string }> };

export function generateStaticParams() {
  return featurePages.map(({ product, slug }) => ({ slug: product, feature: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, feature } = await params;
  const page = featurePage(slug, feature);
  return page ? pageMetadata(`/products/${slug}/${feature}`, `${page.title} | Melorite`, page.description) : {};
}

export default async function ProductFeaturePage({ params }: Props) {
  const { slug, feature } = await params;
  const page = featurePage(slug, feature);
  const product = productBySlug(slug);
  if (!page || !product) notFound();
  const siblings = featurePages.filter((item) => item.product === page.product && item.slug !== page.slug).slice(0, 3);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "SoftwareApplication", name: page.title, applicationCategory: "BusinessApplication", operatingSystem: "Web", url: `${site.url}/products/${slug}/${feature}`, description: page.description, publisher: { "@id": `${site.url}/#organization` } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: site.url }, { "@type": "ListItem", position: 2, name: "Products", item: `${site.url}/products` }, { "@type": "ListItem", position: 3, name: product.short, item: `${site.url}/products/${slug}` }, { "@type": "ListItem", position: 4, name: page.title, item: `${site.url}/products/${slug}/${feature}` }] },
      { "@type": "FAQPage", mainEntity: page.faqs.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
    ],
  };
  return (
    <PageTransition>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <SplitHero crumbs={[{ name: "Products", href: "/products" }, { name: product.short, href: `/products/${slug}` }, { name: page.title }]} schema={false} icon={productIcons[product.icon]} tag={page.eyebrow} lines={[page.title]} body={page.description} primary={{ label: "Book a demo", href: `/book-demo?product=${slug}` }} secondary={{ label: "How it works", href: "#how-it-works" }} scene={productScene[slug]}>
        <Workspace slug={slug} className="a-ring" />
      </SplitHero>
      <section id="how-it-works" className="section"><div className="wrap"><Intro tag="The outcome" lines={[page.promise]} /><ol className="tray grid-cols-2 lg:grid-cols-6">{page.workflow.map((step, i) => <Reveal as="li" key={step} kind="card" delay={i * 0.06} className="panel flex min-h-[150px] flex-col justify-between"><span className="t-mono !text-[14px] text-brand-600">{String(i + 1).padStart(2, "0")}</span><span className="text-[18px] leading-6 tracking-[-.03em]">{step}</span></Reveal>)}</ol></div></section>
      <section className="section"><div className="wrap"><Intro tag="Capabilities" lines={["What it helps", "your team do"]} /><div className="tray lg:grid-cols-3">{page.sections.map((section, i) => <Reveal key={section.title} kind="card" delay={i * 0.1} className={`panel flex flex-col md:!p-7 ${i === 1 ? "panel-accent" : ""}`}><h3 className="t-title">{section.title}</h3><p className={`mb-8 mt-4 ${i === 1 ? "text-white/90" : "text-mute"}`}>{section.body}</p><ul className="mt-auto grid gap-3">{section.points.map((point) => <CheckItem key={point}>{point}</CheckItem>)}</ul></Reveal>)}</div></div></section>
      <section className="section"><div className="wrap"><Intro tag="FAQ" lines={["Common questions"]} /><Faq items={page.faqs} /></div></section>
      <section className="section"><div className="wrap"><Intro tag="Related" lines={["Related capabilities"]} /><ul className="tray lg:grid-cols-3">{siblings.map((item) => <li key={item.slug} className="flex"><Link href={`/products/${item.product}/${item.slug}`} className="panel flex w-full items-center justify-between gap-4 transition-colors duration-300 hover:bg-brand hover:text-white"><span className="t-h3">{item.title}</span><ArrowUpRight className="size-6 shrink-0" /></Link></li>)}</ul></div></section>
      <FinalCTA href={`/book-demo?product=${slug}`} title={`See ${page.title.replace(/ Software$/, "")} in your workflow`} text="Bring one real process to the demo. We’ll show the relevant records, handoffs and setup questions." />
    </PageTransition>
  );
}
