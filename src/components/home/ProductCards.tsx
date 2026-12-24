import { productSeo } from "@/data/seo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { productHref, products } from "@/data/products";
import { Reveal } from "@/components/animation/Reveal";

/** Four in a row on desktop, two by two on tablet, stacked on mobile. Identical glass cards: same stage ratio, same text rhythm, same footer — so the grid always lines up. */
export function ProductGrid() {
  return (
    <div className="product-story-grid !grid-cols-1 min-[601px]:!grid-cols-2 min-[1200px]:!grid-cols-4">
      {products.map((product, index) => (
        <Reveal key={product.slug} delay={(index % 4) * .04}>
          <Link href={productHref(product.slug)} className={`story-card story-${product.tone ?? product.id} min-[901px]:!aspect-[4/3] min-[1200px]:!aspect-[3/4] min-[1200px]:!p-6`} aria-label={`Explore ${productSeo[product.slug]?.title ?? product.name}`}>
            <span className="story-category min-[1200px]:!min-h-8 min-[1200px]:!text-[13px] min-[1200px]:!leading-4"><span aria-hidden />{product.kicker}</span>
            <span className="story-arrow"><ArrowUpRight size={25} strokeWidth={1.7} /></span>
            <h3 className="story-wordmark"><span>melorite</span>{product.short}</h3>
            <p className="story-description min-[1200px]:!min-h-[6.75em] min-[1200px]:!text-[17px]">{product.summary}</p>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export function ProductCards() {
  return (
    <section data-nav="light" className="py-[clamp(80px,9vw,140px)] text-[#111735]">
      <div className="rail-inner">
        <div className="flex items-end justify-between gap-6">
          <Reveal>
            <p className="eyebrow-pill">Products</p>
            <h2 className="h-section mt-4 max-w-[18ch]">Our products. Made for the way you work.</h2>
          </Reveal>
          <Link href="/products" className="pill pill-glass hidden shrink-0 sm:inline-flex">All products <ArrowUpRight className="size-4" /></Link>
        </div>
        <div className="mt-12"><ProductGrid /></div>
      </div>
    </section>
  );
}
