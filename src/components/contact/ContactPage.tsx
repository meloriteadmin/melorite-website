import { CalendarCheck, Mail, MessageSquare, Phone, Search } from "lucide-react";
import { site } from "@/data/site";
import { PageTransition } from "@/components/animation/PageTransition";
import { Reveal } from "@/components/animation/Reveal";
import { CardTray, PlainHero } from "@/components/site/sections";
import { TiltedPair } from "@/components/visuals/MiniCards";
import { CheckItem, Intro, Backdrop } from "@/components/ui/kit";
import { ContactForm } from "./ContactForm";

const steps = [
  { icon: MessageSquare, title: "Tell us about your business", body: "Share your name, email and a quick line about what you need." },
  { icon: Search, title: "We understand your workflow", body: "We review the requirements and identify the product and setup questions to discuss." },
  { icon: CalendarCheck, title: "We show the relevant product", body: "The demo focuses on relevant workflows, your questions and a practical next step." },
];

/** Demo request: centred heading over a tray holding the form and what to expect. */
export function ContactPage({ type = "demo" }: { type?: string }) {
  const { email, phone } = site.contact;
  return (
    <PageTransition>
      <PlainHero crumbs={[{ name: "Book a demo" }]} tag="Book a demo" lines={["See Melorite", { text: "in your workflow", soft: true }]} body="Tell us how the work runs today. We’ll focus the conversation on the product, process and questions relevant to your team.">
        <div id="contact" className="tray lg:grid-cols-[1.15fr_1fr]">
          <Reveal kind="card" className="rounded-xl bg-white"><ContactForm defaultType={type} /></Reveal>
          <Reveal kind="card" delay={0.1} className="grid gap-[inherit] [grid-template-rows:minmax(300px,1fr)_auto]">
            <Backdrop scene="silver" className="grid min-h-[320px] place-items-center rounded-xl"><TiltedPair back="appointments" front="followUp" width={190} /></Backdrop>
            <div className="panel md:!p-7"><h2 className="t-h3">Bring the process that needs to work better</h2>
              <ul className="mt-5 grid gap-3">{["See the product in the context of your business", "Ask about setup, workflow and fit", "Leave with a clear next step, without pressure"].map((x) => <CheckItem key={x}>{x}</CheckItem>)}</ul>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1 border-t border-line pt-4">{phone && <a href={`tel:+91${phone}`} className="link flex items-center gap-2 py-2"><Phone className="size-4 text-brand" />+91 {phone}</a>}{email && <a href={`mailto:${email}`} className="link flex items-center gap-2 py-2"><Mail className="size-4 text-brand" />{email}</a>}</div>
            </div>
          </Reveal>
        </div>
      </PlainHero>
      <section className="section"><div className="wrap"><Intro tag="What happens next" lines={["Three straightforward", "steps to a useful demo"]} /><CardTray items={steps} columns={3} /></div></section>
    </PageTransition>
  );
}
