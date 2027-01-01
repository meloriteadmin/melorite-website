import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal, Words } from "@/components/animation/Reveal";
import { jsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("tag", className)}>{children}</p>;
}

type Tone = "ink" | "accent" | "light" | "grey" | "glass";
type BtnProps = { href: string; children: React.ReactNode; tone?: Tone; arrow?: boolean; className?: string; style?: React.CSSProperties; onClick?: () => void };
const toneClass: Record<Tone, string> = { ink: "", accent: "btn-accent", light: "btn-light", grey: "btn-grey", glass: "btn-glass" };

export function ArrowDot() {
  return <span className="arr" aria-hidden><ArrowUpRight strokeWidth={2} /><ArrowUpRight strokeWidth={2} /></span>;
}

/** Mono pill link. `arrow` adds the circular arrow that slides through on hover. */
export function Btn({ href, children, tone = "ink", arrow, className, ...rest }: BtnProps) {
  const cls = cn("btn", toneClass[tone], arrow && "btn-arrow", className);
  const content = <>{children}{arrow && <ArrowDot />}</>;
  if (/^(https?:|mailto:|tel:|#)/.test(href)) return <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>{content}</a>;
  return <Link href={href} className={cls} {...rest}>{content}</Link>;
}

type IntroProps = { tag?: string; lines: (string | { text: string; soft?: boolean })[]; body?: React.ReactNode; children?: React.ReactNode; align?: "center" | "left"; as?: "h1" | "h2"; size?: "t-h2" | "t-h1" | "t-display"; className?: string; id?: string };

/** Mono tag, word-by-word heading, short grey body and optional actions. */
export function Intro({ tag, lines, body, children, align = "center", as: H = "h2", size = "t-h2", className, id }: IntroProps) {
  return (
    <div className={cn(align === "center" ? "intro" : "intro-left", className)}>
      {tag && <Reveal><Tag>{tag}</Tag></Reveal>}
      <H id={id} className={cn(size, tag && "mt-5")}><Words lines={lines} play={H === "h1" ? "load" : "scroll"} /></H>
      {body && <Reveal className="t-body mt-5 max-w-[56ch]" delay={0.1}>{body}</Reveal>}
      {children && <Reveal kind="pop" className="mt-6 flex flex-wrap gap-3" delay={0.15}>{children}</Reveal>}
    </div>
  );
}

export function CheckItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return <li className={cn("check", className)}><i aria-hidden><Check strokeWidth={3} /></i><span>{children}</span></li>;
}

export function Faq({ items, wide }: { items: readonly { question: string; answer: string }[]; wide?: boolean }) {
  return (
    <div className={cn("faq", wide && "faq-wide")}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) }) }} />
      {items.map(({ question, answer }) => (
        <Reveal key={question} kind={wide ? "slide" : "up"}><details><summary><span>{question}</span><i aria-hidden /></summary><p>{answer}</p></details></Reveal>
      ))}
    </div>
  );
}

/** Duplicated track for a seamless loop; the copy is hidden from assistive technology. */
export function Marquee({ children, className, seconds = 30, reverse }: { children: React.ReactNode; className?: string; seconds?: number; reverse?: boolean }) {
  return (
    <div className={cn("marquee fade", reverse && "rev", className)} style={{ "--dur": `${seconds}s` } as React.CSSProperties}>
      <div>{children}</div><div aria-hidden inert>{children}</div>
    </div>
  );
}

/** Soft mesh gradients, defined as `.g-*` in globals.css. Neighbouring cards take different ones from this list. */
export const cardScenes = ["ocean", "sunset", "orchid", "lagoon", "apricot", "iris", "berry", "meadow", "glacier", "blossom"] as const;
type CardScene = (typeof cardScenes)[number];
export type SceneName = "mesh" | "mesh-flip" | CardScene;

/** Soft gradient panel behind content. `animate` lets it settle into place on page load. */
export function Backdrop({ scene, className, children, animate }: { scene: SceneName; className?: string; children?: React.ReactNode; animate?: boolean }) {
  return (
    <div className={cn("backdrop", className)}>
      <span className={cn("backdrop-fill", `g-${scene}`, animate && "a-bg")} aria-hidden />
      {children}
    </div>
  );
}

export const productScene: Record<string, SceneName> = { crm: "ocean", clinic: "lagoon", "ai-calling": "orchid", orbit: "sunset", agency: "blossom", "real-estate": "apricot", commerce: "meadow" };
