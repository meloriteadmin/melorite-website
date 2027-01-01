import { products } from "@/data/products";
import { site } from "@/data/site";

const { email, phone } = site.contact;
const telephone = phone ? `+91${phone}` : undefined;

export const siteIdentity = { "@context": "https://schema.org", "@graph": [
  {
    "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: site.url, slogan: site.tagline,
    logo: { "@type": "ImageObject", "@id": `${site.url}/#logo`, url: `${site.url}${site.logo}`, width: 1200, height: 360 },
    description: "Melorite builds business software for sales, clinics, agencies and AI calling.",
    sameAs: site.social.map(({ href }) => href),
    knowsAbout: ["CRM software", "Clinic management software", "Agency management software", "AI calling", "Custom business software"],
    makesOffer: products.map((p) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: p.name, url: `${site.url}/products/${p.slug}` } })),
    ...(email ? { email } : {}), ...(telephone ? { telephone } : {}),
    ...(email || telephone ? { contactPoint: { "@type": "ContactPoint", contactType: "sales", areaServed: "IN", ...(telephone ? { telephone } : {}), ...(email ? { email } : {}) } } : {}),
  },
  { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: site.url, inLanguage: "en-IN", description: site.description, publisher: { "@id": `${site.url}/#organization` } },
] };
