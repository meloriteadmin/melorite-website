import type { CSSProperties, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Reveal, Words } from "@/components/animation/Reveal";
import { SceneStage } from "@/components/product/Scenes";
import { Mini, type MiniName } from "@/components/visuals/MiniCards";
import { Btn, Marquee, Backdrop, type SceneName } from "@/components/ui/kit";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { cn } from "@/lib/utils";

type Crumb = { name: string; href?: string };
type Action = { label: string; href: string };
type HeroBase = { crumbs: Crumb[]; schema?: boolean; tag: string; lines: (string | { text: string; soft?: boolean })[]; body?: ReactNode; primary?: Action; secondary?: Action };
const at = (d: string) => ({ "--d": d }) as CSSProperties;

function Actions({ primary, secondary, photo, center, onGrey }: { primary?: Action; secondary?: Action; photo?: boolean; center?: boolean; onGrey?: boolean }) {
  if (!primary && !secondary) return null;
  return (
    <div className={cn("mt-8 flex flex-wrap gap-3", center && "justify-center")}>
      {primary && <Btn href={primary.href} tone={photo ? "accent" : "ink"} arrow className="a-pop" style={at(".45s")}>{primary.label}</Btn>}
      {secondary && <Btn href={secondary.href} tone={photo ? "glass" : onGrey ? "light" : "grey"} className="a-pop min-h-12" style={at(".6s")}>{secondary.label}</Btn>}
    </div>
  );
}

/** Tall gradient hero with large type and a slow strip of product cards along the bottom. */
export function StripHero({ crumbs, schema, tag, lines, body, primary, secondary, scene, cards }: HeroBase & { scene: SceneName; cards: MiniName[] }) {
  return (
    <section className="p-3 pt-0">
      <Backdrop scene={scene} animate className="[--l1:calc(100%-272px)] [--l2:18px] flex min-h-[720px] flex-col rounded-[24px] lg:min-h-[812px]">
        <Breadcrumbs items={crumbs} schema={schema} className="wrap pt-5" />
        <div className="wrap flex flex-1 flex-col items-center justify-center py-12 text-center">
          <p className="tag a-rise">{tag}</p>
          <h1 className="t-display t-xl mt-5"><Words play="load" lines={lines} /></h1>
          {body && <p className="a-rise mt-5 max-w-[52ch]" style={at(".4s")}>{body}</p>}
          <Actions primary={primary} secondary={secondary} photo center />
        </div>
        <div className="a-rise pb-8 md:pb-10" style={at(".6s")} aria-hidden>
          <div className="marquee [--gap:16px]" style={{ "--dur": "120s" } as CSSProperties}>{[0, 1].map((k) => <div key={k}>{[...cards, ...cards].map((name, i) => <Mini key={i} name={name} width={196} />)}</div>)}</div>
        </div>
      </Backdrop>
    </section>
  );
}

/** Half copy on a grey card, half gradient with floating interface. */
export function SplitHero({ crumbs, schema, tag, icon: Icon, lines, body, primary, secondary, scene, children, size = "t-h1" }: HeroBase & { icon?: LucideIcon; scene: SceneName; children: ReactNode; size?: "t-h1" | "t-display" }) {
  return (
    <section className="p-3 pt-0">
      <div className="grid gap-3 lg:min-h-[760px] lg:grid-cols-2">
        <div className="flex flex-col rounded-[24px] bg-tray p-5 md:p-8 lg:p-12">
          <Breadcrumbs items={crumbs} schema={schema} className="" />
          <div className="mt-14 lg:mt-auto">
            {Icon && <div className="mb-6"><span className="tile a-pop" style={at(".1s")}><Icon /></span></div>}
            <p className="tag a-rise">{tag}</p>
            <h1 className={cn(size, "mt-5")}><Words play="load" lines={lines} /></h1>
            {body && <p className="t-body a-rise mt-5 max-w-[50ch]" style={at(".4s")}>{body}</p>}
            <Actions primary={primary} secondary={secondary} onGrey />
          </div>
        </div>
        <Backdrop scene={scene} animate className="grid min-h-[440px] place-items-center rounded-[24px] p-5 md:p-10">{children}</Backdrop>
      </div>
    </section>
  );
}

/** Two equal panels that fill the first screen: centred copy on grey, floating cards on a gradient. */
export function PairHero({ crumbs, schema, tag, lines, body, primary, secondary, scene, children }: HeroBase & { scene: SceneName; children: ReactNode }) {
  return (
    <section className="p-3 pt-0">
      <div className="grid gap-3 lg:h-[calc(100svh-var(--nav)-12px)] lg:max-h-[1000px] lg:min-h-[600px] lg:grid-cols-2">
        <div className="relative flex min-h-[520px] flex-col items-center justify-center rounded-[24px] bg-tray px-5 py-20 text-center">
          <Breadcrumbs items={crumbs} schema={schema} className="absolute left-5 top-5 md:left-8 md:top-7" />
          <p className="tag a-rise">{tag}</p>
          <h1 className="t-h1 max-w-[14em]"><Words play="load" lines={lines} /></h1>
          {body && <p className="t-body a-rise mt-5 max-w-[42ch] text-balance" style={at(".4s")}>{body}</p>}
          <Actions primary={primary} secondary={secondary} center onGrey />
        </div>
        <Backdrop scene={scene} animate className="grid min-h-[440px] place-items-center rounded-[24px] p-5">{children}</Backdrop>
      </div>
    </section>
  );
}

