import { products } from "@/data/products";
import { resourceHref, resources } from "@/data/resources";
import { renderOg } from "@/lib/og";

/** One sharing image per product and article, rendered at build time. */
const cards: Record<string, Parameters<typeof renderOg>[0]> = {
  ...Object.fromEntries(products.map((p) => [`products/${p.slug}.png`, { eyebrow: p.name, title: p.headline.join(" "), subtitle: p.summary }])),
  ...Object.fromEntries(resources.map((item) => [`${resourceHref(item).slice(1)}.png`, { eyebrow: item.category, title: item.title, subtitle: item.description }])),
};

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(cards).map((path) => ({ path: path.split("/") }));

export async function GET(_request: Request, { params }: RouteContext<"/social/[...path]">) {
  const card = cards[(await params).path.join("/")];
  return card ? renderOg(card) : new Response(null, { status: 404 });
}
