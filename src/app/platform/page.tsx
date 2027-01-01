import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { BarChart3, Bot, Database, KeyRound, LockKeyhole, Plug, UsersRound, Workflow } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { Reveal } from "@/components/animation/Reveal";
import { PageTransition } from "@/components/animation/PageTransition";
import { Expertise } from "@/components/home/HomeSections";
import { ProductRow } from "@/components/home/ProductRow";
import { FinalCTA } from "@/components/site/FinalCTA";
import { CardTray, FloatHero } from "@/components/site/sections";
import { StorySlider } from "@/components/site/StorySlider";
import { Mini } from "@/components/visuals/MiniCards";
import { Btn, Intro } from "@/components/ui/kit";

export const metadata: Metadata = pageMetadata("/platform", "Connected Business Management Platform", "See how Melorite products share business records, workflows, permissions, automation, AI and reporting to keep everyday operations connected.");

const capabilities = [
  { icon: Database, title: "Connected business data", body: "Keep customers, conversations, work and outcomes connected, so context does not disappear between tools." },
  { icon: UsersRound, title: "Users and access", body: "Give each person the workspace and information they need while keeping responsibilities clear." },
  { icon: Workflow, title: "Practical automation", body: "Use reminders, triggers and repeatable workflows to reduce manual follow-up and routine admin." },
  { icon: Bot, title: "Useful AI", body: "Bring AI into real business moments, from phone conversations to summaries and next actions." },
  { icon: BarChart3, title: "Dashboards and reporting", body: "Turn day-to-day activity into clear views of work, progress and performance." },
  { icon: Plug, title: "Connections where needed", body: "Connect Melorite with other business tools when a supported integration is part of your setup." },
] as const;

const layers = [
  ["Record", "A customer, patient, client or project keeps the working context."],
  ["Workflow", "Clear stages, owners and access show how the work should move."],
  ["Automation", "Useful triggers handle reminders, updates and repeatable next steps."],
  ["Insight", "Dashboards show progress, exceptions and the work needing attention."],
];

export default function PlatformPage() {
  return (
    <PageTransition>
      <FloatHero crumbs={[{ name: "Platform" }]} tag="The Melorite platform" lines={["The platform behind", { text: "every Melorite product", soft: true }]} body="A common foundation for your people, business records, workflows, automation, AI and reporting." primary={{ label: "Book a demo", href: "/book-demo" }} secondary={{ label: "Explore the platform", href: "#capabilities" }} scene="mesh-flip">
        <div className="flex items-start justify-center"><Mini name="record" width={250} className="a-float -rotate-6 shadow-2xl" /><Mini name="report" width={250} className="a-float -ml-16 mt-24 rotate-6 shadow-2xl" style={{ "--d": "-3s" } as CSSProperties} /></div>
      </FloatHero>
      <section id="capabilities" className="section">
        <div className="wrap"><Intro tag="One foundation" lines={["A consistent way", "to run the work"]} body="Each Melorite product understands a different business. Underneath, they share the same calm approach to records, ownership, activity and decisions." /><CardTray items={capabilities} columns={3} /></div>
      </section>
      <section className="section">
        <div className="wrap"><Intro tag="How it works" lines={["Shared context turns", "activity into action"]} /><CardTray items={layers.map(([title, body]) => ({ title, body }))} columns={4} numbered /></div>
      </section>
      <Expertise />
      <section className="section">
        <div className="wrap grid gap-4 lg:grid-cols-2">
          {([[LockKeyhole, "Protected by design", "Melorite keeps organizations separate and uses controlled access so people see the information appropriate to their work. Specific hosting, backup and security requirements can be discussed during setup."], [KeyRound, "Built to grow with you", "Add users, teams, locations and workflow depth as the business changes, without losing the simple experience that helped people start."]] as const).map(([Icon, title, body], i) => (
            <Reveal key={title} kind="card" delay={i * 0.1} className={`panel-grey flex min-h-[320px] flex-col md:!p-8 ${i ? "" : "panel-ink"}`}><span className="tile"><Icon /></span><h2 className="t-title mt-auto pt-10">{title}</h2><p className={`mt-3 max-w-[56ch] ${i ? "text-mute" : "text-white/80"}`}>{body}</p></Reveal>
          ))}
        </div>
      </section>
      <section className="section"><div className="wrap"><Intro tag="Products" lines={["Four ways in,", "one way of working"]}><Btn href="/products" arrow>View products</Btn></Intro><ProductRow /></div></section>
      <StorySlider />
      <FinalCTA title="Find the right starting point" text="Tell us how your business works. We’ll show you the Melorite product and platform capabilities that fit." />
    </PageTransition>
  );
}
