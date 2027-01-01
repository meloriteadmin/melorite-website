import Link from "next/link";
import { site } from "@/data/site";
import { productHref, products } from "@/data/products";
import { Logo } from "@/components/shared/Logo";
import { Btn } from "@/components/ui/kit";

const icons: Record<string, React.ReactNode> = {
  Facebook: <path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.7V13h2.7v8h3.1Z" />,
  Instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="17.2" cy="6.8" r="1.1" /></>,
  LinkedIn: <path d="M5.2 8.8h3V19h-3V8.8Zm1.5-4.6a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5ZM10 8.8h2.9v1.4h.1c.4-.8 1.4-1.7 3-1.7 3.1 0 3.7 2 3.7 4.7V19h-3v-5c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6V19H10V8.8Z" />,
};

export function SocialLinks({ className = "bg-white/10 text-white hover:bg-brand" }: { className?: string }) {
  return (
    <ul className="flex gap-2">
      {site.social.map(({ label, href }) => (
        <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={`grid size-11 place-items-center rounded-full transition-colors duration-300 ${className}`}><svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden>{icons[label]}</svg></a></li>
      ))}
    </ul>
  );
}

const columns = [
  { title: "Products", links: [...products.map((p) => [p.short, productHref(p.slug)]), ["Melorite platform", "/platform"], ["Custom solutions", "/custom-solutions"]] },
  { title: "Resources", links: [["Library", "/resources"], ["Blog", "/resources/blog"], ["Guides", "/resources/guides"], ["Case studies", "/resources/case-studies"]] },
  { title: "Company", links: [["About Melorite", "/company"], ["Contact", "/contact"], ["Contact sales", "/contact?enquiry=sales"], ["Book a demo", site.demoHref]] },
];

export function Footer() {
  const { email, phone } = site.contact;
  return (
    <footer className="on-dark m-3 mt-0 rounded-[24px] bg-ink text-white">
      <div className="mx-auto max-w-[1376px] px-6 pb-8 pt-12 md:px-12 md:pt-14">
        <div className="grid gap-12 overflow-x-clip lg:grid-cols-[1.35fr_2fr] lg:gap-20">
          <div data-reveal="up">
            <Logo tone="ink" className="h-[28px]" />
            <p className="mt-6 max-w-[42ch] text-white/75">Software that fits your business. Built for your industry, simple for your team.</p>
            <div className="mt-7 flex items-center justify-between gap-3 rounded-full bg-white/10 p-2 pl-5 sm:max-w-[440px] sm:pl-6"><span className="text-white/85">See it in action</span><Btn href={site.demoHref} tone="accent" arrow className="[&_.arr]:!bg-white [&_.arr]:!text-ink">Demo</Btn></div>
            <div className="mt-7"><SocialLinks /></div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {columns.map((column, i) => (
              <nav key={column.title} aria-label={column.title} data-reveal="slide" style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}>
                <p className="t-mono !text-[13px] text-white/60">{column.title}</p>
                <ul className="mt-4 grid gap-1">{column.links.map(([label, href]) => <li key={label}><Link href={href} className="inline-block py-1.5 text-white/90 transition-opacity duration-300 hover:opacity-65">{label}</Link></li>)}</ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-white/12 pt-6 text-[14px] text-white/70 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">{[["Privacy policy", "/privacy"], ["Terms and conditions", "/terms"], ["Security", "/security"]].map(([label, href]) => <li key={href}><Link href={href} className="inline-block py-1.5 hover:text-white">{label}</Link></li>)}</ul>
          <p className="flex flex-wrap gap-x-6 gap-y-1">{email && <a className="py-1.5 hover:text-white" href={`mailto:${email}`}>{email}</a>}{phone && <a className="py-1.5 hover:text-white" href={`tel:+91${phone}`}>+91 {phone}</a>}</p>
          <p>© {new Date().getFullYear()} Melorite. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
