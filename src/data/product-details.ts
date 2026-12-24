export type ProductDetail = {
  workflow: string[];
  workflowTitle: string;
  audiences: string[];
  chapters: { eyebrow: string; title: string; body: string; points: string[] }[];
  perspectives?: { label: string; title: string; items: string[] }[];
  /** Heading for the perspectives section, when it differs from the calling default. */
  perspectivesIntro?: { eyebrow: string; title: string };
  related: { label: string; title: string; body: string; href: string };
  faqs: { question: string; answer: string }[];
};

export const productDetails: Record<string, ProductDetail> = {
  crm: {
    workflowTitle: "From first enquiry to customer.",
    workflow: ["Enquiry", "Lead", "Follow-up", "Opportunity", "Quote", "Won", "Customer"],
    audiences: ["Sales teams", "Consultants", "Service businesses", "Growing companies"],
    chapters: [
      { eyebrow: "Lead capture", title: "Every new enquiry starts in the right place.", body: "Bring website, campaign, referral and WhatsApp enquiries into one working queue. Agree on lead scoring and assignment so the source, priority and first action are clear.", points: ["Source-aware lead records", "Assignment by team or territory", "Duplicate and incomplete-record review"] },
      { eyebrow: "Contacts & pipeline", title: "One customer history. One clear next step.", body: "Keep people, companies, opportunities, notes and quotations connected. Move deals through stages the team understands without losing the conversation behind them.", points: ["Contact and company records", "Custom sales stages", "Quotes and opportunity values"] },
      { eyebrow: "Activities & reporting", title: "Know what needs attention today.", body: "Calls, meetings and sales sequences give follow-ups a clear rhythm. Reports connect campaign management, lead tracking and forecasting so managers can review progress without another spreadsheet.", points: ["Due and overdue activities", "Sales and source reporting", "Repeatable follow-up automation"] },
    ],
    related: { label: "Connect every call", title: "Let AI Calling answer, qualify and update the CRM.", body: "Turn phone conversations into bookings, lead updates and clear next actions for the sales team.", href: "/products/ai-calling" },
    faqs: [
      { question: "How does Melorite CRM support a business in India?", answer: "Melorite combines CRM software for businesses with lead management, campaign tracking and sales automation. During a demo, we review your sales process, channels and setup requirements before agreeing the scope." },
      { question: "Can I import existing leads?", answer: "Yes. Existing lead and customer data can be prepared for import during setup." },
      { question: "Can multiple salespeople use it?", answer: "Yes. Leads can have clear owners so each salesperson and manager sees the work relevant to them." },
      { question: "Can leads be assigned automatically?", answer: "Assignment rules can be configured around the agreed sales workflow." },
      { question: "Can I track follow-ups and quotations?", answer: "Yes. Follow-ups, activity history and quotation stages stay connected to the customer and opportunity." },
      { question: "Can the pipeline match our sales process?", answer: "Stages and important fields can be configured around the process agreed during setup." },
      { question: "Does it connect with AI Calling?", answer: "AI Calling can be configured to create or update relevant CRM records, outcomes and next actions." },
    ],
  },
  clinic: {
    workflowTitle: "A clearer patient journey.",
    workflow: ["Appointment", "Check-in", "Consultation", "Prescription", "Billing", "Follow-up"],
    audiences: ["General clinics", "Dental clinics", "Skin clinics", "Physiotherapy", "Specialty practices"],
    chapters: [
      { eyebrow: "Schedules & appointments", title: "Give the front desk one calm view of the day.", body: "See each doctor’s availability, book the right visit type and keep waiting or rescheduled patients visible without relying on a paper register.", points: ["Doctor and location schedules", "Appointment status", "Visit reminders"] },
      { eyebrow: "Patient timeline", title: "The right context before the consultation begins.", body: "Earlier visits, notes, treatments and prescriptions stay together in a readable patient timeline, ready for the clinical team when needed.", points: ["Visit and treatment history", "Clinical notes", "Prescription records"] },
      { eyebrow: "Billing & follow-up", title: "Care continues after the patient leaves.", body: "Keep billing connected to the visit and make the next review, test result or treatment follow-up visible to the responsible person.", points: ["Visit-linked billing", "Pending follow-up queue", "Operational clinic overview"] },
    ],
    related: { label: "A better phone experience", title: "Answer calls and book appointments while the desk is busy.", body: "Use Melorite AI Calling for common questions, confirmations, reminders and approved booking flows.", href: "/products/ai-calling" },
    faqs: [
      { question: "Can the front desk manage appointments?", answer: "Yes. The appointment view is designed for booking, rescheduling and tracking visit status." },
      { question: "Can doctors see patient history?", answer: "Yes. Earlier visits, clinical notes and prescriptions can be reviewed from the patient record." },
      { question: "Does it support prescriptions and billing?", answer: "Prescription and billing workflows can be kept alongside the consultation record." },
      { question: "Can it work for my type of clinic?", answer: "Melo Clinic is intended for general and specialty practices. We confirm the exact workflow during the demo." },
      { question: "Can we manage more than one doctor or location?", answer: "Schedules and access can be planned for multiple doctors or locations during setup." },
      { question: "Can patients receive reminders?", answer: "Reminder workflows can be configured around appointments and relevant follow-ups." },
    ],
  },
  "ai-calling": {
    workflowTitle: "A conversation that ends in action.",
    workflow: ["Customer", "Call", "Melorite AI", "Conversation", "Action", "Team Follow-up"],
    audiences: ["Clinics", "Real estate teams", "Sales teams", "Commerce businesses", "Agencies"],
    perspectives: [
      { label: "Inbound calling", title: "Be useful when the phone rings.", items: ["Answer common questions", "Capture enquiries", "Book approved slots", "Transfer with context", "Record outcomes"] },
      { label: "Outbound calling", title: "Keep important conversations moving.", items: ["Lead follow-ups", "Appointment reminders", "Site visit confirmations", "COD checks", "Campaign calling"] },
    ],
    chapters: [
      { eyebrow: "Conversations", title: "A phone interface—not a generic chatbot.", body: "Configure the reason for the call, the information the assistant can use and the actions it can take. Each conversation follows the boundaries agreed for your workflow.", points: ["Inbound and outbound flows", "Campaign contacts", "Natural call handling"] },
      { eyebrow: "Bookings & hand-off", title: "Complete the simple task. Bring in a person when needed.", body: "Book an approved appointment or visit during the call, send a WhatsApp follow-up, or transfer the caller with the context already captured.", points: ["Calendar actions", "Warm human transfer", "CRM or workflow updates"] },
      { eyebrow: "Recordings & analytics", title: "Understand the outcome without replaying every call.", body: "Review summaries, transcripts, recordings where applicable, outcomes and next actions. Use the operational view to understand volume and where calls need human attention.", points: ["Call outcome and summary", "Transcripts and recordings", "Campaign and call analytics"] },
    ],
    related: { label: "Keep the context", title: "Connect conversations to Melorite CRM.", body: "Give sales teams a usable customer record and next action after the call ends.", href: "/products/crm" },
    faqs: [
      { question: "Can it answer incoming calls?", answer: "Yes. It can receive calls, understand the reason for the call and handle agreed enquiry or booking flows." },
      { question: "Can it make outbound calls?", answer: "Yes. Outbound flows can support lead follow-ups, reminders, confirmations and defined campaigns." },
      { question: "Can it transfer to a person?", answer: "A call can be handed to a team member when the configured flow calls for human help." },
      { question: "Can it book appointments or site visits?", answer: "Booking actions can be connected to the relevant workflow where configured." },
      { question: "Can I see what happened after a call?", answer: "Call history can include an outcome, summary and next action, with transcripts or recordings where applicable." },
      { question: "Can the call flow follow our process?", answer: "Discovery defines the questions, information, boundaries, hand-off rules and actions appropriate to your use case." },
      { question: "Does it replace my team?", answer: "It handles agreed repeatable conversations and gives people better context when judgment or personal help is needed." },
    ],
  },
  orbit: {
    workflowTitle: "The complete agency workflow.",
    workflow: ["Client Brief", "Strategy", "Content Planning", "Production", "Client Approval", "Publishing", "Reporting"],
    audiences: ["Digital marketing agencies", "Social media agencies", "Advertising agencies", "Branding agencies", "Creative studios", "Video production companies", "Performance marketing agencies", "Website development agencies"],
    perspectivesIntro: { eyebrow: "Benefits & audience", title: "Made for the way agencies work." },
    perspectives: [
      { label: "Key benefits", title: "One place for your agency’s operations.", items: ["Centralized agency operations", "Improved team productivity and accountability", "Structured monthly client workflows", "Faster coordination between departments", "Organized content planning and production", "Streamlined client approvals and communication", "Greater visibility over deadlines and deliverables", "Simplified billing and reporting", "Reduced dependency on multiple disconnected tools"] },
      { label: "Who Orbit is for", title: "Agencies, studios and production teams.", items: ["Digital marketing agencies", "Social media agencies", "Advertising agencies", "Branding agencies", "Creative studios", "Video production companies", "Performance marketing agencies", "Website development agencies"] },
    ],
    chapters: [
      { eyebrow: "Strategy & content planning", title: "Turn the client brief into a clear plan.", body: "Move from the client brief to strategy and content planning on one platform, with a structured monthly workflow for each client.", points: ["Lead & Client Management", "Strategy & Campaign Planning", "Content Calendar"] },
      { eyebrow: "Production & approval", title: "Keep creative work moving to approval.", body: "Coordinate creative production, shoots and tasks across departments, then bring the work to the client for approval or revision.", points: ["Creative Production Management", "Shoot Management", "Project & Task Management", "Approval & Revision Management"] },
      { eyebrow: "Publishing, reporting & billing", title: "Follow the work through to reporting and billing.", body: "Publishing, reporting and billing stay connected to the client work that came before them.", points: ["Publishing Management", "Analytics & Reporting", "Billing & Invoicing", "Dedicated Client Portal"] },
    ],
    related: { label: "Manage every lead", title: "Explore Melorite CRM.", body: "Connect leads, campaigns, customers and sales follow-ups in one focused workspace.", href: "/products/crm" },
    faqs: [
      { question: "What is Orbit?", answer: "Orbit is comprehensive agency management software for digital marketing, advertising, branding, creative and production agencies. It connects client management, campaign strategy, content planning, creative production, team management, approvals, publishing, reporting and billing in one platform." },
      { question: "Who is Orbit for?", answer: "Digital marketing agencies, social media agencies, advertising agencies, branding agencies, creative studios, video production companies, performance marketing agencies and website development agencies." },
      { question: "What does the Orbit workflow cover?", answer: "It runs from the client brief through strategy, content planning, production, client approval and publishing to reporting." },
      { question: "Is there a portal for clients?", answer: "Yes. Orbit includes a dedicated client portal, alongside approval and revision management." },
      { question: "Can we manage shoots and creative production?", answer: "Yes. Shoot management, creative production management, and project and task management are all core features." },
      { question: "Does Orbit include billing and reporting?", answer: "Yes. Billing and invoicing, and analytics and reporting, are part of the same platform." },
    ],
  },
};
