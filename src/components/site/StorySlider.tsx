import { resourceHref, resources } from "@/data/resources";
import { productName } from "@/data/products";
import { resourceScene } from "@/components/resources/ResourceCards";
import { StoryTrack } from "./StoryTrack";

/** Example workflows in place of testimonials. Each card is labelled as illustrative. Article text stays on the server. */
export function StorySlider({ first }: { first?: string }) {
  const all = resources.filter((item) => item.kind === "case-studies");
  const sorted = first ? [...all].sort((a, b) => Number(b.product === first) - Number(a.product === first)) : all;
  return <StoryTrack items={sorted.map((item) => ({ slug: item.slug, href: resourceHref(item), product: item.product, name: productName(item.product) ?? item.product, title: item.title, description: item.description, scene: resourceScene(item) }))} />;
}
