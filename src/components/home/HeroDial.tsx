"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";

/**
 * The half-circle dial, turned by scrolling. On computers the section is held in place while the dial runs through
 * the products (see .hero-pin). Elsewhere it turns as it passes through the screen. Every name opens its page.
 */
export function HeroDial({ items }: { items: { label: string; href: string }[] }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    const pin = el?.closest<HTMLElement>(".hero-pin");
    if (!el || !pin || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const names = [...el.querySelectorAll<HTMLElement>(".dial-item")];
    const last = names.length - 1;
    let start = 0;
    let end = 1;
    let frame = 0;
    let shown = -1;

    const turn = () => {
      frame = 0;
      const p = Math.min(1, Math.max(0, (window.scrollY - start) / (end - start))) * last;
      // Ease into each product, so the dial settles on a name the way a real one clicks into place.
      const step = Math.min(Math.floor(p), last - 1);
      const t = p - step;
      const at = step + t * t * (3 - 2 * t);
      if (Math.abs(at - shown) < 0.0005) return;
      shown = at;
      el.style.setProperty("--active", at.toFixed(4));
      names.forEach((name, i) => name.toggleAttribute("data-active", i === Math.round(at)));
    };
    const measure = () => {
      const held = pin.offsetHeight - (pin.firstElementChild as HTMLElement).offsetHeight;
      if (held > 40) {
        // Finish a little before the page moves on, so the last name is seen at rest.
        start = 0;
        end = Math.max(0, pin.offsetHeight - window.innerHeight) * 0.94;
      } else {
        const box = el.getBoundingClientRect();
        const centre = box.top + window.scrollY + box.height / 2;
        start = Math.max(0, centre - window.innerHeight * 0.72);
        end = Math.max(start + 240, centre - window.innerHeight * 0.3);
      }
      turn();
    };
    const queue = () => { frame ||= requestAnimationFrame(turn); };

    measure();
    const size = new ResizeObserver(measure);
    size.observe(pin);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", queue, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", queue);
    };
  }, []);

  return (
    <nav ref={root} className="dial" aria-label="Our products">
      <div className="dial-body" aria-hidden>
        <svg viewBox="-200 -200 400 400" className="dial-ring"><circle r="199" fill="none" stroke="currentColor" strokeOpacity=".22" strokeWidth=".6" /></svg>
        <svg viewBox="-200 -200 400 400" className="dial-ring dial-turn">
          <path d="M93.42-175.71A199 199 0 0 1 160.99-116.97" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          {Array.from({ length: 90 }, (_, i) => <line key={i} x1="95" x2={i % 10 ? 98 : 101} y1="0" y2="0" stroke="currentColor" strokeOpacity={i % 10 ? 0.28 : 0.65} strokeWidth=".7" transform={`rotate(${i * 4})`} />)}
        </svg>
        <span className="dial-disc" />
      </div>
      {items.map((item, i) => (
        <Link key={item.href} href={item.href} className="dial-item" data-active={i === 0 || undefined} style={{ "--i": i } as CSSProperties}>{item.label}</Link>
      ))}
    </nav>
  );
}
