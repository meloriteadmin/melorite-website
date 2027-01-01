import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FinalCTA } from "@/components/site/FinalCTA";
import { PlainHero } from "@/components/site/sections";
import { PageTransition } from "@/components/animation/PageTransition";
import { Reveal } from "@/components/animation/Reveal";
import { SectionNav } from "@/components/resources/SectionNav";
import { comparisons } from "@/data/comparisons";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/resources/comparisons", "CRM & Real Estate Software Comparisons | Melorite", "Compare Melorite with Zoho CRM, TeleCRM, LeadSquared and Sell.Do using official vendor sources and a practical buying checklist.");

export default function ComparisonsPage() {
  return (
    <PageTransition>
      <PlainHero crumbs={[{ name: "Resources", href: "/resources" }, { name: "Comparisons" }]} tag="Comparisons" lines={["Compare the workflow,", { text: "not only the feature list", soft: true }]} body="A factual starting point for evaluating CRM and real estate software. Vendor capabilities and pricing change, so every guide links to the official sources used and explains what to verify in a demo.">
        <SectionNav current="comparisons" />
        <div className="tray md:grid-cols-2">{comparisons.map((item, i) => <Reveal key={item.slug} kind="card" delay={(i % 2) * 0.1} className="flex"><Link href={`/resources/comparisons/${item.slug}`} className="panel group flex min-h-[280px] w-full flex-col md:!p-7"><span className="flex items-start justify-between"><span className="pillet">Buying guide</span><ArrowUpRight className="size-6 text-mute transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span><h2 className="t-title mt-auto pt-8">{item.title}</h2><p className="t-body mt-3">{item.summary}</p></Link></Reveal>)}</div>
      </PlainHero>
      <FinalCTA title="Compare with your real workflow" text="Bring one lead, deal or property journey to a demo. We’ll show what Melorite supports and where configuration or custom work would be required." />
    </PageTransition>
  );
}
