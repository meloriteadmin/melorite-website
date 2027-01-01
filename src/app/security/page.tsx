import { LockKeyhole, ShieldCheck, UsersRound } from "lucide-react";
import { FinalCTA } from "@/components/site/FinalCTA";
import { PageTransition } from "@/components/animation/PageTransition";
import { Reveal } from "@/components/animation/Reveal";
import { CardTray, PlainHero, SplitSection } from "@/components/site/sections";
import { Btn, CheckItem } from "@/components/ui/kit";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/data/site";

export const metadata = pageMetadata("/security", "Security at Melorite | Product & Data Controls", "Learn how Melorite approaches HTTPS, controlled access, data separation, operational safeguards and security scoping without unverified certification claims.");

const controls = [
  [LockKeyhole, "Protected connections", "The public Melorite website is served over HTTPS. Product deployment, hosting and domain requirements are confirmed for each implementation."],
  [UsersRound, "Role-aware access", "User roles and permission boundaries can be configured around agreed responsibilities so people work with the records relevant to them."],
  [ShieldCheck, "Data separation", "Organisational records are designed to remain separated. The exact access model, hosting and isolation requirements are reviewed during setup."],
] as const;

const scope = ["Roles and permission boundaries", "Organisation and record access rules", "Audit history required by the workflow", "File handling and storage requirements", "Backup and recovery expectations", "Hosting and infrastructure responsibilities", "Data import and export process", "Incident and support contacts"];

export default function SecurityPage() {
  return (
    <PageTransition>
      <PlainHero crumbs={[{ name: "Security" }]} tag="Security" lines={["Clear controls,", { text: "careful claims", soft: true }]} body="Security depends on product scope, deployment and the data involved. We explain the controls that apply to your setup and do not claim certifications that have not been independently verified.">
        <h2 className="sr-only">How access and data are protected</h2>
        <CardTray items={controls.map(([icon, title, body]) => ({ icon, title, body }))} columns={3} />
      </PlainHero>
      <SplitSection tag="During discovery" lines={["Confirm the controls", "your workflow needs"]} body="The final security position belongs in the written scope, not in a generic marketing promise. File storage, backups, audit history and infrastructure responsibilities are documented for the implementation rather than assumed.">
        <ul className="tray sm:grid-cols-2">{scope.map((item) => <CheckItem key={item} className="panel !p-4">{item}</CheckItem>)}</ul>
      </SplitSection>
      <section className="section">
        <div className="wrap"><Reveal kind="card" className="on-dark rounded-[24px] bg-ink p-6 text-white md:p-14"><p className="tag">Certifications and technology</p><h2 className="t-h2 mt-5">Verify before relying</h2><p className="mt-5 max-w-[72ch] text-white/80">Melorite does not claim SOC 2, ISO, HIPAA, GDPR certification or any other compliance certification on this page. Database, file storage, backup, retention and infrastructure choices can vary by implementation and should be confirmed in writing for your scope.</p><div className="mt-8 flex flex-wrap items-center gap-6"><Btn href="/contact?enquiry=sales" tone="accent" arrow className="[&_.arr]:!bg-white [&_.arr]:!text-ink">Ask a question</Btn>{site.contact.email && <p className="text-white/80">Report a suspected security issue to <a className="underline underline-offset-4" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.</p>}</div></Reveal></div>
      </section>
      <FinalCTA title="Discuss security in context" text="Tell us what data, users and workflow are involved. We’ll address the relevant controls during product discovery." />
    </PageTransition>
  );
}
