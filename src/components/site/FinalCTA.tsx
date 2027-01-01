import { site } from "@/data/site";
import { Words, Reveal } from "@/components/animation/Reveal";
import { Btn, Backdrop } from "@/components/ui/kit";

/** Closing panel: full-width gradient with left-aligned copy, directly above the footer. */
export function FinalCTA({ title = "See it for yourself.", text, href = site.demoHref, label = "Book a demo" }: { title?: string; text?: string; href?: string; label?: string }) {
  return (
    <section className="px-3 pb-3 pt-[var(--section)]">
      <Backdrop scene="tide" className="[--l1:12%] [--l2:12%] [--lx:-10px] lg:[--lx:62%] flex min-h-[512px] items-center rounded-[24px]">
        <div className="wrap py-14">
          <div className="max-w-[620px]">
            <Reveal><p className="tag">Next step</p></Reveal>
            <h2 className="t-h2 mt-5"><Words lines={[title]} /></h2>
            {text && <Reveal className="mt-5 max-w-[52ch] text-ink/85" delay={0.1}>{text}</Reveal>}
            <Reveal kind="pop" className="mt-8 origin-left" delay={0.2}><Btn href={href} tone="accent" arrow>{label}</Btn></Reveal>
          </div>
        </div>
      </Backdrop>
    </section>
  );
}
