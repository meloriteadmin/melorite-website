import Link from "next/link";
import { site } from "@/data/site";
import { jsonLd } from "@/lib/seo";

/** Small visible trail plus matching BreadcrumbList data. */
export function Breadcrumbs({ items, schema = true, className = "wrap pt-4" }: { items: { name: string; href?: string }[]; schema?: boolean; className?: string }) {
  const crumbs = [{ name: "Home", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="crumbs flex flex-wrap gap-x-2">
        {crumbs.map((item, i) => <li key={item.name} className="flex items-center gap-2">{i > 0 && <span aria-hidden>/</span>}{item.href ? <Link href={item.href}>{item.name}</Link> : <span aria-current="page" className="py-1">{item.name}</span>}</li>)}
      </ol>
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, ...(item.href ? { item: `${site.url}${item.href === "/" ? "" : item.href}` } : {}) })) }) }} />}
    </nav>
  );
}
