import emailjs from "@emailjs/browser";
import { type ConsultationRequest, consultationMessage, consultationSubject } from "./consultation";
import { PHONE } from "./site";

export const FAILED = `We couldn’t confirm your request. Please call ${PHONE.label}.`;

async function record(request: ConsultationRequest) {
  const response = await fetch("/api/book", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });
  return response.ok;
}

async function email(request: ConsultationRequest) {
  const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
  if (!service || !template || !publicKey) return false;
  await emailjs.send(
    service,
    template,
    {
      name: request.name,
      email: request.email,
      company: request.company,
      subject: consultationSubject(request),
      message: consultationMessage(request),
      source: request.source ?? "",
    },
    publicKey,
  );
  return true;
}

/**
 * Sends a request to the sheet and Slack (through /api/book) and by email.
 * Throws when none of them took it, so a lead is never lost quietly.
 */
export async function sendConsultation(request: ConsultationRequest) {
  if (request.fax?.trim()) return;
  const results = await Promise.allSettled([record(request), email(request)]);
  if (!results.some((result) => result.status === "fulfilled" && result.value)) throw new Error(FAILED);
}
