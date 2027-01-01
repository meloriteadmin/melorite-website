import type { CSSProperties } from "react";
import Image from "next/image";
import { site } from "@/data/site";
import { productHref, products } from "@/data/products";
import { demoHrefForPath } from "@/lib/links";
import { Words } from "@/components/animation/Reveal";
import { Backdrop, Btn } from "@/components/ui/kit";
import { HeroStage } from "./HeroStage";

/** One rounded block: dial and headline on the gradient, a tall artwork panel on the right, and a strip of three cells below. */
export function Hero() {
  const items = products.map((p) => ({ slug: p.slug, label: p.short, icon: p.icon, kicker: p.kicker, lead: p.lead, href: productHref(p.slug), demoHref: demoHrefForPath(productHref(p.slug)) }));
  return (
    <section className="p-3 pt-2">
      <Backdrop scene="mesh" animate className="rounded-[24px]">
        <HeroStage items={items} art={<Image src="/hero/ribbons.webp" alt="" fill preload sizes="(min-width: 768px) 45vw, 50vw" />}>
          <h1 className="hero-title"><Words play="load" lines={["Software", "that fits", { text: "your business", soft: true }]} /></h1>
          <div className="a-rise mt-7 flex gap-5 lg:mt-8" style={{ "--d": ".15s" } as CSSProperties}>
            <span className="mt-[11px] h-[3px] w-8 shrink-0 bg-ink" aria-hidden />
            <p className="max-w-[30ch] text-[16px] leading-6">Focused products for sales teams, clinics, agencies and every business that runs on the phone.</p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Btn href={site.demoHref} tone="accent" arrow className="a-pop" style={{ "--d": ".55s" } as CSSProperties}>Book a demo</Btn>
            <Btn href="/products" tone="glass" className="a-pop min-h-12">View products</Btn>
          </div>
        </HeroStage>
      </Backdrop>
    </section>
  );
}
