/** Shape of a consultation request, shared by the form and /api/book. */
export interface ConsultationRequest {
  name: string;
  company: string;
  email: string;
  question?: string;
  /** Label and answer pairs, only for the questions the visitor saw. */
  answers: { label: string; value: string }[];
  /** True for the complimentary insurance requirements review. */
  review: boolean;
  /** Partner that sent the visitor, such as "olive-and-vine". */
  source?: string;
  /** Honeypot. People never see this field. */
  trap?: string;
}

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

/** Checks and trims a request body. Returns null when a required field is missing. */
export function parseConsultation(body: unknown): ConsultationRequest | null {
  if (!body || typeof body !== "object") return null;
  const raw = body as Record<string, unknown>;
  const request = {
    name: text(raw.name, 120),
    company: text(raw.company, 150),
    email: text(raw.email, 254),
    question: text(raw.question, 1000),
    answers: (Array.isArray(raw.answers) ? raw.answers : [])
      .slice(0, 12)
      .map((a) => ({ label: text(a?.label, 80), value: text(a?.value, 600) }))
      .filter(({ label, value }) => label && value),
    review: raw.review === true,
    source: text(raw.source, 60),
    trap: text(raw.trap, 60),
  };
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(request.email);
  return request.name && request.company && validEmail ? request : null;
}

export function consultationSubject({ review }: Pick<ConsultationRequest, "review">) {
  return review ? "Insurance requirements review" : "Consultation request";
}

/** Plain-text summary used in the sheet, Slack and email. */
export function consultationMessage({ answers, question }: ConsultationRequest) {
  const lines = answers.map(({ label, value }) => `${label}: ${value}`);
  if (question) lines.push(`Note: ${question}`);
  return lines.join("\n") || "No questions answered.";
}
