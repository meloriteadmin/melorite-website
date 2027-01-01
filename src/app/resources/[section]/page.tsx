import { notFound } from "next/navigation";
import { GitBranch, Layers, Users } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { resources, resourceSections } from "@/data/resources";
import { PageTransition } from "@/components/animation/PageTransition";
import { FinalCTA } from "@/components/site/FinalCTA";
import { CardTray, PlainHero } from "@/components/site/sections";
import { ResourceFeature } from "@/components/resources/ResourceFeature";
import { ResourceLibrary } from "@/components/resources/ResourceLibrary";
import { SectionNav } from "@/components/resources/SectionNav";
import { Intro } from "@/components/ui/kit";

export function generateStaticParams() { return resourceSections.map(({ slug }) => ({ section: slug })); }
export async function generateMetadata({ params }: PageProps<"/resources/[section]">) {
  const { section } = await params;
  const category = resourceSections.find((item) => item.slug === section);
  return category ? pageMetadata(`/resources/${section}`, `${category.title} | Melorite Business Resources`, category.description) : {};
}

const copy = {
  blog: { lines: ["Ideas for", "the everyday"], body: "Notes on sales, people and the work behind a growing business.", library: ["More from", "the blog"], cta: "Take the idea into your working day" },
  guides: { lines: ["Less guesswork,", "a clearer way forward"], body: "Practical guides for the whole workflow. Start with the records, connect the handoffs and give your team a process they can use.", library: ["Choose the work you", "want to get right"], cta: "Bring your workflow to life" },
  "case-studies": { lines: ["Different businesses,", "a clearer working day"], body: "Illustrative examples of how a focused workspace could bring a process together. These are fictional business scenarios, not verified customer stories.", library: ["Find a workflow", "close to yours"], cta: "Let’s talk about your business" },
} as const;

const lens = [
  { icon: Users, title: "The people", body: "Who needs the context, who decides and who acts next?" },
  { icon: Layers, title: "The information", body: "Which records must stay together for the process to work?" },
  { icon: GitBranch, title: "The handoff", body: "What tells the next person that the work is ready to move?" },
];

export default async function ResourceListing({ params }: PageProps<"/resources/[section]">) {
  const { section } = await params;
  const category = resourceSections.find((item) => item.slug === section);
  if (!category) notFound();
  const [featured, ...items] = resources.filter((item) => item.kind === section);
  const text = copy[category.slug];
  return (
    <PageTransition>
      <PlainHero crumbs={[{ name: "Resources", href: "/resources" }, { name: category.title }]} tag={category.title} lines={[text.lines[0], { text: text.lines[1], soft: true }]} body={text.body}>
        <SectionNav current={category.slug} />
        <ResourceFeature item={featured} />
      </PlainHero>
      <section className="section" aria-label={`${category.title} library`}><div className="wrap"><Intro align="left" lines={[...text.library]} className="mb-10" /><ResourceLibrary items={items} /></div></section>
      {section === "case-studies" && <section className="section"><div className="wrap"><Intro tag="How to read them" lines={["Look beyond the feature,", "follow the work"]} body="Every example connects a business challenge to a proposed process. Use it to ask better questions about your own setup." /><CardTray items={lens} columns={3} /></div></section>}
      <FinalCTA title={text.cta} text="Explore the Melorite product that fits your team in a focused demo." />
    </PageTransition>
  );
}
