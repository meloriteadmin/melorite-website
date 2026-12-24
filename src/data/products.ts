/**
 * Melorite products — single source of truth, taken from the Melorite company profile.
 * Every page, menu, footer and form reads from here.
 */
export type Product = {
  id: string;
  slug: string;
  name: string;
  short: string;
  icon: "Users" | "Stethoscope" | "Headset" | "Orbit";
  /** Products dropdown label, when it differs from `short`. */
  menuLabel?: string;
  /** Existing story-card colour to reuse; defaults to the product id. */
  tone?: string;
  summary: string;
  headline: [string, string];
  lead: string;
  body: string;
  does: string[];
  goodFor: string;
  kicker: string;
};

export const products: Product[] = [
  {
    id: "crm", slug: "crm", name: "Melorite CRM", short: "CRM", icon: "Users",
    summary: "Connect leads, campaigns, customers and sales follow-ups in one focused workspace.",
    headline: ["Never lose", "a lead again."],
    lead: "Every enquiry, call and follow-up, all in one place.",
    body: "You’ll always know who to call next, what they asked for last time, and which deals are about to close. No more digging through notebooks or chats.",
    does: ["Collects leads from your website, ads and WhatsApp", "Shows every deal and the stage it’s at", "Reminds your team when to follow up", "Keeps the full history of every customer", "Sends each lead to the right person", "Gives you clear, simple sales reports"],
    goodFor: "Any business that sells: sales teams, service businesses, consultants and growing companies of every size.",
    kicker: "Sales teams",
  },
  {
    id: "clinic", slug: "clinic", name: "Melo Clinic", short: "Clinic", menuLabel: "Clinic Software", icon: "Stethoscope",
    summary: "Handle appointments, patient records, prescriptions and billing from one simple screen.",
    headline: ["Simplifying Clinic Operations.", "Enhancing Patient Care."],
    lead: "Appointments, records and billing, all on one simple screen.",
    body: "Your front desk stays calm, your doctors see what they need before every visit, and patients get a smoother experience from booking to billing.",
    does: ["Books and manages appointments for every doctor", "Keeps complete patient records and history", "Creates prescriptions in seconds", "Handles billing and payments", "Sends reminders and follow-up messages", "Works for single and multi-doctor clinics"],
    goodFor: "Clinics of every kind: general, dental, skin, physiotherapy and specialty practices.",
    kicker: "Clinics",
  },
  {
    id: "ai-calling", slug: "ai-calling", name: "Melorite AI Calling", short: "AI Calling", icon: "Headset",
    summary: "An AI agent that answers your incoming calls and makes your outgoing ones.",
    headline: ["An extra team member", "on the phone, all day."],
    lead: "It answers your calls and makes them for you.",
    body: "Melorite AI Calling talks to your customers naturally, understands what they need and gets things done. After every call, it notes what was said and what happens next, so nothing slips through.",
    does: [],
    goodFor: "Clinics, real estate teams, agencies, online stores, sales teams and any business that runs on the phone.",
    kicker: "Every business on the phone",
  },
  {
    id: "orbit", slug: "orbit", name: "Melorite Orbit", short: "Orbit", icon: "Orbit", tone: "commerce",
    summary: "All-in-one agency management, from client management and content planning to approvals, reporting and billing.",
    headline: ["From Client Brief to Business Growth.", "One Platform."],
    lead: "From Client Brief to Business Growth. One Platform.",
    body: "Orbit is an all-in-one agency management platform that simplifies client management, creative production, content planning, team collaboration, approvals, reporting and billing.",
    does: ["Lead & Client Management", "Strategy & Campaign Planning", "Creative Production Management", "Approval & Revision Management", "Dedicated Client Portal", "Billing & Invoicing"],
    goodFor: "Digital marketing agencies, social media agencies, advertising agencies, branding agencies, creative studios, video production companies, performance marketing agencies and website development agencies.",
    kicker: "Agency management",
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);

/** Products menu order (desktop dropdown and mobile drawer). Other sections keep the order above. */
export const menuProducts = ["orbit", "clinic", "crm", "ai-calling"].map((slug) => productBySlug(slug)!);

/** Product page URL, or the products overview when that product has no page. */
export const productHref = (slug: string) => productBySlug(slug) ? `/products/${slug}` : "/products";

/** No longer offered or linked. Names are kept for published resources and the enquiry API's accepted values. */
const retiredProducts = [
  { id: "real-estate", slug: "real-estate", name: "Melorite Real Estate", short: "Real Estate" },
  { id: "agency", slug: "agency", name: "Melorite Agency", short: "Agency" },
  { id: "commerce", slug: "commerce", name: "Melorite Commerce", short: "Commerce" },
];
export const productName = (slug: string) => (productBySlug(slug) ?? retiredProducts.find((p) => p.slug === slug))?.short;

export const agencyPortal = ["See their strategy and content calendar", "Follow tasks and work in progress", "Preview posts and reels before they go live", "Approve work or ask for revisions in one click", "Check invoices and payment status", "Get every update without a single call"];

export const callFlows = {
  inbound: { title: "Inbound calls", subtitle: "When customers call you", steps: ["Answers every call, even after hours", "Understands what the caller needs", "Books appointments, site visits and meetings", "Answers common questions", "Takes enquiries and passes them to your team"] },
  outbound: { title: "Outbound calls", subtitle: "When you need to reach them", steps: ["Calls new leads while they’re still interested", "Follows up at the right time", "Sends reminders and confirms bookings", "Confirms orders before you ship", "Reaches customers who left items in their cart"] },
};

export const reasons = [
  ["It already fits", "Each product is built for one kind of business, so it works the way you already do."],
  ["Guided setup", "We plan setup around your workflow and the scope your team needs."],
  ["Easy for everyone", "Clean, simple screens your team will understand from day one."],
  ["Saves your time", "Reminders and simple workflows take care of the repetitive work."],
  ["Controlled access", "Decide who can access the records relevant to their work. Discuss hosting and security requirements during setup."],
  ["Grows with you", "Add people, branches and features whenever you need them."],
  ["We’re with you", "Real people to help you set up, and to support you long after you go live."],
] as const;

export const customBuilds = ["Custom features added to any Melorite product", "Workflows and approvals made for your process", "Connections with the tools you already use", "Dashboards and reports you actually need", "Portals for your customers, partners or team", "Complete software, built from scratch"];
export const customSteps = [["Discovery", "We learn how the work runs today, where it slows down and what a better outcome looks like."], ["Plan", "You get a clear scope, delivery approach and commercial plan before the build begins."], ["Build", "We create the workflow in useful stages and review progress with the people who will use it."], ["Launch", "We prepare the workspace, help the team understand it and move the agreed process live."], ["Support", "We stay available after launch and help the solution evolve as the business changes."]] as const;
export const startSteps = [["Book a demo", "Tell us about your business. We’ll show you exactly how Melorite works for you."], ["We set it up", "We set everything up around the way your team works. You don’t have to figure it out alone."], ["You go live", "Your team starts using it from day one, and we’re still here whenever you need us."]] as const;
export const painPoints = ["A patient calls after hours and books with another clinic.", "A buyer asks about a flat, and nobody calls back for two days.", "A client asks “what’s the status?” for the fifth time this week.", "A COD order comes back because no one confirmed it.", "Your team spends more time on spreadsheets than on real work."];

export const enquiryTypes = [
  { value: "demo", label: "Book a demo" },
  { value: "sales", label: "Talk to sales" },
  { value: "custom", label: "Custom solution" },
  { value: "general", label: "General enquiry" },
] as const;
export const preferredTimes = ["morning", "afternoon", "evening", "flexible"] as const;
export const businessTypes = ["sales", "real-estate", "clinic", "agency", "commerce", "other"] as const;
export const teamSizes = ["1-5", "6-20", "21-50", "51-200", "200+"] as const;
/** Unchanged enquiry contract: the same ids and order the form and API already accept. */
const enquiryProductIds = ["crm", "real-estate", "clinic", "agency", "commerce", "ai-calling"];
export const productInterests = [...enquiryProductIds.map((id) => ({ id, name: [...products, ...retiredProducts].find((p) => p.id === id)!.name })), { id: "custom-solution", name: "Custom Solutions" }] as const;
