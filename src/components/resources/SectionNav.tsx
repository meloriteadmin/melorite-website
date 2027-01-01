import Link from "next/link";
import { resourceSections } from "@/data/resources";

const links = [{ slug: "", title: "All" }, ...resourceSections, { slug: "comparisons", title: "Comparisons" }];

export function SectionNav({ current }: { current: string }) {
  return (
    <nav aria-label="Resource sections" className="mb-10 flex flex-wrap justify-center gap-2">
      {links.map(({ slug, title }) => <Link key={title} href={slug ? `/resources/${slug}` : "/resources"} aria-current={slug === current ? "page" : undefined} className={`inline-flex min-h-11 items-center rounded-full px-5 text-[15px] transition-colors duration-300 ${slug === current ? "bg-ink text-white" : "bg-tray hover:bg-[#e4e4e4]"}`}>{title}</Link>)}
    </nav>
  );
}
