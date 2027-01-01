"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProductSymbol } from "@/components/brand/ProductSymbol";
import { Backdrop, type SceneName } from "@/components/ui/kit";

export type Story = { slug: string; href: string; product: string; name: string; title: string; description: string; scene: SceneName };

/** Horizontal card track with previous and next buttons. */
export function StoryTrack({ items }: { items: Story[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { el.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  const move = (direction: number) => {
    const el = track.current;
    const card = el?.children[0] as HTMLElement | undefined;
    if (!el || !card) return;
    el.scrollBy({ left: direction * (card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0")), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <section className="section overflow-hidden" aria-label="Example workflows">
      <div className="wrap">
        <div className="intro-row">
          <div className="intro-left"><div data-reveal="up"><p className="tag">Workflows in practice</p></div><h2 className="t-h2 mt-5" data-reveal="up">What a clearer day looks like</h2><p className="t-body mt-5 max-w-[56ch]" data-reveal="up">Illustrative examples of real kinds of work. They describe a proposed setup, not customer results.</p></div>
          <div className="flex gap-2"><button type="button" className="round" aria-label="Previous examples" disabled={edge.start} onClick={() => move(-1)}><ArrowLeft className="size-4" /></button><button type="button" className="round" aria-label="More examples" disabled={edge.end} onClick={() => move(1)}><ArrowRight className="size-4" /></button></div>
        </div>
        <ul ref={track} className="slider" tabIndex={0} aria-label="Example workflow cards">
          {items.map((item, i) => (
            <li key={item.slug} data-reveal="right" style={{ "--d": `${Math.min(i, 3) * 0.1}s` } as React.CSSProperties}>
              <Link href={item.href} className="zoom block rounded-[24px]">
                <Backdrop scene={item.scene} className="[--l1:20%] [--l2:42%] max-[360px]:[--l2:56%] flex h-[480px] flex-col rounded-[24px] p-5">
                  <span className="flex items-center gap-2 text-[17px] font-medium tracking-[-.04em]"><ProductSymbol slug={item.product} className="size-8" />{item.name}</span>
                  <span className="mt-auto block"><span className="block text-[22px] leading-[1.32] tracking-[-.04em]">{item.title}</span><span className="mt-3 line-clamp-3 text-[15px] leading-[1.45] text-ink/85">{item.description}</span><span className="mt-6 block text-right text-[14px] text-ink/85">Illustrative example</span></span>
                </Backdrop>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
