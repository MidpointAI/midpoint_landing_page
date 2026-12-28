import { google } from "googleapis";
import { type NextRequest, NextResponse } from "next/server";
import {
  type ConsultationRequest,
  consultationMessage,
  consultationSubject,
  parseConsultation,
} from "@/lib/consultation";
import { clientIp, rateLimited } from "@/lib/rate-limit";

/** Slack reads &, < and > as markup, so typed text can't add links or mentions. */
const slackText = (value: string) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/** Each sender returns false when it isn't configured and throws when it fails. */
async function notifySlack(request: ConsultationRequest) {
  const webhook = process.env.SLACK_WEBHOOK_URL;
  if (!webhook) return false;

  const field = (label: string, value: string) => ({
    type: "mrkdwn",
    text: `*${label}:*\n${slackText(value)}`,
  });
  const response = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text: `${consultationSubject(request)} from ${slackText(request.company)}`,
      blocks: [
        { type: "header", text: { type: "plain_text", text: consultationSubject(request) } },
        {
          type: "section",
          fields: [
            field("Name", request.name),
            field("Company", request.company),
            field("Email", request.email),
            field("Came from", request.source || "Website"),
          ],
        },
        {
          type: "section",
          text: { type: "mrkdwn", text: slackText(consultationMessage(request)).slice(0, 2900) },
        },
      ],
    }),
  });
  if (!response.ok) throw new Error(`Slack webhook failed: ${response.status}`);
  return true;
}

async function appendToSheet(request: ConsultationRequest) {
  const { GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY, GOOGLE_SHEET_ID } = process.env;
  if (!GOOGLE_SERVICE_ACCOUNT_EMAIL || !GOOGLE_PRIVATE_KEY || !GOOGLE_SHEET_ID) return false;

  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: GOOGLE_SERVICE_ACCOUNT_EMAIL,
      private_key: GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  // Columns: Timestamp | Name | Email | Company | Subject | Message | Source
  await google.sheets({ version: "v4", auth }).spreadsheets.values.append({
    spreadsheetId: GOOGLE_SHEET_ID,
    range: "Sheet1!A:G",
    valueInputOption: "RAW", // user input is never parsed as a formula
    requestBody: {
      values: [
        [
          new Date().toISOString(),
          request.name,
          request.email,
          request.company,
          consultationSubject(request),
          consultationMessage(request),
          request.source ?? "",
        ],
      ],
    },
  });
  return true;
}

export async function POST(request: NextRequest) {
  if (rateLimited(clientIp(request))) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }

  const consultation = parseConsultation(await request.json().catch(() => null));
  if (!consultation || consultation.trap) {
    return NextResponse.json({ error: "Please check your name, company and email." }, { status: 400 });
  }

  const results = await Promise.allSettled([appendToSheet(consultation), notifySlack(consultation)]);
  for (const result of results) {
    if (result.status === "rejected") console.error("Consultation delivery failed:", result.reason);
  }
  // Report success only when the request landed somewhere the team will see it.
  const delivered = results.some((result) => result.status === "fulfilled" && result.value);
  return delivered
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: "The request could not be recorded." }, { status: 502 });
}
