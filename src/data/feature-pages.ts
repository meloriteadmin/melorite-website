export type FeaturePage = {
  product: "crm";
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  promise: string;
  workflow: string[];
  sections: { title: string; body: string; points: string[] }[];
  faqs: { question: string; answer: string }[];
};

const crm = (slug: string, title: string, description: string, promise: string, workflow: string[], sections: FeaturePage["sections"], faqs: FeaturePage["faqs"]): FeaturePage => ({ product: "crm", slug, eyebrow: "Melorite CRM", title, description, promise, workflow, sections, faqs });

export const featurePages: FeaturePage[] = [
  crm("lead-management", "Lead Management CRM Software", "Capture, qualify, assign and follow up every sales enquiry with Melorite lead management CRM software.", "Give every new enquiry an owner, useful context and a dated next action.", ["Capture", "Qualify", "Assign", "Follow up", "Convert"], [
    { title: "Capture the source and requirement", body: "Create leads manually, prepare existing data for import, and keep the campaign, referral or enquiry source on the record. A useful lead starts with enough context for the first conversation.", points: ["Manual lead creation", "Prepared imports", "Lead source and campaign context"] },
    { title: "Qualify before the pipeline gets noisy", body: "Use agreed fields and scoring rules to separate early enquiries from sales-ready opportunities. Keep qualification understandable so the team knows why a lead is being prioritised.", points: ["Qualification status", "Configurable lead scoring", "Clear conversion criteria"] },
    { title: "Assign ownership and protect the follow-up", body: "Route leads by the team or territory agreed during setup. Activities, reminders and history make the next promised action visible without relying on memory.", points: ["Owner and territory", "Tasks and reminders", "Complete activity history"] },
  ], [{ question: "Can existing leads be imported?", answer: "Yes. Existing lead data can be prepared and mapped for import during setup." }, { question: "Can assignment follow our territories?", answer: "Assignment can be configured around the agreed team and territory structure." }, { question: "What happens when a lead qualifies?", answer: "The lead can be converted into connected contact, account and opportunity records without losing its history." }]),

  crm("pipeline-management", "Sales Pipeline Management Software", "Track opportunities, stages, quotations and sales orders in a pipeline your sales team can understand and use.", "See deal value, stage, owner and next action in one working view.", ["Qualified lead", "Opportunity", "Pipeline", "Quote", "Won or lost", "Sales order"], [
    { title: "Model the stages your team actually uses", body: "Define a practical sales process with clear entry and exit criteria. Each opportunity keeps the contact, account, expected value and activity history close.", points: ["Configurable opportunity stages", "Contact and account context", "Expected value and close date"] },
    { title: "Keep quotations connected to the deal", body: "Products, price books, quotation revisions and commercial notes stay connected to the opportunity so the team can see what changed before a decision.", points: ["Products and price books", "Quotation revisions", "Commercial history"] },
    { title: "Record the outcome and what follows", body: "Won and lost outcomes improve reporting only when the reason is recorded consistently. A won opportunity can continue into an agreed sales order workflow.", points: ["Won and lost reasons", "Sales order handoff", "Pipeline and conversion reporting"] },
  ], [{ question: "Can stages match our process?", answer: "Yes. The stage structure and important fields are agreed during setup." }, { question: "Does the pipeline include quotations?", answer: "Quotations and revisions can remain connected to the relevant opportunity." }, { question: "Can managers forecast from the pipeline?", answer: "Pipeline values, stages and expected dates provide the operational inputs for forecasting and review." }]),

  crm("campaign-management", "CRM Campaign Management Software", "Connect campaign audiences, responses and resulting leads to the sales work that follows.", "Understand which campaigns create useful conversations—not only clicks or names.", ["Segment", "Plan", "Run", "Capture response", "Create lead", "Measure"], [
    { title: "Start with a clear audience", body: "Build segments from relevant customer and lead information. Keep the purpose, audience and owner clear before a campaign begins.", points: ["Customer and lead segments", "Campaign ownership", "Defined objective"] },
    { title: "Connect response to sales follow-up", body: "Campaign responses become useful when the right sales action follows. Keep the source on new leads and assign a dated next step.", points: ["Source attribution", "Response tracking", "Lead creation and assignment"] },
    { title: "Measure the path beyond response", body: "Review lead quality, opportunity progress and outcomes by campaign. The goal is a clearer commercial view, not another isolated marketing dashboard.", points: ["Lead and opportunity linkage", "Campaign performance views", "Customer history"] },
  ], [{ question: "Is this an advertising platform?", answer: "No. Melorite connects campaign records, audiences and responses to CRM and sales follow-up." }, { question: "Can campaigns use customer segments?", answer: "Segments can be prepared from the relevant lead and customer information available in the agreed setup." }, { question: "Can I see which campaign created a lead?", answer: "The campaign and source can stay connected to the lead and later opportunity." }]),

  crm("lead-scoring", "CRM Lead Scoring Software", "Prioritise leads with transparent scoring rules based on the information and activity your sales team trusts.", "Help salespeople focus without turning qualification into a black box.", ["Collect signals", "Apply rules", "Review score", "Assign", "Reassess"], [
    { title: "Choose signals that indicate fit", body: "Score only information your team can explain, such as requirement, territory, budget range or defined engagement. Avoid rules that create false precision.", points: ["Profile and requirement fields", "Source and territory context", "Agreed positive and negative signals"] },
    { title: "Keep the reason visible", body: "A score is useful when the salesperson can understand it. Pair the number with the underlying fields and qualification status.", points: ["Transparent rule inputs", "Qualification notes", "Manual review"] },
    { title: "Use score to guide—not replace—judgment", body: "Scores can support queues and assignment while people still handle exceptions. Revisit rules when lead quality or the sales process changes.", points: ["Priority views", "Assignment support", "Rule review"] },
  ], [{ question: "Is lead scoring automatic?", answer: "Rules can calculate a score from agreed fields and signals. The exact automation depends on the configured workflow." }, { question: "Can salespeople see why a lead scored highly?", answer: "The design keeps the supporting lead information and qualification context available for review." }, { question: "Can rules change later?", answer: "Yes. Rules should be reviewed as the business learns which signals are useful." }]),

  crm("sales-forecasting", "CRM Sales Forecasting Software", "Build a clearer sales forecast from opportunity stages, values, expected dates and team targets.", "Turn the live pipeline into a reviewable forecast with visible assumptions.", ["Set targets", "Review pipeline", "Check timing", "Forecast", "Compare outcome"], [
    { title: "Start with reliable opportunity data", body: "Forecasts depend on stage, amount, expected close date and ownership being kept current. Make data quality part of the sales review.", points: ["Opportunity value", "Expected close date", "Stage and owner"] },
    { title: "Review by team and period", body: "Compare the active pipeline with sales targets for the relevant month, quarter, team or territory. Keep late and stalled opportunities visible.", points: ["Sales targets", "Team and territory views", "Pipeline ageing"] },
    { title: "Learn from forecast versus outcome", body: "A forecast improves when the team reviews what actually closed, moved or was lost. Use the difference to improve dates and stage discipline.", points: ["Forecast snapshots", "Won and lost outcomes", "Manager dashboards"] },
  ], [{ question: "Does forecasting guarantee revenue?", answer: "No. It organises current pipeline information and assumptions so managers can review expected sales more clearly." }, { question: "Can targets be tracked by salesperson?", answer: "Targets and reporting can be structured around the agreed user and team setup." }, { question: "What data does forecasting need?", answer: "At minimum, opportunities need a realistic stage, value, expected date and owner." }]),

  crm("customer-360", "Customer 360 CRM Software", "Give sales and service teams one connected view of contacts, accounts, conversations, opportunities and orders.", "Let the next person understand the customer without reconstructing the history.", ["Contact", "Account", "Conversation", "Opportunity", "Quote", "Order"], [
    { title: "Connect people to the right account", body: "Keep contact details, roles and the organisation relationship clear. Multiple people can remain connected to the same account without duplicating the commercial history.", points: ["Contacts and accounts", "Roles and ownership", "Duplicate review"] },
    { title: "Keep activity beside the relationship", body: "Calls, meetings, notes, tasks and campaign responses form a usable timeline. The goal is context for action, not an archive nobody reads.", points: ["Activity timeline", "Tasks and reminders", "Campaign context"] },
    { title: "Follow the commercial journey", body: "See open opportunities, quotations, outcomes and sales orders from the same customer context. Access remains appropriate to the agreed role setup.", points: ["Opportunities and pipeline", "Quotes and sales orders", "Role-aware access"] },
  ], [{ question: "What does Customer 360 mean?", answer: "It means a connected view of the customer records and sales activity included in your Melorite setup; it does not imply access to unrelated external data." }, { question: "Can one account have multiple contacts?", answer: "Yes. Contacts can be connected to an account with their relevant roles and history." }, { question: "Can access be limited?", answer: "Access can be configured around roles and responsibilities agreed during setup." }]),
];

export function featurePage(product: string, slug: string) {
  return featurePages.find((page) => page.product === product && page.slug === slug);
}
