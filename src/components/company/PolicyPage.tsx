import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { PageTransition } from "@/components/animation/PageTransition";
import { Words } from "@/components/animation/Reveal";
import { Btn } from "@/components/ui/kit";
import { site } from "@/data/site";

export type PolicySection = { title: string; paragraphs: string[]; points?: string[] };
const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function PolicyPage({ title, intro, sections }: { title: string; intro: string; sections: PolicySection[] }) {
  return (
    <PageTransition>
      <Breadcrumbs items={[{ name: title }]} />
      <div className="wrap pb-[var(--section)] pt-12 md:pt-[72px]">
        <header className="intro !max-w-[760px]"><p className="tag a-rise">Last updated 30 October 2026</p><h1 className="t-h1 mt-5"><Words play="load" lines={[title]} /></h1><p className="t-body a-rise mt-5">{intro}</p></header>
        <div className="grid items-start gap-10 lg:grid-cols-[300px_1fr] lg:gap-16">
          <nav aria-label="On this page" className="panel-grey lg:sticky lg:top-6"><p className="font-medium">On this page</p><ol className="mt-3 grid text-[15px]">{sections.map((s) => <li key={s.title}><a className="block py-1.5 text-mute transition-colors hover:text-ink" href={`#${slug(s.title)}`}>{s.title}</a></li>)}</ol></nav>
          <article className="prose-m max-w-[760px]">
            {sections.map((section) => <section key={section.title} id={slug(section.title)} ><h2>{section.title}</h2>{section.paragraphs.map((p) => <p key={p}>{p}</p>)}{section.points && <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}</section>)}
            <aside className="panel-grey mt-14 md:!p-8"><p className="t-h3 !mt-0 text-ink">Questions about this policy?</p><p>Contact Melorite using the verified details on our contact page.</p><div className="mt-6 flex flex-wrap items-center gap-5"><Btn href="/contact">Contact Melorite</Btn>{site.contact.email && <a className="link text-ink" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>}</div></aside>
          </article>
        </div>
      </div>
    </PageTransition>
  );
}
