import type { CSSProperties, HTMLAttributes } from "react";

export type RevealKind = "up" | "card" | "right" | "left" | "pop" | "slide" | "grow";
type RevealProps = HTMLAttributes<HTMLElement> & { delay?: number; kind?: RevealKind; as?: "div" | "article" | "li" | "section" | "header" };

/** Scroll-triggered entrance. Works in server components: `MotionRoot` marks the element once it is on screen. */
export function Reveal({ delay = 0, kind = "up", as: Tag = "div", style, children, ...rest }: RevealProps) {
  return <Tag data-reveal={kind} style={delay ? ({ ...style, "--d": `${delay}s` } as CSSProperties) : style} {...rest}>{children}</Tag>;
}

type Line = string | { text: string; soft?: boolean };
/** Splits a heading into masked words that slide up one after another. The accessible text stays intact. */
export function Words({ lines, play = "scroll", className = "" }: { lines: Line[]; play?: "scroll" | "load"; className?: string }) {
  const parsed = lines.map((line) => (typeof line === "string" ? { text: line, soft: false } : line));
  const words = parsed.map((line) => line.text.split(" "));
  return (
    <span className={`words block ${play === "load" ? "a-words" : ""} ${className}`} {...(play === "scroll" ? { "data-reveal": "words" } : {})}>
      {words.map((list, li) => {
        const start = words.slice(0, li).reduce((sum, item) => sum + item.length, 0);
        return (
          <span key={li} className={`block ${parsed[li].soft ? "second" : ""}`}>
            {list.map((word, i) => <span key={i}><span className="w"><span style={{ "--w": start + i } as CSSProperties}>{word}</span></span>{" "}</span>)}
          </span>
        );
      })}
    </span>
  );
}
