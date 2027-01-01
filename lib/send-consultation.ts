import emailjs from "@emailjs/browser";
import { type ConsultationRequest, consultationMessage, consultationSubject } from "./consultation";
import { PHONE } from "./site";

export const FAILED = `We couldn’t confirm your request. Please call ${PHONE.label}.`;

/** The server turned the request down, so it must not go out by email either. */
class Refused extends Error {}

async function record(request: ConsultationRequest) {
  const response = await fetch("/api/book", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });
  if (response.status === 400 || response.status === 429) {
    const { error } = await response.json().catch(() => ({ error: "" }));
    throw new Refused(error || FAILED);
  }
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
 * Sends a request to the sheet and Slack (through /api/book), then by email.
 * Throws when none of them took it, so a lead is never lost quietly.
 */
export async function sendConsultation(request: ConsultationRequest) {
  // Only bots fill the hidden field. If a person's browser ever does, they get
  // the phone number instead of a success message for a request nobody received.
  if (request.trap) throw new Error(FAILED);

  const recorded = await record(request).catch((failure) => {
    if (failure instanceof Refused) throw failure;
    return false;
  });
  const emailed = await email(request).catch(() => false);
  if (!recorded && !emailed) throw new Error(FAILED);
}
