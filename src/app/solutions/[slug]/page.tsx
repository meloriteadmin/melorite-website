import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Eye, GitBranch, UserRound } from "lucide-react";
import { FinalCTA } from "@/components/site/FinalCTA";
import { CardTray, SplitHero, Workspace } from "@/components/site/sections";
import { PageTransition } from "@/components/animation/PageTransition";
import { Intro, productScene } from "@/components/ui/kit";
import { pageMetadata } from "@/lib/seo";

const solutions = {
  "sales-teams": { title: "CRM Software for Sales Teams", description: "Give sales teams one place to capture leads, qualify opportunities, manage pipelines, follow up and forecast.", product: "crm", audience: "Sales teams", outcome: "A clear owner and next action for every opportunity.", workflow: ["Capture leads", "Qualify", "Assign", "Manage pipeline", "Quote", "Forecast"], capabilities: [["Lead management", "Keep sources, requirements, ownership and qualification in one record."], ["Pipeline discipline", "Move opportunities through agreed stages with activities and quotation context."], ["Manager visibility", "Review targets, follow-ups, pipeline value and expected sales without another spreadsheet."]] },
  "real-estate-developers": { title: "CRM for Real Estate Developers", description: "Connect project enquiries, inventory, site visits, channel partners, bookings and payment milestones.", product: "real-estate", audience: "Real estate developers", outcome: "One shared journey from project enquiry to booked unit.", workflow: ["Enquiry", "Qualification", "Inventory", "Site visit", "Booking", "Payments"], capabilities: [["Project and inventory", "Organise projects, towers, floors and units with shared availability."], ["Buyer journey", "Keep requirements, visits, shortlisted units and follow-ups connected."], ["Post-booking visibility", "Track payment milestones, receipts and customer documents in context."]] },
  "real-estate-brokers": { title: "CRM for Real Estate Brokers", description: "Manage buyer requirements, project interest, property follow-ups, visits and deal progress in one CRM.", product: "real-estate", audience: "Real estate brokers", outcome: "Remember every buyer requirement and promised follow-up.", workflow: ["Buyer enquiry", "Requirement", "Project match", "Visit", "Negotiation", "Outcome"], capabilities: [["Buyer requirements", "Keep location, budget, configuration and timeframe visible from the first call."], ["Project and visit context", "Connect shortlisted options, scheduled visits and feedback to the buyer."], ["Follow-up and reporting", "See active buyers, overdue actions and deal progress across the team."]] },
} as const;

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return Object.keys(solutions).map((slug) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; const solution = solutions[slug as keyof typeof solutions]; return solution ? pageMetadata(`/solutions/${slug}`, `${solution.title} | Melorite`, solution.description) : {}; }

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const solution = solutions[slug as keyof typeof solutions];
  if (!solution) notFound();
  const icons = [UserRound, GitBranch, Eye];
  return (
    <PageTransition>
      <SplitHero crumbs={[{ name: "Solutions" }, { name: solution.audience }]} tag={`For ${solution.audience}`} lines={[solution.title]} body={solution.description} primary={{ label: "Book a demo", href: `/book-demo?product=${solution.product}` }} secondary={{ label: "Explore the products", href: "/products" }} scene={productScene[solution.product]}><Workspace slug={solution.product} className="a-ring" /></SplitHero>
      <section className="section"><div className="wrap"><Intro tag="The outcome" lines={[solution.outcome]} /><CardTray items={solution.workflow.map((title) => ({ title, body: "" }))} columns={3} numbered /></div></section>
      <section className="section"><div className="wrap"><CardTray items={solution.capabilities.map(([title, body], i) => ({ title, body, icon: icons[i] }))} columns={3} /></div></section>
      <FinalCTA href={`/book-demo?product=${solution.product}`} title={`See Melorite with ${solution.audience.toLowerCase()} in mind`} text="Bring your current process and one recent example. We’ll focus the demo on the records, handoffs and decisions your team handles every day." />
    </PageTransition>
  );
}
