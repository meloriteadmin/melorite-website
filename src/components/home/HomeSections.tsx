import Link from "next/link";
import { ArrowUpRight, Boxes, CalendarCheck, Check, FileText, GitBranch, LayoutGrid, MessageCircle, Phone, Puzzle, ReceiptText, UserRound, Workflow } from "lucide-react";
import { CountUp } from "@/components/animation/CountUp";
import { Reveal } from "@/components/animation/Reveal";
import { Logo } from "@/components/shared/Logo";
import { TiltedPair } from "@/components/visuals/MiniCards";
import { ArticleCards } from "@/components/resources/ResourceCards";
import { resources } from "@/data/resources";
import { site } from "@/data/site";
import { products } from "@/data/products";
import { productIcons } from "@/components/layout/MegaMenu";
import { Btn, CheckItem, Faq, Intro, Marquee, Backdrop } from "@/components/ui/kit";
import { ProductRow } from "./ProductRow";
import { StartTabs } from "./StartTabs";

const work = [[UserRound, "Leads"], [CalendarCheck, "Appointments"], [Phone, "Phone calls"], [ReceiptText, "Quotations"], [LayoutGrid, "Content plans"], [Check, "Approvals"], [FileText, "Prescriptions"], [GitBranch, "Follow-ups"], [MessageCircle, "Enquiries"]] as const;

/** Sits where a logo strip would. It lists the work Melorite handles rather than customers. */
export function WorkStrip() {
  return (
    <section aria-label="Work Melorite helps with" className="py-9">
      <Marquee seconds={38} className="[--gap:72px]">
        {work.map(([Icon, label]) => <span key={label} className="flex items-center gap-3 whitespace-nowrap text-[19px] font-medium tracking-[-.04em] text-[#6f6f6f]"><Icon className="size-6" strokeWidth={1.8} />{label}</span>)}
      </Marquee>
    </section>
  );
}

const iconChip = "grow-icon mx-1 h-[.96em] w-[.96em] items-center justify-center overflow-hidden rounded-full align-[.12em] text-white";
const words = [["Leads", "Quotations", "Visits", "Orders"], ["Approvals", "Content", "Shoots", "Invoices"], ["Reminders", "Reports", "Patients", "Calls"]];
const stat = "text-[40px] leading-[1.2] tracking-[-.035em]";

