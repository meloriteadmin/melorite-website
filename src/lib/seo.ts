import type { Metadata } from "next";
import { site } from "@/data/site";
export function pageMetadata(path: string, title: string, description: string, ownImage = false): Metadata {
  const image = { url: ownImage ? `/social${path}.png` : "/opengraph-image", width: 1200, height: 630, alt: title };
  const fullTitle = title.includes("Melorite") ? title : `${title} | Melorite`;
  return { title: { absolute: fullTitle }, description, alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, locale: "en_IN", title: fullTitle, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] } };
}
export function jsonLd(value: unknown) { return JSON.stringify(value).replace(/</g, "\\u003c"); }
