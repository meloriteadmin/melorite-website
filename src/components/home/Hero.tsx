import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { site } from "@/data/site";
import { productBySlug, productHref } from "@/data/products";
import { Words } from "@/components/animation/Reveal";
import { Backdrop } from "@/components/ui/kit";

const delay = (d: number) => ({ "--d": `${d}s` }) as CSSProperties;

/** A glowing AI core: one rendered sphere, turning slowly inside fine instrument rings. */
function AiCore() {
  return (
    <span data-loop aria-hidden>
      <span className="core-ball"><Image src="/hero/core.webp" alt="" fill loading="eager" sizes="(min-width: 768px) 20vw, 46vw" /></span>
      <svg className="core-ring" viewBox="0 0 200 200"><circle cx="100" cy="100" r="88" strokeWidth="4" strokeDasharray=".6 4.008" opacity=".38" /></svg>
      <svg className="core-ring core-ring-b" viewBox="0 0 200 200"><circle cx="100" cy="100" r="79" strokeWidth="1.1" strokeDasharray="150 346.4" strokeLinecap="round" /><circle cx="100" cy="100" r="79" strokeWidth="1.1" strokeDasharray="56 440.4" strokeDashoffset="-236" strokeLinecap="round" opacity=".55" /></svg>
      <svg className="core-ring core-ring-c" viewBox="0 0 200 200"><circle cx="100" cy="100" r="71" strokeWidth=".7" opacity=".28" /><circle cx="171" cy="100" r="2.6" className="core-dot" /></svg>
    </span>
  );
}

/** Gradient hero: two columns of joined blocks on the left, a large headline, a joined button row and two numbered product rows on the right. */
export function Hero() {
  const rows = [
    { product: productBySlug("crm")!, art: "sales" },
    { product: productBySlug("clinic")!, art: "visit" },
  ];
  return (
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

        <div className="blocks">
          <div className="blocks-a">
            <div className="bk b-photo" style={delay(0.1)}>
              <Image src="/hero/phone.webp" alt="" fill preload sizes="(min-width: 768px) 20vw, 46vw" />
              <Link href="/products" aria-label="View all products" className="b-plus"><Plus aria-hidden /></Link>
            </div>
            <div className="bk b-dark" style={delay(0.2)}><i aria-hidden /><p>Built for your industry</p></div>
            <div className="bk b-wave" style={delay(0.3)}><Image src="/hero/wave.webp" alt="" fill loading="eager" sizes="(min-width: 768px) 20vw, 46vw" /></div>
          </div>
          <div className="blocks-b">
            <div className="bk b-top" aria-hidden />
            <div className="bk b-brand" style={delay(0.25)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/melorite-m-light.svg" alt="" width="64" height="40" />
              <p>Four products,<br />one platform</p>
            </div>
            <div className="b-orb a-pop" style={delay(0.45)}><AiCore /></div>
            <div className="b-line" aria-hidden />
            <p className="b-note">Also from Melorite<br /><Link href={productHref("ai-calling")}>AI Calling</Link> / <Link href={productHref("orbit")}>Orbit</Link></p>
          </div>
        </div>
      </Backdrop>
    </section>
  );
}
