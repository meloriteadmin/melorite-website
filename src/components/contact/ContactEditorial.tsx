import { Mail, Phone } from "lucide-react";
import { site } from "@/data/site";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { PageTransition } from "@/components/animation/PageTransition";
import { Words } from "@/components/animation/Reveal";
import { SocialLinks } from "@/components/layout/Footer";
import { Btn, Backdrop } from "@/components/ui/kit";
import { ContactForm } from "./ContactForm";

const line = "flex min-h-14 items-center gap-3 rounded-2xl bg-white p-2 pr-4 transition-colors duration-300 hover:bg-brand-50";

/** One third contact details, two thirds gradient holding the form. */
export function ContactEditorial() {
  const { email, phone } = site.contact;
  return (
    <PageTransition>
      <section id="contact" className="p-3 pt-0" aria-label="Contact our team">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
          <div className="flex flex-col rounded-[24px] bg-tray p-5 md:p-8">
            <Breadcrumbs items={[{ name: "Contact" }]} className="" />
            <p className="tag a-rise mt-14 lg:mt-24">Contact</p>
            <h1 className="t-h1 mt-5"><Words play="load" lines={["Let’s talk about", { text: "what comes next", soft: true }]} /></h1>
            <p className="t-body a-rise mt-5 max-w-[42ch]" style={{ "--d": ".3s" } as React.CSSProperties}>A question, an idea or a process you’d like to improve. Tell us what you’re working on and we’ll help you find the right place to start.</p>
            <div className="mt-10 grid gap-2 lg:mt-auto lg:pt-10">
              {email && <a href={`mailto:${email}`} className={line}><span className="tile"><Mail /></span><span className="min-w-0"><span className="block text-[13px] text-mute">Email</span><span className="block truncate">{email}</span></span></a>}
              {phone && <a href={`tel:+91${phone}`} className={line}><span className="tile"><Phone /></span><span><span className="block text-[13px] text-mute">Phone</span>+91 {phone}</span></a>}
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4"><SocialLinks className="bg-ink text-white hover:bg-brand" /><Btn href="/book-demo">Book a demo</Btn></div>
          </div>
          <Backdrop scene="sage" animate className="grid min-h-[760px] place-items-center rounded-[24px] p-3 md:p-10 lg:justify-items-end">
            <div className="a-rise w-full max-w-[560px]" style={{ "--d": ".2s" } as React.CSSProperties}><ContactForm defaultType="sales" /></div>
          </Backdrop>
        </div>
      </section>
    </PageTransition>
  );
}
