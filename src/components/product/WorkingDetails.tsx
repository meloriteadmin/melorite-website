import { ClipboardList, GitBranch, LayoutDashboard } from "lucide-react";
import { Reveal } from "@/components/animation/Reveal";
import { Mini, TiltedPair, productMinis } from "@/components/visuals/MiniCards";
import { productBySlug } from "@/data/products";
import { productDetails } from "@/data/product-details";

export function WorkingDetails({ slug }: { slug: string }) {
  const product = productBySlug(slug)!;
  const detail = productDetails[slug];
  const minis = productMinis[slug];
  return (
    <section className="section" aria-labelledby={`${slug}-working-details`}>
      <div className="wrap">
        <div className="intro"><Reveal><p className="tag">Every day</p></Reveal><Reveal className="mt-5"><h2 id={`${slug}-working-details`} className="t-h2">The details that keep<br />your day moving.</h2></Reveal><Reveal className="t-body mt-5">Context, ownership and the next step, kept together in {product.name}.</Reveal></div>
        <div className="tray lg:grid-cols-2">
          <Reveal kind="card" className="panel flex flex-col overflow-hidden text-center">
            <div className="grid h-[320px] place-items-center"><TiltedPair back="record" front={minis[0] === "call" ? "followUp" : minis[0]} width={190} /></div>
            <h3 className="t-h3">One record. The whole context.</h3><p className="t-body mx-auto mb-3 mt-3 max-w-[52ch]">Keep the details behind the task close, so the next person can pick up where the work left off.</p>
          </Reveal>
          <Reveal kind="card" delay={0.1} className="panel flex flex-col overflow-hidden text-center">
            <div className="flex h-[320px] flex-col items-center justify-center gap-5"><div className="flex justify-center gap-3">{minis.map((name, i) => <Mini key={name} name={name} width={150} className={`tilt-shadow ${i === 1 ? "-translate-y-3" : "translate-y-3 max-sm:hidden"}`} />)}</div></div>
            <h3 className="t-h3">A working view for every step</h3><p className="t-body mx-auto mb-3 mt-3 max-w-[52ch]">Move through {detail.workflow.slice(0, 3).map((step) => step.startsWith("Melorite") ? step : step.toLowerCase()).join(", ")} and the work that follows, without losing the thread.</p>
          </Reveal>
          <div className="grid gap-[inherit] md:grid-cols-3 lg:col-span-2">
            {([[ClipboardList, "Clear next actions", "Keep the next task visible beside the record it belongs to."], [GitBranch, "Connected handoffs", "Give the next person the history and detail needed to act."], [LayoutDashboard, "A useful daily view", "See the work that is moving and the items needing attention."]] as const).map(([Icon, title, copy], i) => <Reveal key={title} kind="card" delay={i * 0.08} className="panel flex min-h-[210px] flex-col"><span className="tile"><Icon /></span><h3 className="t-h3 mt-auto pt-6">{title}</h3><p className="t-body mt-2">{copy}</p></Reveal>)}
          </div>
        </div>
      </div>
    </section>
  );
}
