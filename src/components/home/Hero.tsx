import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { productBySlug, productHref, products } from "@/data/products";
import { Words } from "@/components/animation/Reveal";
import { Backdrop } from "@/components/ui/kit";
import { HeroDial } from "@/components/home/HeroDial";

const delay = (d: number) => ({ "--d": `${d}s` }) as CSSProperties;

/** Gradient hero: a big half-circle product dial on the left, a large headline, a joined button row and two numbered product rows on the right. */
export function Hero() {
  const rows = [
    { product: productBySlug("crm")!, art: "sales" },
    { product: productBySlug("clinic")!, art: "tick" },
  ];
  return (
    <div className="hero-pin">
      <section className="p-3 pt-2">
        <Backdrop scene="mesh" animate className="hero rounded-[24px]">
          <div className="hero-copy">
            <h1 className="hero-title"><Words play="load" lines={["Software", "that fits", { text: "your business", soft: true }]} /></h1>
            <div className="hero-cta a-rise" style={delay(0.35)}>
              <Link href={site.demoHref} className="hero-go"><span>Book a demo</span><i aria-hidden><ArrowUpRight /><ArrowUpRight /></i></Link>
              <span className="hero-chip" aria-hidden><Image src="/hero/wave.webp" alt="" fill sizes="160px" /></span>
            </div>
          </div>

          <ol className="hero-rows">
            {rows.map(({ product, art }, i) => (
              <li key={product.slug} className="a-rise" style={delay(0.5 + i * 0.12)}>
                <Link href={productHref(product.slug)}>
                  <b aria-hidden>0{i + 1}</b>
                  <span className="hero-thumb"><Image src={`/hero/${art}.webp`} alt="" fill sizes="56px" /></span>
                  <span className="hero-row-text">{product.lead}</span>
                  <span className="hero-row-tag">{product.short}</span>
                </Link>
              </li>
            ))}
          </ol>

          <HeroDial items={products.map((p) => ({ label: p.short, href: productHref(p.slug) }))} />
        </Backdrop>
      </section>
    </div>
  );
}
