import Link from "next/link";
import { ArrowUpRight, BookOpen, UsersRound } from "lucide-react";
import { resources, resourceHref } from "@/data/resources";
import { workflowCopy } from "@/data/workflows";
import { productSeo } from "@/data/seo";
import { site } from "@/data/site";
import type { ProductPageContent } from "@/data/product-pages";
import { productBySlug } from "@/data/products";
import { productDetails } from "@/data/product-details";
import { productIcons } from "@/components/layout/MegaMenu";
import { resourceType } from "@/components/resources/ResourceCards";
import { featureIcon } from "@/components/site/icons";
import { Reveal } from "@/components/animation/Reveal";
import { FinalCTA } from "@/components/site/FinalCTA";
import { CardTray, SplitHero, SplitSection, TagBand, Workspace } from "@/components/site/sections";
import { StorySlider } from "@/components/site/StorySlider";
import { VoiceDemo } from "@/components/site/VoiceDemo";
import { TiltedPair, productMinis } from "@/components/visuals/MiniCards";
import { Btn, CheckItem, Faq, Intro, Backdrop, productScene } from "@/components/ui/kit";
import { ProductJourney } from "./ProductJourney";
import { WorkingDetails } from "./WorkingDetails";

const relatedProducts: Record<string, string[]> = { crm: ["ai-calling"], clinic: ["ai-calling"], "ai-calling": ["crm", "clinic"], orbit: ["crm"] };
/** Orbit shares the published agency guides. */
const resourceTopic: Record<string, string> = { orbit: "agency" };

