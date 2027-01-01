import Link from "next/link";
import { ArrowUpRight, HeartHandshake, LayoutGrid, LockKeyhole, Puzzle, Settings2, Timer, TrendingUp } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { products, productHref, reasons } from "@/data/products";
import { productIcons } from "@/components/layout/MegaMenu";
import { PageTransition } from "@/components/animation/PageTransition";
import { Reveal } from "@/components/animation/Reveal";
import { FinalCTA } from "@/components/site/FinalCTA";
import { CardTray, StripHero, SplitSection } from "@/components/site/sections";
import { StorySlider } from "@/components/site/StorySlider";
import { Mini, productMinis } from "@/components/visuals/MiniCards";
import { Btn, Intro, Backdrop, productScene } from "@/components/ui/kit";

export const metadata = pageMetadata("/products", "Business Software Products", "Compare four focused Melorite products for sales, clinic, phone and agency workflows. Choose the software that fits your team.");

const reasonIcons = [Puzzle, Settings2, LayoutGrid, Timer, LockKeyhole, TrendingUp, HeartHandshake];

export default function ProductsPage() {
  return (
    <PageTransition>
      <StripHero crumbs={[{ name: "Products" }]} scene="mint" tag="Products" lines={["Different work,", { text: "the right workspace", soft: true }]} body="Four focused products for the people, conversations and everyday work that move your business forward." primary={{ label: "Book a demo", href: "/book-demo" }} secondary={{ label: "See the products", href: "#product-suite" }} cards={["pipeline", "appointments", "call", "approval", "report", "prescription", "tags", "followUp"]} />

      <section id="product-suite" className="section">
        <div className="wrap">
          <Intro tag="The suite" lines={["Made for your business,", "simple for your team"]} body="Start with the product closest to your work today and add another when you need it." />
          <div className="tray lg:grid-cols-2">
            {products.map((p, i) => {
              const Icon = productIcons[p.icon];
              const tall = i === 0 || i === 3;
              return (
                <Reveal key={p.slug} kind="card" delay={(i % 2) * 0.1} className={`flex ${i === 0 ? "lg:row-span-2" : ""} ${i === 3 ? "lg:col-span-2" : ""}`}>
                  <Link href={productHref(p.slug)} className={`panel zoom group flex w-full gap-5 !p-3 ${i === 0 ? "flex-col" : "flex-col md:flex-row"}`}>
                    <Backdrop scene={productScene[p.slug]} className={`grid shrink-0 place-items-center rounded-xl ${i === 0 ? "h-[300px] lg:h-auto lg:min-h-[420px] lg:flex-1" : i === 3 ? "h-[300px] md:h-auto md:min-h-[320px] md:w-1/2" : "h-[260px] md:h-auto md:min-h-[290px] md:w-[46%]"}`}>
                      <div className="flex gap-4 max-sm:scale-[.82]"><Mini name={productMinis[p.slug][0]} width={i === 0 ? 210 : 180} className="-rotate-3 shadow-2xl transition-transform duration-700 group-hover:rotate-0" />{tall && <Mini name={productMinis[p.slug][1]} width={i === 0 ? 210 : 180} className="-ml-20 mt-14 rotate-6 shadow-2xl transition-transform duration-700 group-hover:rotate-2" />}</div>
                    </Backdrop>
                    <div className="flex flex-1 flex-col p-2">
                      <div className="flex items-start justify-between"><span className="tile"><Icon /></span><ArrowUpRight className="size-6 text-mute transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></div>
                      <h3 className="t-title mt-auto pt-8">{p.name}</h3><p className="t-body mt-2 max-w-[48ch]">{p.summary}</p><p className="t-mono mt-5 !text-[13px] text-brand-600">{p.kicker}</p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <SplitSection tag="One platform" lines={["Focused products,", "connected when you need them"]} body="Each product understands a different kind of work. Underneath, they share the same approach to records, ownership, access and reporting." actions={<><Btn href="/platform" arrow>See the platform</Btn><Btn href="/custom-solutions" tone="grey">Custom solutions</Btn></>}>
        <Backdrop scene="silver" className="grid min-h-[420px] place-items-center rounded-[24px]"><div className="flex items-start max-sm:scale-[.78]"><Mini name="statement" width={210} className="a-float -rotate-6 shadow-2xl" /><Mini name="record" width={210} className="a-float -ml-14 mt-16 rotate-6 shadow-2xl" style={{ "--d": "-3s" } as React.CSSProperties} /></div></Backdrop>
      </SplitSection>

      <section className="section">
        <div className="wrap">
          <Intro tag="Why Melorite" lines={["Easy to start with,", "practical to work in"]} />
          <CardTray items={reasons.map(([title, body], i) => ({ title, body, icon: reasonIcons[i] })).slice(0, 6)} columns={3} />
        </div>
      </section>

      <StorySlider />
      <FinalCTA title="Find the Melorite product that fits your team" text="Tell us how your team works and we’ll show you the workspace that suits it." />
    </PageTransition>
  );
}
