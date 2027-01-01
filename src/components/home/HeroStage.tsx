"use client";

import Link from "next/link";
import { ArrowUpRight, Headset, Orbit, Stethoscope, Users } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const icons = { Users, Stethoscope, Headset, Orbit };
type Item = { slug: string; label: string; icon: keyof typeof icons; kicker: string; lead: string; href: string; demoHref: string };

/** The dial chooses a product, and the strip below shows it. */
export function HeroStage({ items, art, children }: { items: Item[]; art: ReactNode; children: ReactNode }) {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const held = useRef(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      const el = root.current;
      if (held.current || document.hidden || !el || el.matches(":has([data-pick]:hover, [data-pick] :focus-visible, [data-pick]:focus-visible)") || el.getBoundingClientRect().bottom < 200) return;
      setActive((i) => (i + 1) % items.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [items.length]);

  const choose = (i: number) => { held.current = true; setActive(i); };

  return (
    <div ref={root} className="stage" style={{ "--active": active } as CSSProperties}>
      <div className="stage-top">
        <div className="stage-copy">{children}</div>
        <div className="dial" role="group" aria-label="Choose a product">
          <div className="dial-body" aria-hidden>
            <svg viewBox="-200 -200 400 400" className="dial-ring">
              <circle r="198" fill="none" stroke="currentColor" strokeOpacity=".28" strokeWidth="1.2" />
              <g className="dial-turn">
                <path d="M92.95-174.82A198 198 0 0 1 160.19-116.38" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                {Array.from({ length: 72 }, (_, i) => <line key={i} x1="104" x2={i % 6 ? 108 : 112} y1="0" y2="0" stroke="currentColor" strokeOpacity={i % 6 ? 0.3 : 0.7} strokeWidth="1.2" transform={`rotate(${i * 5})`} />)}
              </g>
            </svg>
            <span className="dial-disc" />
          </div>
          {items.map((item, i) => (
            <button key={item.slug} type="button" data-pick aria-pressed={active === i} onClick={() => choose(i)} className="dial-item" style={{ "--k": i - active, "--n": Math.abs(i - active), opacity: [1, 0.82, 0.74, 0.66][Math.abs(i - active)] } as CSSProperties}>{item.label}</button>
          ))}
        </div>
      </div>

      <div className="stage-art">{art}</div>

      <div className="cell cell-product" data-pick>
        {items.map((item, i) => (
          <div key={item.slug} className="swap" data-on={active === i || undefined}>
            <p className="cell-label">{item.kicker}</p>
            <p className="cell-big">{item.label}</p>
            <div className="mt-auto flex items-end justify-between gap-4 pt-4">
              <p className="max-w-[27ch] text-[15px] leading-[1.45]">{item.lead}</p>
              <Link href={item.href} aria-label={`Open ${item.label}`} className="cell-go"><ArrowUpRight aria-hidden /></Link>
            </div>
          </div>
        ))}
      </div>

      <div className="cell cell-all" data-pick>
        <p className="cell-label">One connected platform</p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-3 pt-4">
          <p><span className="cell-big block">{items.length}</span><span className="text-[15px]">Products</span></p>
          <div className="flex pl-2">
            {items.map((item, i) => {
              const Icon = icons[item.icon];
              return <button key={item.slug} type="button" aria-label={`Show ${item.label}`} aria-pressed={active === i} onClick={() => choose(i)} className="cell-dot"><Icon aria-hidden /></button>;
            })}
          </div>
        </div>
      </div>

      <div className="cell cell-demo" data-pick>
        {items.map((item, i) => {
          const Icon = icons[item.icon];
          return (
            <div key={item.slug} className="swap" data-on={active === i || undefined}>
              <span className="cell-badge" aria-hidden><Icon /></span>
              <p className="text-[18px] font-medium tracking-[-.02em]">See {item.label} at work</p>
              <p className="mt-2 max-w-[38ch] text-[15px] leading-[1.45] text-white/75">Tell us how your team works today, and we’ll show you how {item.label} fits.</p>
              <Link href={item.demoHref} className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 pt-3 text-[15px] font-medium underline-offset-4 hover:underline">Book a demo <ArrowUpRight className="size-4" aria-hidden /></Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