export function ProductPageView({ content }: { content: ProductPageContent }) {
  const { slug } = content;
  const detail = productDetails[slug];
  const topic = resourceTopic[slug] ?? slug;
  const resource = resources.find((item) => item.product === topic && item.kind === "guides") ?? resources.find((item) => item.product === topic)!;
  const product = productBySlug(slug)!;
  const demoLabel = `Book ${/^[aeiou]/i.test(product.short) ? "an" : "a"} ${product.short} demo`;
  const demoHref = `${site.demoHref}?product=${slug}`;
  const scene = productScene[slug];
  const minis = productMinis[slug];
  const explore = [
    ...(relatedProducts[slug] ?? []).map((other) => { const p = productBySlug(other)!; return { href: `/products/${other}`, type: "Product", title: productSeo[other].title, body: p.summary, Icon: productIcons[p.icon] }; }),
    { href: resourceHref(resource), type: resourceType(resource), title: resource.title, body: resource.description, Icon: BookOpen },
  ];

  return (
    <>
      <SplitHero crumbs={[{ name: "Products", href: "/products" }, { name: content.eyebrow }]} schema={false} icon={productIcons[product.icon]} tag={content.eyebrow} lines={[content.headline[0], { text: content.headline[1], soft: true }]} body={content.subhead} primary={{ label: demoLabel, href: demoHref }} secondary={{ label: "Features", href: "#features" }} scene={scene}>
        <Workspace slug={slug} variant="a" className="a-ring" />
      </SplitHero>

      <section className="section pb-0"><div className="wrap"><h2 className="sr-only">At a glance</h2><CardTray items={content.features.slice(0, 4).map((f, i) => ({ title: f.title, body: f.body, icon: featureIcon(f.title, i) }))} /></div></section>

      <SplitSection tag="The problem" lines={[content.problemTitle]} body={content.problemCopy.map((copy) => <p key={copy}>{copy}</p>)}>
        <Backdrop scene={scene} className="grid min-h-[400px] place-items-center rounded-[24px]"><TiltedPair back={minis[1]} front={minis[0]} /></Backdrop>
      </SplitSection>

      {slug === "ai-calling" && <VoiceDemo />}

      <ProductJourney slug={slug} title={detail.workflowTitle} steps={detail.workflow} descriptions={workflowCopy[slug]} />

      <section id="features" className="section">
        <div className="wrap">
          <Intro tag="Features" lines={[`Every ${content.workspace},`, "always up to date"]} body={content.showcaseOne.body} />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {content.features.map((f, i) => { const Icon = featureIcon(f.title, i); return <Reveal as="li" key={f.title} kind="card" delay={(i % 4) * 0.06} className="panel-grey flex min-h-[230px] flex-col"><span className="tile tile-white"><Icon /></span><h3 className="mt-auto pt-6 text-[20px] leading-[1.3] tracking-[-.04em]">{f.title}</h3><p className="t-body mt-2 text-[15px]">{f.body}</p><p className="mt-3 text-[13px] text-brand-600">{f.source}</p></Reveal>; })}
          </ul>
        </div>
      </section>

      {detail.perspectives && (
        <section className="section">
          <div className="wrap">
            <Intro tag={detail.perspectivesIntro?.eyebrow ?? "Inbound and outbound"} lines={[detail.perspectivesIntro?.title ?? "The right flow for every conversation"]} />
            <div className="tray lg:grid-cols-2">
              {detail.perspectives.map((panel, i) => <Reveal key={panel.label} kind="card" delay={i * 0.1} className={`panel flex flex-col md:!p-7 ${i ? "panel-accent" : ""}`}><p className="t-mono !text-[14px] opacity-85">{panel.label}</p><h3 className="t-title mt-4 max-w-[20ch]">{panel.title}</h3><ul className="mt-8 grid gap-3 sm:grid-cols-2">{panel.items.map((item) => <CheckItem key={item}>{item}</CheckItem>)}</ul></Reveal>)}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <Intro tag="Inside the workflow" lines={[`${product.short} workflows`, "in practice"]} body="The screen changes with the job at hand, while the underlying records stay connected." />
          <div className="grid gap-16 lg:gap-24">
            {detail.chapters.map((chapter, i) => (
              <div key={chapter.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <Reveal kind={i % 2 ? "right" : "left"} className={i % 2 ? "lg:order-2" : ""}>
                  {i === 0 ? <Workspace slug={slug} scene={scene} className="!rounded-[24px]" /> : <Backdrop scene={i === 1 ? "silver" : "tide"} className="grid min-h-[380px] place-items-center rounded-[24px] lg:min-h-[440px]"><TiltedPair back={minis[i === 1 ? 2 : 0]} front={minis[i === 1 ? 1 : 2]} width={214} /></Backdrop>}
                </Reveal>
                <Reveal><p className="tag">{chapter.eyebrow}</p><h3 className="t-title mt-5">{chapter.title}</h3><p className="t-body mt-4 max-w-[54ch]">{chapter.body}</p><ul className="mt-7 grid gap-3">{chapter.points.map((point) => <CheckItem key={point}>{point}</CheckItem>)}</ul></Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WorkingDetails slug={slug} />

      <section className="section !pt-0">
        <div className="wrap mb-6 flex items-center justify-center gap-3 text-center"><UsersRound className="size-5 text-brand" /><p>A good fit for</p></div>
        <TagBand items={detail.audiences} />
      </section>

      <StorySlider first={topic} />

      <section className="section"><div className="wrap"><Intro tag="FAQ" lines={["Common questions"]} /><Faq items={detail.faqs} /></div></section>

      <section className="section">
        <div className="wrap">
          <div className="intro-row"><Intro align="left" tag="Keep exploring" lines={["Where to look next"]} /><Btn href="/products">All products</Btn></div>
          <ul className={`tray ${explore.length > 2 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
            {explore.map(({ href, type, title, body, Icon }, i) => <Reveal as="li" key={href} kind="card" delay={i * 0.08} className="flex"><Link href={href} className="panel group flex min-h-[260px] w-full flex-col"><span className="flex items-start justify-between"><span className="tile"><Icon /></span><ArrowUpRight className="size-6 text-mute transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span><span className="mt-auto pt-8 text-[14px] text-mute">{type}</span><h3 className="t-h3 mt-1">{title}</h3><p className="t-body mt-2">{body}</p></Link></Reveal>)}
          </ul>
        </div>
      </section>
      <FinalCTA href={demoHref} label={demoLabel} title={`See ${content.eyebrow} with your own process`} text="Show us how the work runs today. We’ll walk through the parts of the product that make it clearer and easier for the whole team." />
    </>
  );
}
