import type { CSSProperties } from "react";
import { site } from "@/data/site";
import { productHref, products } from "@/data/products";
import { Words } from "@/components/animation/Reveal";
import { Backdrop, Btn } from "@/components/ui/kit";
import { heroArt, type HeroArtName } from "./HeroArt";
import { HeroStage } from "./HeroStage";

/** Gradient hero with a product dial on the left edge, a large headline and a staggered pair of numbered tile columns. */
export function Hero() {
  const items = products.map((p) => {
    const Art = heroArt[p.slug as HeroArtName];
    return { slug: p.slug, label: p.short, href: productHref(p.slug), art: <Art /> };
  });
  return (
    <section className="p-3 pt-2">
      <Backdrop scene="mesh" animate className="rounded-[24px]">
        <HeroStage items={items}>
          <h1 className="hero-title"><Words play="load" lines={["Software", "that fits", { text: "your business", soft: true }]} /></h1>
          <div className="a-rise mt-7 flex gap-5 lg:mt-9" style={{ "--d": ".15s" } as CSSProperties}>
            <span className="mt-[11px] h-[3px] w-8 shrink-0 bg-ink" aria-hidden />
            <p className="max-w-[30ch] text-[16px] leading-6">Focused products for sales teams, clinics, agencies and every business that runs on the phone.</p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Btn href={site.demoHref} tone="accent" arrow className="a-pop" style={{ "--d": ".55s" } as CSSProperties}>Book a demo</Btn>
            <Btn href="/products" tone="glass" className="a-pop min-h-12">View products</Btn>
          </div>
          <p className="stage-note a-fade" style={{ "--d": ".9s" } as CSSProperties}>Four products, one connected platform</p>
        </HeroStage>
      </Backdrop>
    </section>
  );
}
