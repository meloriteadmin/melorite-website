export type Feature = {
  title: string;
  source: string;
  body: string;
  color: "indigo" | "coral" | "teal" | "green";
};

export type ProductPageContent = {
  slug: string;
  eyebrow: string;
  headline: [string, string];
  subhead: string;
  problemThing: string;
  problemTitle: string;
  problemCopy: string[];
  staleWarning: string;
  workspace: string;
  features: Feature[];
  showcaseOne: { title: string; body: string };
  showcaseTwo: { number: string; title: string; body: string; link: string };
  signalsTitle: [string, string];
  signals: [string, string, string];
};

const feature = (title: string, source: string, body: string, color: Feature["color"]): Feature => ({ title, source, body, color });

export const productPages: Record<string, ProductPageContent> = {
  crm: {
    slug: "crm",
    eyebrow: "Melorite CRM",
    headline: ["Never lose", "a lead again."],
    subhead: "Bring leads, campaigns, customer history and your sales pipeline into one working view.",
    problemThing: "pipeline",
    problemTitle: "Your pipeline shouldn’t depend on memory.",
    problemCopy: [
      "A lead arrives on WhatsApp. A quote lives in someone’s inbox. The next call is written in a notebook.",
      "By the time your team pieces it together, the customer has moved on. That’s why we built Melorite CRM.",
    ],
    staleWarning: "6 of 8 fields are missing or outdated",
    workspace: "sales workspace",
    features: [
      feature("Leads & sources", "Website · ads · WhatsApp", "Capture enquiries and track the campaigns and sources behind them.", "indigo"),
      feature("Scoring & assignment", "Qualification · routing", "Prioritize leads with agreed scoring rules and a clear owner.", "teal"),
      feature("Sales pipeline", "Accounts · opportunities", "Connect contacts and accounts to opportunities at every stage.", "coral"),
      feature("Activities & sequences", "Follow-ups · automation", "Plan repeatable sales sequences and keep the next activity visible.", "green"),
      feature("Customer history", "Contacts · conversations", "Keep customer management grounded in calls, notes and earlier work.", "indigo"),
      feature("Quotes & sales orders", "Commercials", "Keep quotations, agreed values and sales orders connected.", "coral"),
      feature("Reports & forecasting", "Sales overview", "Review campaign performance, pipeline value and expected sales.", "teal"),
      feature("Mobile ready", "Anywhere access", "Update a lead right after a meeting or call.", "green"),
    ],
    showcaseOne: { title: "Never lose a lead again.", body: "See every open lead, its owner and the next promised action. Nothing depends on someone remembering." },
    showcaseTwo: { number: "01", title: "Start each day with the right calls.", body: "Melorite sorts follow-ups by urgency and keeps the last conversation beside them, so your team can pick up exactly where it left off.", link: "See the follow-up view" },
    signalsTitle: ["Know what needs attention.", "Before the day gets away."],
    signals: ["A quote was opened twice today", "No reply for five working days", "Follow-up due at 4:30 pm"],
  },
  clinic: {
    slug: "clinic",
    eyebrow: "Melo Clinic",
    headline: ["Simplifying Clinic Operations.", "Enhancing Patient Care."],
    subhead: "Appointments, patient records, prescriptions and billing in one simple system.",
    problemThing: "patient record",
    problemTitle: "Patient care needs context, not more paperwork.",
    problemCopy: [
      "A patient calls after hours. The front desk cannot see the last prescription. A follow-up is meant to happen, but nobody owns it.",
      "Small gaps make care feel disjointed. That’s why we built Melo Clinic.",
    ],
    staleWarning: "6 of 8 patient fields are missing or outdated",
    workspace: "clinic workspace",
    features: [
      feature("Appointments", "Front desk", "Book, move and confirm visits in one calendar.", "indigo"),
      feature("Patient history", "Clinical record", "See earlier visits, notes and prescriptions quickly.", "teal"),
      feature("Prescriptions", "Doctor workspace", "Create a clear prescription while the visit is fresh.", "coral"),
      feature("Billing", "Payments", "Raise bills and see what has been paid or is pending.", "green"),
      feature("Reminders", "SMS · WhatsApp", "Help patients remember visits and follow-ups.", "indigo"),
      feature("Doctor schedules", "Availability", "Keep each doctor’s day visible to the whole desk.", "coral"),
      feature("Visit types", "Clinic workflow", "Set the right time and information for each kind of visit.", "teal"),
      feature("Multi-clinic view", "Locations", "Keep separate calendars with one consistent patient record.", "green"),
    ],
    showcaseOne: { title: "A calmer front desk, from the first call.", body: "See the day’s schedule, waiting patients and completed visits without switching between registers." },
    showcaseTwo: { number: "03", title: "Give every doctor the context they need.", body: "Patient history and the reason for the visit are ready before the consultation, while prescriptions are simple to send afterwards.", link: "See the patient record" },
    signalsTitle: ["Keep care moving.", "Even after the patient leaves."],
    signals: ["Follow-up due after the test result", "Prescription has not been sent", "Annual check-up reminder tomorrow"],
  },
  "ai-calling": {
    slug: "ai-calling",
    eyebrow: "Melorite AI Calling",
    headline: ["An extra team member", "on the phone, all day."],
    subhead: "AI-powered calls that answer enquiries, follow up with customers, book appointments and keep your team informed.",
    problemThing: "call log",
    problemTitle: "Every call should end with a clear next step.",
    problemCopy: [
      "A caller reaches voicemail at 9 pm. A new lead waits until morning. A booking is agreed, but the details never reach the team.",
      "The phone keeps ringing after the workday ends. That’s why we built Melorite AI Calling.",
    ],
    staleWarning: "6 of 8 call details are missing or outdated",
    workspace: "calling workspace",
    features: [
      feature("Inbound calls", "Always available", "Answer common questions and capture every enquiry.", "indigo"),
      feature("Outbound calls", "Leads · reminders", "Make agreed calls without adding to the team’s list.", "teal"),
      feature("Natural replies", "Conversation", "Understand the reason for the call and respond clearly.", "coral"),
      feature("Bookings", "Calendar", "Book appointments, visits and meetings during the call.", "green"),
      feature("Call summaries", "Automatic notes", "Give the team a short, useful record after every call.", "indigo"),
      feature("Warm hand-off", "Human support", "Pass the caller and the context when a person is needed.", "coral"),
      feature("CRM updates", "Connected records", "Keep the next action beside the customer record.", "teal"),
      feature("24/7 answering", "After hours", "Stay useful to callers when the office is closed.", "green"),
    ],
    showcaseOne: { title: "A useful answer, even after hours.", body: "The caller gets help, the booking is confirmed and your team receives the full context." },
    showcaseTwo: { number: "06", title: "Start with the outcome, not the recording.", body: "Each completed call becomes a concise summary with the customer’s request and the next action already clear.", link: "See the call summary" },
    signalsTitle: ["Hear what customers need.", "Act before the next call."],
    signals: ["Caller asked about a larger plan", "Customer sounded unsure about price", "Callback requested tomorrow morning"],
  },
  orbit: {
    slug: "orbit",
    eyebrow: "Melorite Orbit",
    headline: ["From Client Brief to Business Growth.", "One Platform."],
    subhead: "Orbit is an all-in-one agency management platform that simplifies client management, creative production, content planning, team collaboration, approvals, reporting and billing.",
    problemThing: "agency workspace",
    problemTitle: "Agency work shouldn’t depend on disconnected tools.",
    problemCopy: [
      "When clients, content, production and approvals sit in separate tools, deadlines and deliverables become harder to see.",
      "Orbit connects client management, campaign strategy, content planning, creative production, team management, approvals, publishing, reporting and billing in one platform.",
    ],
    staleWarning: "",
    workspace: "agency workflow",
    features: [
      feature("Lead & Client Management", "Clients", "Keep leads and client information organised in one place.", "indigo"),
      feature("Strategy & Campaign Planning", "Strategy", "Turn the client brief into a strategy and a campaign plan.", "teal"),
      feature("Content Calendar", "Content planning", "Plan content on a calendar the team can work from.", "coral"),
      feature("Creative Production Management", "Production", "Manage creative work as it moves through production.", "green"),
      feature("Project & Task Management", "Projects · tasks", "Keep projects, tasks, deadlines and deliverables visible.", "indigo"),
      feature("Shoot Management", "Production", "Organise shoots alongside the rest of production.", "teal"),
      feature("Approval & Revision Management", "Client approval", "Manage client approvals and revisions in one place.", "coral"),
      feature("Publishing Management", "Publishing", "Move approved content on to publishing.", "green"),
      feature("Analytics & Reporting", "Reporting", "Bring analytics and client reporting into the same platform.", "indigo"),
      feature("Employee Management", "Team", "Manage the team behind the work, with clearer accountability.", "teal"),
      feature("Dedicated Client Portal", "Clients", "Give clients a dedicated portal for approvals and communication.", "coral"),
      feature("Digital Asset Management", "Assets", "Keep digital assets organised with the rest of your agency’s work.", "green"),
      feature("Credential Management", "Credentials", "Manage the credentials your agency works with.", "indigo"),
      feature("Billing & Invoicing", "Billing", "Handle client billing and invoices in the same platform.", "teal"),
      feature("Communication & Collaboration", "Teamwork", "Help departments communicate and coordinate their work.", "coral"),
    ],
    showcaseOne: { title: "Centralized agency operations.", body: "Comprehensive agency management software for digital marketing, advertising, branding, creative and production agencies." },
    showcaseTwo: { number: "07", title: "Streamlined client approvals and communication.", body: "Manage client approvals and revisions in one place.", link: "See the approval view" },
    signalsTitle: ["Greater visibility over deadlines", "and deliverables."],
    signals: ["Organized content planning", "Streamlined client approvals", "Simplified billing and reporting"],
  },
};
