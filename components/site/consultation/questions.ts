export type Topic = "process" | "agreement" | "certificates" | "endorsements" | "audit";

export type StepId =
  | "topics"
  | "systems"
  | "tracking"
  | "agreement"
  | "hours"
  | "people"
  | "audit"
  | "subcontractors"
  | "contact";

export const TOPICS: { value: Topic; label: string }[] = [
  { value: "process", label: "We’re unsure whether our current process transfers risk as intended." },
  { value: "agreement", label: "We need help with the insurance section of our subcontract agreement." },
  { value: "certificates", label: "We spend too much time chasing certificates of insurance." },
  { value: "endorsements", label: "We spend too much time chasing forms and endorsements." },
  { value: "audit", label: "We have an audit coming up or have had trouble with past audits." },
];

/** In order. `when` limits a question to visitors who picked one of those topics. */
export const STEPS: { id: StepId; title: string; hint: string; when?: Topic[] }[] = [
  {
    id: "topics",
    title: "What interested you about the Midpoint service?",
    hint: "Choose all that apply. We’ll tailor the next questions to your answers.",
  },
  {
    id: "systems",
    title: "Which systems does your team use?",
    hint: "Select all that apply.",
    when: ["process"],
  },
  {
    id: "tracking",
    title: "How do you track subcontractor insurance today?",
    hint: "Select all that apply.",
    when: ["process"],
  },
  {
    id: "agreement",
    title: "Where would you like help with your subcontract?",
    hint: "Choose the most useful starting point for the call.",
    when: ["agreement"],
  },
  {
    id: "hours",
    title: "How much time does your team spend on insurance paperwork and follow-up?",
    hint: "Estimate the total hours across everyone involved.",
    when: ["certificates", "endorsements"],
  },
  {
    id: "people",
    title: "How many people handle this work?",
    hint: "Count everyone who spends part of their time on subcontractor insurance.",
    when: ["certificates", "endorsements"],
  },
  {
    id: "audit",
    title: "Where are you in the audit process?",
    hint: "Choose the situation that best fits your team.",
    when: ["audit"],
  },
  {
    id: "subcontractors",
    title: "How many subcontractors do you work with in a typical year?",
    hint: "An estimate is fine.",
  },
  {
    id: "contact",
    title: "Where can we reach you?",
    hint: "We’ll email you to find a time for your consultation.",
  },
];

export const NO_SOFTWARE = "No software";
export const SYSTEM_GROUPS = [
  {
    label: "Construction management",
    options: ["Buildertrend", "Procore", "JobTread", "CoConstruct", "Autodesk Build"],
  },
  {
    label: "Accounting and payroll",
    options: ["Sage", "QuickBooks", "ADP", "Paychex", "Gusto", "FOUNDATION"],
  },
];

export const NO_PROCESS = "No set process";
export const TRACKING = [
  "Spreadsheets",
  "Email or shared folders",
  "Construction software",
  "Accounting or payroll software",
  "Insurance tracking software",
  "Broker or outside service",
  "Paper files",
  NO_PROCESS,
];

export const AGREEMENT = [
  "Understanding our current insurance requirements",
  "Comparing those requirements with the documents we collect",
  "Preparing questions for our broker or attorney",
  "Getting started with a new agreement",
];

export const AUDIT = [
  "We’re in the middle of an audit",
  "Our audit is within 30 days",
  "Our audit is 1–3 months away",
  "Our audit is more than 3 months away",
  "We want to avoid issues from a past audit",
];

export const SUBCONTRACTORS = [
  "Fewer than 25",
  "25–49",
  "50–99",
  "100–249",
  "250–499",
  "500–999",
  "1,000 or more",
];

export const MAX_HOURS = { week: 80, month: 320 };
export const MAX_PEOPLE = 20;
export type Period = keyof typeof MAX_HOURS;
