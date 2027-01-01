"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Item = { slug: string; label: string; href: string; art: ReactNode };

/** The dial names the products and the numbered tiles show them. Choosing one turns the dial and lights up its tile. */
export function HeroStage({ items, children }: { items: Item[]; children: ReactNode }) {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const held = useRef(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      const el = root.current;
      if (held.current || document.hidden || !el || el.matches(":has([data-pick]:hover, [data-pick]:focus-visible)") || el.getBoundingClientRect().bottom < 200) return;
      setActive((i) => (i + 1) % items.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [items.length]);

  const choose = (i: number) => { held.current = true; setActive(i); };

  return (
    <div ref={root} className="stage" style={{ "--active": active } as CSSProperties}>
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

      <ol className="tiles">
        {items.map((item, i) => (
          <li key={item.slug} data-active={active === i || undefined} style={{ "--i": i } as CSSProperties}>
            <Link href={item.href} data-pick onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <span className="tile-head"><span>{item.label}</span><b aria-hidden>{i + 1}</b></span>
              <span className="tile-art">{item.art}</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
