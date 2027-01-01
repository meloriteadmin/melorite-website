"use client";

import { useId, useRef, useState } from "react";
import { CalendarCheck, Rocket, Settings2 } from "lucide-react";
import { TiltedPair, type MiniName } from "@/components/visuals/MiniCards";
import { Btn, Backdrop, type SceneName } from "@/components/ui/kit";

const steps: { tab: string; Icon: typeof Rocket; title: string; body: string; href: string; cta: string; scene: SceneName; cards: [MiniName, MiniName] }[] = [
  { tab: "Demo", Icon: CalendarCheck, title: "See it with your own work", body: "Show us how a normal day runs. We walk through the product that fits, using your workflow instead of a generic tour.", href: "/book-demo", cta: "Book a demo", scene: "glacier", cards: ["pipeline", "followUp"] },
  { tab: "Setup", Icon: Settings2, title: "Shaped around your team", body: "We agree the scope, prepare your data and set up roles, screens and reminders around the people who will use them.", href: "/platform", cta: "See the platform", scene: "blossom", cards: ["tags", "prescription"] },
  { tab: "Go live", Icon: Rocket, title: "Start with support beside you", body: "Your team begins with familiar screens and clear next steps. We help with onboarding and stay available after launch.", href: "/contact", cta: "Talk to our team", scene: "meadow", cards: ["statement", "report"] },
];

/** Three pill tabs above one large panel. The panel cross-fades when the tab changes. */
export function StartTabs() {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (event: React.KeyboardEvent) => {
    const next = { ArrowRight: (active + 1) % steps.length, ArrowLeft: (active + steps.length - 1) % steps.length, Home: 0, End: steps.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };
  return (
    <div data-reveal="grow">
      <div className="tabs" role="tablist" aria-label="Getting started">
        {steps.map(({ tab }, i) => <button key={tab} type="button" role="tab" ref={(node) => { tabs.current[i] = node; }} id={`${id}-t${i}`} aria-controls={`${id}-p${i}`} aria-selected={active === i} tabIndex={active === i ? 0 : -1} onClick={() => setActive(i)} onKeyDown={onKey}>{tab}</button>)}
      </div>
      <div className="tray mt-4 md:mt-6">
        {steps.map(({ tab, Icon, title, body, href, cta, scene, cards }, i) => (
          <div key={tab} role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} hidden={active !== i} className="panel a-fade [animation-duration:.45s] [--d:0s]">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-5">
              <div className="flex flex-col items-start justify-center lg:p-5 lg:pr-12"><span className="tile"><Icon /></span><h3 className="t-title mt-7">{title}</h3><p className="t-body mt-3 max-w-[48ch]">{body}</p><Btn href={href} tone="grey" className="mt-8">{cta}</Btn></div>
              <Backdrop scene={scene} className="grid h-[360px] place-items-center rounded-xl lg:h-[508px]"><TiltedPair back={cards[0]} front={cards[1]} width={220} /></Backdrop>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