/** Tag on the left, statement on the right, then four equal cards that slide in. */
export function About() {
  const card = "flex h-[238px] flex-col overflow-hidden rounded-[24px] p-5";
  return (
    <section className="section">
      <div className="wrap">
        <div className="grid gap-5 lg:grid-cols-[1fr_656px]">
          <Reveal kind="slide"><p className="tag">About us</p></Reveal>
          <Reveal kind="slide"><h2 className="t-h2 lg:!leading-[1.32]">Business software that already understands <span className={`${iconChip} bg-brand`} aria-hidden><Workflow className="size-[.5em]" /></span> how you work <span className="second">and grows</span> <span className={`${iconChip} bg-ink`} aria-hidden><ArrowUpRight className="size-[.5em]" /></span> <span className="second">as you do</span></h2></Reveal>
        </div>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-6">
          <Reveal kind="slide" className={`${card} bg-[#ececec]`}>
            <div className="-mx-5 grid gap-1.5" aria-hidden>{words.map((row, i) => <Marquee key={i} seconds={22} reverse={i === 1} className="[--gap:6px]">{row.map((x) => <span key={x} className="whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-[13px] leading-5">{x}</span>)}</Marquee>)}</div>
            <p className="mt-auto">Focused products</p><p className={stat}><CountUp to={4} /></p>
          </Reveal>
          <Reveal kind="slide" className={`${card} bg-brand text-white`}>
            <p>AI Calling</p><p className={stat}><CountUp to={24} />/7</p>
            <p className="mt-auto max-w-[28ch]">Answers calls when the office is closed and passes the details to your team.</p>
          </Reveal>
          <Reveal kind="slide" className="h-[238px]">
            <Link href="/platform" className="zoom block h-full rounded-[24px]"><Backdrop scene="azure" className="[--l1:16%] [--l2:62%] flex h-full flex-col justify-end rounded-[24px] p-5"><p className={stat}><CountUp to={1} /></p><p>Shared platform underneath every Melorite product.</p></Backdrop></Link>
          </Reveal>
          <Reveal kind="slide" className={`${card} bg-[#ececec]`}>
            <p>From first demo to going live</p><p className={stat}><CountUp to={3} /> steps</p>
            <p className="mt-auto max-w-[30ch]">Set up around the way your team works, with support after launch.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Two large closing cards that grow into place side by side. */
export function ClosingCards() {
  const card = "flex min-h-[380px] flex-col items-center justify-center rounded-[24px] p-6 text-center lg:h-[487px]";
  return (
    <section className="section">
      <div className="wrap grid gap-3 lg:grid-cols-2">
        <Reveal kind="grow" className={`${card} on-dark bg-ink text-white`}>
          <p className="text-[20px] tracking-[-.02em]">One team for every product</p>
          <div className="mt-5 flex" aria-hidden>{products.map((p, i) => { const Icon = productIcons[p.icon]; return <span key={p.slug} className="join-icon -ml-2 grid size-11 place-items-center rounded-full border-2 border-ink bg-white text-ink first:ml-0 [&:nth-child(2)]:bg-brand [&:nth-child(2)]:text-white" style={{ "--i": i } as React.CSSProperties}><Icon className="size-[18px]" /></span>; })}</div>
          <p className="mt-7 max-w-[40ch] text-white/75">Tell us how your team works today. We’ll show you the product that fits and what setting it up involves.</p>
          <Btn href={site.demoHref} tone="accent" arrow className="mt-8 [&_.arr]:!bg-white [&_.arr]:!text-ink">Book a demo</Btn>
        </Reveal>
        <Reveal kind="grow" className="rounded-[24px]">
          <Backdrop scene="tide" className={`${card} [--l1:84%] [--l2:-1px]`}><p className="tag">Get started</p><h2 className="t-h2 max-w-[13ch]">See Melorite working with your own process</h2></Backdrop>
        </Reveal>
      </div>
    </section>
  );
}

const questions = [
  { question: "What types of businesses do you work with?", answer: "Sales teams, clinics, agencies and any business that depends on phone calls. If your process doesn’t match a ready-made product, we can scope a custom solution around it." },
  { question: "Can we start with just one product?", answer: "Yes. Most teams should start with the process that needs fixing first. You can connect another product later, and it uses the same shared records." },
  { question: "How does setup work?", answer: "We begin with a demo around your workflow, agree the scope, then prepare your data, roles and screens before your team goes live. We stay available after launch." },
  { question: "Do we need technical knowledge?", answer: "No. The products use everyday language, and we guide your team through setup and onboarding." },
  { question: "How is the price worked out?", answer: "It depends on the product, number of users, usage and setup. We confirm it in a written quote after a demo, before you commit to anything." },
];

/** Heading and dark contact card on the left, questions on the right. */
export function Questions() {
  return (
    <section className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[336px_minmax(0,880px)] lg:justify-between">
        <div className="flex flex-col">
          <Reveal kind="slide"><p className="tag">FAQ</p></Reveal>
          <Reveal kind="slide" className="mt-5"><h2 className="t-h2 lg:!text-[42px]">Frequently <span className="lg:whitespace-nowrap">asked questions</span></h2></Reveal>
          <Reveal kind="slide" className="t-body mt-5">What teams usually ask before they choose a product, from setup to pricing.</Reveal>
          <Reveal kind="slide" className="on-dark mt-10 rounded-[24px] bg-ink p-5 text-white lg:mt-auto"><p className="t-h3">Still have questions?</p><Btn href="/contact" tone="accent" arrow className="mt-8 [&_.arr]:!bg-white [&_.arr]:!text-ink">Contact us</Btn></Reveal>
        </div>
        <Faq items={questions} wide />
      </div>
    </section>
  );
}

export function Products() {
  return (
    <section className="section">
      <div className="wrap">
        <Intro tag="Products" lines={["Purpose-built products", "for the way you work"]} body="Start with the product closest to your work today. Each one brings the right records, decisions and next steps together."><Btn href="/products" arrow>View products</Btn></Intro>
        <ProductRow />
      </div>
    </section>
  );
}

export function GettingStarted() {
  return (
    <section className="section">
      <div className="wrap">
        <Intro tag="Getting started" lines={["From first demo to everyday use"]} body="Three clear steps, with the same people beside you from the first conversation to launch."><Btn href={site.demoHref} tone="accent" arrow>Book a demo</Btn></Intro>
        <StartTabs />
      </div>
    </section>
  );
}

function OrbitArt() {
  const pill = "flex items-center gap-2 whitespace-nowrap rounded-2xl bg-white py-2 pl-2 pr-3.5 text-[13px] shadow-[0_12px_28px_-10px_rgb(19_19_19/.28)]";
  const dot = "grid size-7 place-items-center rounded-full bg-ink text-white [&>svg]:size-3.5";
  return (
    <div className="relative h-full w-full max-md:scale-[.58]" aria-hidden>
      <div className="orbit size-[406px]" style={{ "--dur": "50s", "--at": "-4s" } as React.CSSProperties}><div><div><span className={pill}><i className={dot}><Phone /></i>Call answered</span></div></div></div>
      <div className="orbit size-[324px]" style={{ "--dur": "60s", "--at": "-20s" } as React.CSSProperties}><div><div><span className={pill}><i className={`${dot} !bg-brand`}><CalendarCheck /></i>Visit booked</span></div></div></div>
      <div className="orbit size-[242px]" style={{ "--dur": "45s", "--at": "-30s" } as React.CSSProperties}><div><div><span className={pill}><i className={dot}><FileText /></i>Summary saved</span></div></div></div>
      <span className="absolute left-1/2 top-1/2 grid h-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl bg-ink px-2.5"><Logo tone="ink" className="h-[14px] max-w-none" /></span>
    </div>
  );
}

export function Expertise() {
  const cards = [
    { title: "Every record in one place", body: "Customers, patients and clients keep their history, owner and next step together, so nobody starts from zero.", art: <TiltedPair back="pipeline" front="followUp" /> },
    { title: "Reports you can act on", body: "See pipeline, appointments and progress as they happen, and spot what needs attention before the day gets away.", art: <TiltedPair back="statement" front="report" /> },
    { title: "Less repetitive work", body: "Reminders, assignments and approvals move by themselves, so your team spends its time on people.", art: <TiltedPair back="approval" front="tags" /> },
    { title: "AI that picks up the phone", body: "AI Calling answers, books and follows up, then leaves a clear summary beside the customer record.", art: <OrbitArt /> },
  ];
  return (
    <section className="section">
      <div className="wrap">
        <Intro tag="What it does" lines={["Where everyday work meets", "connected software"]} body="The products differ. What they share is a simple idea: keep the context, the owner and the next step together." />
        <div className="tray md:grid-cols-2">
          {cards.map((card, i) => (
            <Reveal key={card.title} kind="card" delay={(i % 2) * 0.1} className="panel flex flex-col overflow-hidden text-center">
              <div className="grid h-[330px] place-items-center overflow-hidden md:h-[400px]">{card.art}</div>
              <div className="mx-auto max-w-[52ch] pb-3"><h3 className="t-h3">{card.title}</h3><p className="t-body mt-3">{card.body}</p></div>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-center text-[14px] text-mute">Interface previews are illustrative and use sample data.</p>
      </div>
    </section>
  );
}

const paths = [
  { icon: Boxes, name: "One product", body: "For a team with one process to fix first, such as sales follow-ups or the front desk.", price: "By users", unit: "and the modules you need", points: ["CRM, MeloCare, AI Calling or Orbit", "Guided setup and data preparation", "Onboarding for your team", "Support after launch"], href: "/products", cta: "View products" },
  { icon: Workflow, name: "Connected products", body: "For a business that wants calls, customers and daily work to share the same record.", price: "By setup", unit: "products and usage", points: ["Two or more Melorite products", "Shared customer context", "AI Calling linked to your CRM", "One plan for access and roles"], href: site.demoHref, cta: "Book a demo", featured: true },
  { icon: Puzzle, name: "Custom solution", body: "For a workflow that standard software does not cover, from a portal to a full application.", price: "By project", unit: "agreed before we build", points: ["Discovery and a written scope", "Portals, approvals and reports", "Integrations where supported", "Built in reviewable stages"], href: "/custom-solutions", cta: "See how it works" },
];

/** Same three-column rhythm as a price table, with how each quote is worked out instead of invented prices. */
export function Paths({ heading = true }: { heading?: boolean }) {
  return (
    <section className="section">
      <div className="wrap">
        {!heading && <h2 className="sr-only">Ways to start</h2>}
        {heading && <Intro tag="Ways to start" lines={["A starting point for", "every stage of growth"]} body="Pricing depends on your team, usage and setup, so you get a scoped quote after a demo, before you commit to anything."><Btn href="/pricing" arrow>How pricing works</Btn></Intro>}
        <div className="tray lg:grid-cols-3">
          {paths.map(({ icon: Icon, ...plan }, i) => (
            <Reveal key={plan.name} kind="card" delay={i * 0.1} className={`panel flex flex-col ${plan.featured ? "panel-accent" : ""}`}>
              <div className="flex items-center gap-3"><span className={`tile ${plan.featured ? "tile-ink" : ""}`}><Icon /></span><h3 className="t-mono font-medium">{plan.name}</h3></div>
              <p className={`mt-5 ${plan.featured ? "text-white/90" : "text-mute"}`}>{plan.body}</p>
              <p className="mt-5 flex flex-wrap items-baseline gap-x-3"><span className="text-[38px] leading-[1.2] tracking-[-.04em]">{plan.price}</span><span className={plan.featured ? "text-white/90" : "text-mute"}>{plan.unit}</span></p>
              <ul className="mb-8 mt-6 grid gap-3">{plan.points.map((point) => <CheckItem key={point}>{point}</CheckItem>)}</ul>
              <Btn href={plan.href} className="mt-auto w-full">{plan.cta}</Btn>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Articles() {
  const picks = ["what-is-crm-software", ...resources.filter((r) => r.kind !== "case-studies" && ["clinic", "ai-calling"].includes(r.product)).map((r) => r.slug)];
  const items = picks.map((slug) => resources.find((r) => r.slug === slug)!).filter((r, i, all) => all.findIndex((x) => x.product === r.product) === i).slice(0, 3);
  return (
    <section className="section">
      <div className="wrap">
        <div className="intro-row"><Intro align="left" tag="Blog and guides" lines={["Practical reads for", "a better working day"]} body="Ideas and step-by-step guides for sales, clinics, agencies and business phone calls." /><Btn href="/resources">View all</Btn></div>
        <ArticleCards items={items} />
      </div>
    </section>
  );
}
