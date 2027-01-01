"use client";

import { useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { ProductSymbol } from "@/components/brand/ProductSymbol";
import { productBySlug } from "@/data/products";
import { Btn, Backdrop, productScene } from "@/components/ui/kit";

type Props = { slug: string; title: string; steps: string[]; descriptions: readonly string[] };

/** Tabbed walk through the product's core workflow. */
export function ProductJourney({ slug, title, steps, descriptions }: Props) {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const select = (index: number, focus = false) => { setActive(index); if (focus) tabs.current[index]?.focus(); };
  const onKey = (event: React.KeyboardEvent) => {
    const next = ["ArrowDown", "ArrowRight"].includes(event.key) ? (active + 1) % steps.length : ["ArrowUp", "ArrowLeft"].includes(event.key) ? (active - 1 + steps.length) % steps.length : event.key === "Home" ? 0 : event.key === "End" ? steps.length - 1 : -1;
    if (next < 0) return;
    event.preventDefault();
    select(next, true);
  };

  return (
    <section className="section" aria-labelledby={`${id}-heading`}>
      <div className="wrap">
        <div className="intro"><div data-reveal="up"><p className="tag">Core workflow</p></div><h2 id={`${id}-heading`} className="t-h2 mt-5" data-reveal="up">{title}</h2></div>
        <div className="tray lg:grid-cols-[1fr_1.35fr]" data-reveal="card">
          <div className="panel flex flex-col">
            <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-1" role="tablist" aria-orientation="vertical" aria-label="Core workflow stages">
              {steps.map((step, i) => (
                <button type="button" key={step} ref={(node) => { tabs.current[i] = node; }} id={`${id}-tab-${i}`} role="tab" aria-selected={active === i} aria-controls={`${id}-panel`} tabIndex={active === i ? 0 : -1} onClick={() => select(i)} onKeyDown={onKey}
                  className={`flex min-h-[52px] items-center gap-3 rounded-xl px-3 text-left transition-colors duration-300 lg:gap-4 lg:px-4 ${active === i ? "bg-ink text-white" : "hover:bg-tray"}`}>
                  <span className={`t-mono !text-[13px] !tracking-normal ${active === i ? "text-white/70" : "text-mute"}`}>{String(i + 1).padStart(2, "0")}</span><span className="text-[15px] leading-tight lg:text-[18px] lg:tracking-[-.03em]">{step}</span>
                </button>
              ))}
            </div>
            <Btn href={`/book-demo?product=${slug}`} arrow className="mt-6 w-fit lg:mt-auto">See it in a demo</Btn>
          </div>
          <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} tabIndex={0} className="min-w-0 rounded-xl">
            <Backdrop scene={productScene[slug]} className="grid min-h-[460px] place-items-center rounded-xl p-5 lg:min-h-[540px]">
              <div key={active} className="a-ring w-full max-w-[460px] rounded-[20px] bg-white p-5 shadow-2xl" style={{ "--d": "0s", animationDuration: ".5s" } as React.CSSProperties}>
                <div className="flex items-center gap-3"><ProductSymbol slug={slug} className="size-9 text-brand" /><span className="font-medium">{productBySlug(slug)?.short}</span><span className="ml-auto text-[13px] text-mute">Step {active + 1} of {steps.length}</span></div>
                <div className="mt-4 h-1.5 rounded-full bg-tray"><div className="h-full rounded-full bg-brand transition-[width] duration-700" style={{ width: `${((active + 1) / steps.length) * 100}%` }} /></div>
                <h3 className="t-title mt-7">{steps[active]}</h3><p className="t-body mt-3">{descriptions[active]}</p>
                <div className="mt-7 grid gap-2">
                  <p className="flex items-center gap-3 rounded-xl bg-tray px-4 py-3 text-[15px]"><Check className="size-4 text-brand" />{active ? `Before this: ${steps[active - 1]}` : "This is where the record begins"}</p>
                  <p className="flex items-center gap-3 rounded-xl bg-tray px-4 py-3 text-[15px]"><ArrowRight className="size-4 text-brand" />{active < steps.length - 1 ? `Next: ${steps[active + 1]}` : "The history stays with the record"}</p>
                </div>
                <div className="mt-5 flex items-center justify-between"><span className="text-[13px] text-mute">Workflow illustration</span><span className="flex gap-2"><button type="button" className="round" aria-label="Previous workflow stage" disabled={active === 0} onClick={() => select(active - 1)}><ArrowLeft className="size-4" /></button><button type="button" className="round" aria-label="Next workflow stage" disabled={active === steps.length - 1} onClick={() => select(active + 1)}><ArrowRight className="size-4" /></button></span></div>
              </div>
            </Backdrop>
          </div>
        </div>
      </div>
    </section>
  );
}
