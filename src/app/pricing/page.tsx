import { Building2, Headset, Puzzle, Users } from "lucide-react";
import { FinalCTA } from "@/components/site/FinalCTA";
import { PageTransition } from "@/components/animation/PageTransition";
import { Reveal } from "@/components/animation/Reveal";
import { PlainHero } from "@/components/site/sections";
import { Paths } from "@/components/home/HomeSections";
import { Btn, CheckItem, Faq, Intro } from "@/components/ui/kit";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/pricing", "Melorite Pricing | CRM, Real Estate & AI Calling", "Understand how Melorite pricing is structured for CRM, Real Estate, AI Calling and Custom Solutions. Request a scoped quote or demo.");

const plans = [
  { name: "CRM", href: "/products/crm", model: "Based on users and scope", body: "For teams managing leads, opportunities, campaigns, follow-ups, quotations and sales reporting.", factors: ["Number of users", "Required CRM modules", "Data import and setup", "Workflow configuration"] },
  { name: "Real Estate", href: "/products", model: "Based on users, projects and scope", body: "For developers, brokers and property teams managing leads, inventory, visits, bookings and payments.", factors: ["Users and teams", "Projects and inventory", "Booking and payment workflow", "Data preparation"] },
  { name: "AI Calling", href: "/products/ai-calling", model: "Based on usage and call flow", body: "For inbound or outbound conversations that need qualification, booking, summaries and CRM handoff.", factors: ["Inbound or outbound use", "Calling volume and duration", "Languages and call flow", "Booking, transfer and CRM actions"] },
  { name: "Custom Solutions", href: "/custom-solutions", model: "Custom project pricing", body: "For product extensions, portals, integrations, dashboards or complete applications built around a defined requirement.", factors: ["Discovery and scope", "Roles and workflows", "Integrations and data", "Delivery and support plan"] },
] as const;

const icons = [Users, Building2, Headset, Puzzle];

const questions = [
  { question: "Why isn’t there a price list here?", answer: "Melorite pricing depends on product, users, usage and implementation scope. A single number would be wrong for most teams, so we confirm the commercial structure after understanding the workflow." },
  { question: "When do we see the price?", answer: "Before you commit. The quote follows the demo and is based on the scope we agree together." },
  { question: "How is AI Calling priced?", answer: "It depends on inbound or outbound use, calling volume and duration, languages, and actions such as booking, transfer and CRM updates." },
  { question: "How do custom projects work?", answer: "Discovery turns your workflow, users and decisions into a written scope. The project is priced from that scope before building begins." },
];

export default function PricingPage() {
  return (
    <PageTransition>
      <PlainHero crumbs={[{ name: "Pricing" }]} tag="Pricing" lines={["Pricing shaped by", { text: "the work you need", soft: true }]} body="Melorite pricing depends on product, users, usage and implementation scope. We confirm the commercial structure after understanding the workflow, before you commit." primary={{ label: "Book a demo", href: "/book-demo" }} secondary={{ label: "Contact sales", href: "/contact?enquiry=sales" }} />
      <div className="[&_.section]:pt-0"><Paths heading={false} /></div>
      <section id="compare-plans" className="section">
        <div className="wrap">
          <Intro tag="What shapes a quote" lines={["Choose the closest", "starting point"]} />
          <div className="tray md:grid-cols-2">
            {plans.map((plan, i) => { const Icon = icons[i]; return (
              <Reveal key={plan.name} kind="card" delay={(i % 2) * 0.1} className="panel flex flex-col md:!p-7">
                <div className="flex items-center gap-3"><span className="tile"><Icon /></span><h3 className="t-h3">{plan.name}</h3></div>
                <p className="t-body mt-5">{plan.body}</p><p className="mt-5 text-[19px] tracking-[-.03em] text-brand-600">{plan.model}</p>
                <ul className="mb-8 mt-5 grid gap-3 sm:grid-cols-2">{plan.factors.map((x) => <CheckItem key={x}>{x}</CheckItem>)}</ul>
                <Btn href={plan.href} className="mt-auto w-full">Learn more</Btn>
              </Reveal>
            ); })}
          </div>
        </div>
      </section>
      <section className="section"><div className="wrap"><Intro tag="FAQ" lines={["Pricing questions"]} /><Faq items={questions} /></div></section>
      <FinalCTA title="Get a quote that matches your scope" text="Show us the workflow, the number of people and the product you have in mind. We’ll take it from there." />
    </PageTransition>
  );
}
