"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { productHref, products } from "@/data/products";
import { productIcons } from "@/components/layout/MegaMenu";
import { Mini, productMinis } from "@/components/visuals/MiniCards";
import { Backdrop, productScene } from "@/components/ui/kit";

/** Four product cards in a tray. The hovered or focused card widens and shows its preview. */
export function ProductRow() {
  const [active, setActive] = useState(0);
  return (
    <ul className="tray expand">
      {products.map((p, i) => {
        const Icon = productIcons[p.icon];
        return (
          <li key={p.slug} data-reveal="up" data-active={active === i} style={{ "--d": `${i * 0.08}s` } as React.CSSProperties} className="panel expand-card !p-0 max-xl:!transition-[opacity,transform]" onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
            <Link href={productHref(p.slug)} className="group flex h-full min-h-[230px] flex-col rounded-[inherit] p-5 xl:min-h-0">
              <span className="flex items-start justify-between"><span className="tile"><Icon /></span><ArrowUpRight className="size-5 text-mute transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 xl:hidden" /></span>
              <span className="expand-copy mt-auto block"><span className="t-h3 block">{p.menuLabel ?? p.short}</span><span className="mt-2 block text-[16px] leading-6 text-mute">{p.lead}</span></span>
            </Link>
            <div className="expand-visual hidden xl:block" aria-hidden>
              <Backdrop scene={productScene[p.slug]} className="grid h-full place-items-center rounded-xl"><Mini name={productMinis[p.slug][0]} width={196} className="shadow-xl" /></Backdrop>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
