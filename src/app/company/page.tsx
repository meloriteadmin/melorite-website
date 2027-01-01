import { Building2, HeartHandshake, Layers, MessageCircle, Rocket, Search, Settings2, Sparkles, Users } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { PageTransition } from "@/components/animation/PageTransition";
import { Reveal, Words } from "@/components/animation/Reveal";
import { FinalCTA } from "@/components/site/FinalCTA";
import { CardTray, PairHero, SplitSection } from "@/components/site/sections";
import { TiltedPair } from "@/components/visuals/MiniCards";
import { Btn, Intro, Backdrop } from "@/components/ui/kit";

export const metadata=pageMetadata('/company','About Melorite | Business Software Company','Meet Melorite, an Indian business software company building focused products for sales, real estate, clinics, agencies, commerce and AI calling.');

const beliefs = [
  { icon: Users, title: "We build for the everyday", body: "A lead that needs a follow-up. A patient arriving for a visit. A client waiting to approve the next piece of work. Melorite brings the right context into these moments." },
  { icon: Sparkles, title: "We build for the people using it", body: "Clear language. Familiar workflows. A next action that makes sense. Useful software should be easy to start with and practical to work in." },
  { icon: Layers, title: "We build for what comes next", body: "Start with the workspace your team needs today. As the business changes, add depth, connect the right records or shape a custom solution." },
];
const details = [
  { icon: Building2, title: "Built for the business", body: "Records and workflows shaped for the job, from sales pipelines and site visits to appointments, approvals and orders." },
  { icon: Settings2, title: "Practical by design", body: "Clear ownership, controlled access and useful automation. Add what helps the process, without adding work for the team." },
  { icon: HeartHandshake, title: "Supported by people", body: "Guided setup, onboarding and support after launch. A human conversation when the process needs a closer look." },
];
const steps = [
  { icon: Search, title: "Understand the workflow", body: "We learn where information gets lost, which decisions slow the day down and what a better process would look like." },
  { icon: Settings2, title: "Configure the workspace", body: "Agree the responsibilities and scope, then shape the setup around the people who will use it." },
  { icon: Rocket, title: "Launch with the team", body: "Help the team get started with confidence, with focused screens and familiar language." },
  { icon: MessageCircle, title: "Keep improving", body: "Help after launch, sensible improvements and custom workflows when your business needs something more." },
];

export default function CompanyPage() {
  return (
    <PageTransition>
      <PairHero crumbs={[{ name: "About Melorite" }]} tag="About Melorite" lines={["Software that understands", "the business"]} body="Every business has its own rhythm. We build software around that work, so growing teams can spend more time doing what they do best." primary={{ label: "Meet the products", href: "/products" }} scene="mesh">
        <TiltedPair back="statement" front="followUp" width={260} />
      </PairHero>
      <section className="section">
        <div className="wrap"><div className="mx-auto max-w-[940px] text-center"><Reveal><p className="tag">Who we are</p></Reveal><h2 className="t-h2 mt-5"><Words lines={["People behind the product,", { text: "people beside your team", soft: true }]} /></h2><Reveal className="t-body mx-auto mt-6 max-w-[62ch]">Melorite is an Indian business software company. We bring product, setup and ongoing support into one conversation, grounded in how your business actually works.</Reveal></div></div>
      </section>
      <section className="section !pt-0"><div className="wrap"><CardTray items={beliefs} columns={3} /></div></section>
      <SplitSection tag="How we work" lines={["The work starts", "with listening"]} body="We learn where information gets lost, which decisions slow the day down and what a better process would look like. Then we shape the setup around the people who will use it." actions={<Btn href="/contact" arrow>Start a conversation</Btn>}>
        <Backdrop scene="lagoon" className="grid min-h-[440px] place-items-center rounded-[24px]"><TiltedPair back="tags" front="record" /></Backdrop>
      </SplitSection>
      <section className="section"><div className="wrap"><Intro tag="What we care about" lines={["Focused on the business,", "careful about the details"]} body="Different industries need different working views. The standard behind them stays consistent: be useful, stay understandable and keep the next step clear." /><CardTray items={details} columns={3} /></div></section>
      <section className="section"><div className="wrap"><Intro tag="Working together" lines={["From the first question", "to a working process"]} body="Thoughtful setup and support make the software useful beyond the demo. We stay close to the work as your team starts and settles in." /><CardTray items={steps} columns={4} /></div></section>
      <FinalCTA title="Let’s start with your business" text="Bring the process you want to improve. We’ll help you find the right product or the right way to build around it." />
    </PageTransition>
  );
}
