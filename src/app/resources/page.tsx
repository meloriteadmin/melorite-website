import { pageMetadata } from "@/lib/seo";
import { resources, resourceSections } from "@/data/resources";
import { PageTransition } from "@/components/animation/PageTransition";
import { FinalCTA } from "@/components/site/FinalCTA";
import { PlainHero } from "@/components/site/sections";
import { ArticleCards } from "@/components/resources/ResourceCards";
import { ResourceFeature } from "@/components/resources/ResourceFeature";
import { SectionNav } from "@/components/resources/SectionNav";
import { Btn, Intro } from "@/components/ui/kit";

export const metadata = pageMetadata("/resources", "Business Software Resources, Articles & Guides", "Explore practical Melorite articles and guides for sales, real estate, clinics, agencies, commerce and AI calling. Find a clearer way to run everyday work.");

const headings: Record<string, string[]> = { blog: ["Fresh perspectives,", "practical ideas"], guides: ["The whole workflow,", "explained"], "case-studies": ["Business workflows", "in context"] };

export default function ResourcesPage() {
  return (
    <PageTransition>
      <PlainHero crumbs={[{ name: "Resources" }]} tag="Resources" lines={["A little perspective,", { text: "a better way to work", soft: true }]} body="Practical ideas, complete workflow guides and illustrative business examples. Find something useful for the work in front of you.">
        <SectionNav current="" />
        <ResourceFeature item={resources[0]} label="Featured" />
      </PlainHero>
      {resourceSections.map((section, i) => (
        <section key={section.slug} className="section">
          <div className="wrap">
            <div className="intro-row"><Intro align="left" tag={section.title} lines={headings[section.slug]} body={section.description} /><Btn href={`/resources/${section.slug}`}>View all</Btn></div>
            <ArticleCards items={resources.filter((item) => item.kind === section.slug).slice(i ? 0 : 1, i ? 3 : 4)} />
          </div>
        </section>
      ))}
      <FinalCTA title="Put the ideas to work" text="Find the Melorite product that fits your business, then explore it in a focused demo." />
    </PageTransition>
  );
}
