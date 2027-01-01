import type { Metadata } from "next";
import { AppWindow, Blocks, Cable, ChartNoAxesColumn, GitBranch, LayoutDashboard, Plug, Route, UsersRound, Workflow } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { customBuilds, customSteps } from "@/data/products";
import { PageTransition } from "@/components/animation/PageTransition";
import { FinalCTA } from "@/components/site/FinalCTA";
import { CardTray, PlainHero, SplitSection } from "@/components/site/sections";
import { WorkflowGraph } from "@/components/site/WorkflowGraph";
import { StorySlider } from "@/components/site/StorySlider";
import { Reveal } from "@/components/animation/Reveal";
import { Btn, CheckItem, Faq, Intro, Backdrop } from "@/components/ui/kit";

export const metadata: Metadata = pageMetadata("/custom-solutions", "Custom Business Software Development", "Extend Melorite with custom CRM development, business workflow automation, customer portals, dashboards and software integrations. Discuss your process.");

const customCases = [
  ["An unusual workflow", "Your team follows a process that standard software does not cover cleanly."],
  ["A specific approval path", "Work needs to move through particular people, conditions or decisions."],
  ["A portal", "Customers, partners or teams need a focused place to see information and act."],
  ["Reporting or integration", "Important information must connect with another system or appear in a specific view."],
] as const;

const useCases = [
  ["Operations approval", "Route purchases, exceptions or requests through the right people and keep every decision visible."],
  ["Partner workspace", "Give distributors, channel partners or vendors a focused portal for shared records and actions."],
  ["Customer service portal", "Let customers submit requests, see progress and access the information relevant to them."],
  ["Internal operations system", "Replace a collection of sheets and hand-offs with one role-aware working system."],
] as const;

const faqs = [
  ["Do you customize existing Melorite products?", "Yes. A custom solution can extend a Melorite product when its core workflow is already the right starting point."],
  ["Can you build a separate application?", "Yes. When an extension would create the wrong experience, we can plan a complete application around the requirement."],
  ["Can it connect with our current tools?", "We review the available interfaces, data and operational need before confirming any integration in scope."],
  ["How is the scope decided?", "Discovery turns the current workflow, users, decisions and required outcomes into a clear proposed scope before building begins."],
  ["Will our team receive support after launch?", "Support and the approach to ongoing improvements are agreed as part of the project plan."],
] as const;

const capabilities = [
  { Icon: Plug, label: "Integrations", title: "Connect the tools that matter", body: "Where supported, we can connect Melorite with the systems your business already depends on." },
  { Icon: LayoutDashboard, label: "Portals", title: "Give each audience a clear view", body: "Create focused customer, partner or team portals with the right information and actions." },
  { Icon: AppWindow, label: "Complete software", title: "Build a separate application", body: "When extending a product is not the right answer, we can plan and build an application around the requirement." },
] as const;

const project = "/contact?enquiry=custom&product=custom-solution";
const caseIcons = [Workflow, GitBranch, LayoutDashboard, Cable];
const useIcons = [Route, UsersRound, AppWindow, ChartNoAxesColumn];

export default function CustomSolutionsPage() {
  return (
    <div data-custom-solution-design>
      <PageTransition>
        <PlainHero crumbs={[{ name: "Custom Solutions" }]} tag="Custom business software" size="t-display" lines={["Software built around", { text: "exactly how you work", soft: true }]} body="Extend a Melorite product or build an internal system around your workflow, users and decisions. Agree the scope before development begins." primary={{ label: "Discuss your project", href: project }} secondary={{ label: "See how it works", href: "#how-it-works" }}>
          <Backdrop scene="mesh" className="rounded-[24px] p-3 md:p-10 lg:p-16"><div className="mx-auto max-w-[1000px]"><WorkflowGraph /></div></Backdrop>
        </PlainHero>

        <section className="section"><div className="wrap"><Intro tag="When it makes sense" lines={["When the workflow matters", "more than the template"]} /><CardTray items={customCases.map(([title, body], i) => ({ title, body, icon: caseIcons[i] }))} /></div></section>

        <SplitSection tag="What we build" lines={["What we can", "build for you"]} body="A process of your own. A team that has outgrown spreadsheets. A product that needs to do a little more. Custom work can also build on the shared records, permissions and workflows of the Melorite platform." actions={<><Btn href={project} arrow>Discuss your project</Btn><Btn href="/platform" tone="grey">See the platform</Btn></>}>
          <div className="panel-grey panel-ink md:!p-8"><span className="tile"><Blocks /></span><ul className="mt-10 grid gap-1">{customBuilds.map((name) => <CheckItem key={name} className="border-t border-white/12 py-4 text-[17px]">{name}</CheckItem>)}</ul></div>
        </SplitSection>

        <section id="how-it-works" className="section"><div className="wrap"><Intro tag="How it works" lines={["From first conversation", "to launch"]} body="We plan the solution, build it in useful stages and help you launch." /><CardTray items={customSteps.map(([title, body]) => ({ title, body }))} columns={5} numbered /></div></section>

        <section className="section">
          <div className="wrap"><Intro tag="Built around your business" lines={["Connect what you have,", "build what you need"]} />
            <div className="tray lg:grid-cols-3">{capabilities.map(({ Icon, label, title, body }, i) => <Reveal key={label} kind="card" delay={i * 0.1} className={`panel flex min-h-[340px] flex-col ${i === 1 ? "panel-accent" : ""}`}><div className="flex items-center gap-3"><span className={`tile ${i === 1 ? "tile-ink" : ""}`}><Icon /></span><p className="t-mono !text-[14px]">{label}</p></div><h3 className="t-title mt-auto pt-10">{title}</h3><p className={`mt-3 ${i === 1 ? "text-white/90" : "text-mute"}`}>{body}</p></Reveal>)}</div>
          </div>
        </section>

        <section className="section"><div className="wrap"><Intro tag="Example use cases" lines={["Specific software", "for specific work"]} body="Sample projects that show the kind of work a custom solution can cover." /><CardTray items={useCases.map(([title, body], i) => ({ title, body, icon: useIcons[i], note: `Sample ${i + 1}` }))} /></div></section>
        <StorySlider />
        <section className="section"><div className="wrap"><Intro tag="FAQ" lines={["Questions before discovery"]} /><Faq items={faqs.map(([question, answer]) => ({ question, answer }))} /></div></section>
        <FinalCTA href={project} label="Discuss your project" title="Tell us what’s slowing you down" text="We’ll help identify whether a product extension or a complete custom application is the better fit." />
      </PageTransition>
    </div>
  );
}
