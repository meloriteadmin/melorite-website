import type { CSSProperties } from "react";
import Link from "next/link";
import { site } from "@/data/site";
import { productHref, products } from "@/data/products";
import { productIcons } from "@/components/layout/MegaMenu";
import { Words } from "@/components/animation/Reveal";
import { Mini, type MiniName } from "@/components/visuals/MiniCards";
import { Btn, Backdrop } from "@/components/ui/kit";

const ring: MiniName[] = ["scene", "report", "followUp", "appointments", "call", "approval", "tags", "pipeline", "statement", "prescription", "record", "mark"];

/** Full-height gradient with a turning ring of product cards, seen from inside the circle. */
export function Hero() {
  return (
    <section className="p-3 pt-2">
      <Backdrop scene="horizon" animate className="[--l1:calc(100%-384px)] [--l2:138px] max-[360px]:[--l1:calc(100%-408px)] max-[360px]:[--l2:162px] flex min-h-[calc(100svh-20px)] flex-col rounded-[24px] text-center md:min-h-[max(760px,calc(100svh-20px))]">
        <div className="flex flex-1 flex-col items-center justify-center px-5 pb-6 pt-[116px]">
          <h1 className="t-display"><Words play="load" lines={["Software that fits", { text: "your business", soft: true }]} /></h1>
          <p className="a-rise mt-5 max-w-[44ch] text-[16px] leading-6" style={{ "--d": ".45s" } as CSSProperties}>Focused products for sales teams, clinics, agencies and every business that runs on the phone.</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Btn href="/products" tone="glass" className="a-pop min-h-12">View products</Btn>
            <Btn href={site.demoHref} tone="accent" arrow className="a-pop" style={{ "--d": ".55s" } as CSSProperties}>Book a demo</Btn>
          </div>
        </div>
        <div className="a-ring" style={{ "--d": ".35s" } as CSSProperties} aria-hidden>
          <div className="ring-stage"><div className="ring-tilt"><div className="ring-spin">
            {[...ring, ...ring].map((name, i) => <div key={i} className="ring-card" style={{ "--i": i } as CSSProperties}><Mini name={name} width={128} style={{ borderRadius: 10 }} /></div>)}
          </div></div></div>
        </div>
        <div className="a-fade px-5 pb-10 pt-4" style={{ "--d": ".9s" } as CSSProperties}>
          <p>Four products, one connected platform</p>
          <ul className="mt-3 flex justify-center gap-2">{products.map((p) => { const Icon = productIcons[p.icon]; return <li key={p.slug}><Link href={productHref(p.slug)} aria-label={p.name} className="grid size-11 place-items-center rounded-full bg-white/70 transition-colors duration-300 hover:bg-ink hover:text-white"><Icon className="size-[18px]" /></Link></li>; })}</ul>
        </div>
      </Backdrop>
    </section>
  );
}