/** Full gradient with copy on the left and floating cards on the right. */
export function FloatHero({ crumbs, schema, tag, lines, body, primary, secondary, scene, children }: HeroBase & { scene: SceneName; children: ReactNode }) {
  return (
    <section className="p-3 pt-0">
      <Backdrop scene={scene} animate className="[--l1:11%] [--l2:14%] [--lx:-10px] lg:[--l1:16%] lg:[--lx:53%] flex min-h-[720px] flex-col rounded-[24px] lg:min-h-[812px]">
        <Breadcrumbs items={crumbs} schema={schema} className="wrap pt-5" />
        <div className="wrap grid flex-1 items-center gap-10 py-14 lg:grid-cols-[1.15fr_1fr]">
          <div><p className="tag a-rise">{tag}</p><h1 className="t-display mt-5"><Words play="load" lines={lines} /></h1>{body && <p className="a-rise mt-5 max-w-[48ch] text-ink/85" style={at(".4s")}>{body}</p>}<Actions primary={primary} secondary={secondary} photo /></div>
          <div className="a-ring min-w-0 max-sm:-mb-24 max-sm:scale-[.72]" aria-hidden>{children}</div>
        </div>
      </Backdrop>
    </section>
  );
}

/** Centred heading on white, with an optional visual underneath. */
export function PlainHero({ crumbs, schema, tag, lines, body, primary, secondary, children, size = "t-h1" }: HeroBase & { children?: ReactNode; size?: "t-h1" | "t-display" }) {
  return (
    <section>
      <Breadcrumbs items={crumbs} schema={schema} />
      <div className="wrap pb-[var(--section)] pt-12 md:pt-[72px]">
        <div className="intro !max-w-[840px]">
          <p className="tag a-rise">{tag}</p>
          <h1 className={cn(size, "mt-5")}><Words play="load" lines={lines} /></h1>
          {body && <p className="t-body a-rise mt-5 max-w-[60ch]" style={at(".3s")}>{body}</p>}
          <Actions primary={primary} secondary={secondary} center />
        </div>
        {children && <div>{children}</div>}
      </div>
    </section>
  );
}

/** The working product preview on a gradient, framed as a window. */
export function Workspace({ slug, variant = "b", scene, className }: { slug: string; variant?: "a" | "b"; scene?: SceneName; className?: string }) {
  const stage = <div className="w-full rounded-[20px] bg-white/35 p-2 backdrop-blur"><SceneStage slug={slug} variant={variant} className="!rounded-[14px] pb-5" /></div>;
  return scene ? <Backdrop scene={scene} className={cn("grid place-items-center rounded-xl p-4 md:p-8", className)}>{stage}</Backdrop> : <div className={cn("w-full max-w-[620px]", className)}>{stage}</div>;
}

export type FeatureItem = { title: string; body: string; icon?: LucideIcon; note?: string; href?: string };

/** White cards in a grey tray: icon tile on top, title and text at the bottom. */
export function CardTray({ items, columns = 4, numbered }: { items: readonly FeatureItem[]; columns?: 2 | 3 | 4 | 5; numbered?: boolean }) {
  const cols = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4", 5: "sm:grid-cols-2 lg:grid-cols-5" }[columns];
  return (
    <ul className={cn("tray", cols)}>
      {items.map(({ title, body, icon: Icon, note }, i) => (
        <Reveal as="li" key={title} kind="card" delay={(i % columns) * 0.08} className="panel flex min-h-[224px] flex-col">
          <div className="flex items-start justify-between gap-3">{Icon ? <span className="tile"><Icon /></span> : numbered && <span className="tile t-mono !text-[14px] !tracking-normal">{String(i + 1).padStart(2, "0")}</span>}{note && <span className="pillet !min-h-0 !px-3 !py-1.5 text-right !text-[13px] !leading-4 text-mute">{note}</span>}</div>
          <h3 className="t-h3 mt-auto pt-8">{title}</h3>{body && <p className="t-body mt-2">{body}</p>}
        </Reveal>
      ))}
    </ul>
  );
}

/** Left copy, right content. */
export function SplitSection({ id, tag, lines, body, children, actions, flip }: { id?: string; tag: string; lines: (string | { text: string; soft?: boolean })[]; body?: ReactNode; children: ReactNode; actions?: ReactNode; flip?: boolean }) {
  return (
    <section id={id} className="section">
      <div className={cn("wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16", flip && "lg:[&>*:first-child]:order-2")}>
        <div className="intro-left">
          <Reveal><p className="tag">{tag}</p></Reveal>
          <h2 className="t-h2 mt-5"><Words lines={lines} /></h2>
          {body && <Reveal className="t-body mt-5 grid max-w-[54ch] gap-4" delay={0.1}>{body}</Reveal>}
          {actions && <Reveal kind="pop" delay={0.15} className="mt-8 flex origin-left flex-wrap gap-3">{actions}</Reveal>}
        </div>
        <Reveal kind={flip ? "left" : "right"} className="min-w-0">{children}</Reveal>
      </div>
    </section>
  );
}

/** Slow band of capability names between sections. */
export function TagBand({ items }: { items: readonly string[] }) {
  return <Marquee seconds={Math.max(24, items.length * 4)}>{items.map((x) => <span key={x} className="pillet">{x}</span>)}</Marquee>;
}
