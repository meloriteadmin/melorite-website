import Link from "next/link";
import { Reveal } from "@/components/animation/Reveal";
import { Mini, productMinis } from "@/components/visuals/MiniCards";
import { Backdrop, cardScenes } from "@/components/ui/kit";
import { resourceHref, resources, type Resource } from "@/data/resources";
import { cn } from "@/lib/utils";

export const resourceType = (item: Resource) => item.kind === "blog" ? "Article" : item.kind === "guides" ? "Guide" : "Illustrative example";
export const readingTime = (item: Resource) => `${Math.max(2, Math.ceil(item.sections.flatMap((part) => [...part.paragraphs, ...part.steps]).join(" ").split(/\s+/).length / 200))} min read`;

/** Each article keeps its own gradient everywhere it appears. */
export const resourceScene = (item: Resource) => cardScenes[Math.max(0, resources.findIndex((r) => r.slug === item.slug)) % cardScenes.length];

/** Gradient with the product's own interface card floating on it. */
export function Cover({ item, className, width = 190, children }: { item: Resource; className?: string; width?: number; children?: React.ReactNode }) {
  const pick = item.kind === "blog" ? 0 : item.kind === "guides" ? 1 : 2;
  return (
    <Backdrop scene={resourceScene(item)} className={className}>
      <div className={cn("absolute left-1/2 -translate-x-1/2", children ? "top-[12%]" : "top-1/2 -translate-y-1/2", ["rotate-3", "-rotate-3", "rotate-2"][pick])}><Mini name={(productMinis[item.product] ?? productMinis.crm)[pick]} width={width} className="shadow-2xl" /></div>
      {children}
    </Backdrop>
  );
}

/** Square image cards with the title along the bottom, as on the blog index. */
export function ArticleCards({ items, as: H = "h3" }: { items: Resource[]; as?: "h2" | "h3" }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {items.map((item, i) => (
        <Reveal key={item.slug} kind="card" delay={(i % 3) * 0.1} className="flex">
          <Link href={resourceHref(item)} className="zoom block w-full rounded-[24px]">
            <Cover item={item} width={180} className="flex aspect-square w-full flex-col justify-end rounded-[24px] p-5">
              <p className="relative text-[14px] text-ink/85">{resourceType(item)} · {readingTime(item)}</p>
              <H className="relative mt-2 text-[22px] leading-[1.27] tracking-[-.04em]">{item.title}</H>
            </Cover>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
