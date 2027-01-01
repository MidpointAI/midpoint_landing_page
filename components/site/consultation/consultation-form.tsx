"use client";

import { useEffect, useRef, useState } from "react";
import { currentCampaign } from "@/lib/campaign";
import type { ConsultationRequest } from "@/lib/consultation";
import { sendConsultation } from "@/lib/send-consultation";
import { ArrowRight } from "../icons";
import { SiteLink } from "../site-link";
import { Choices, Estimate, estimateText } from "./fields";
import {
  AGREEMENT,
  AUDIT,
  MAX_HOURS,
  MAX_PEOPLE,
  NO_PROCESS,
  NO_SOFTWARE,
  type Period,
  STEPS,
  type StepId,
  SUBCONTRACTORS,
  SYSTEM_GROUPS,
  TOPICS,
  type Topic,
  TRACKING,
} from "./questions";

const HOURS: [string, string] = ["hour", "hours"];
const PEOPLE: [string, string] = ["person", "people"];

const EMPTY = {
  topics: [] as string[],
  systems: [] as string[],
  otherSystem: "",
  tracking: [] as string[],
  agreement: "",
  period: "week" as Period,
  hours: { week: 0, month: 0 },
  people: 0,
  audit: "",
  subcontractors: "",
  name: "",
  company: "",
  email: "",
  question: "",
  trap: "",
};
type Answers = typeof EMPTY;

/** Adds or removes a choice. An exclusive choice ("No software") clears the rest. */
function toggle(list: string[], value: string, exclusive?: string) {
  if (list.includes(value)) return list.filter((item) => item !== value);
  if (value === exclusive) return [value];
  return [...list.filter((item) => item !== exclusive), value];
}

/** What a step holds, as text. Empty means the visitor skipped it. */
function answerFor(step: StepId, a: Answers): string {
  switch (step) {
    case "topics":
      return TOPICS.filter(({ value }) => a.topics.includes(value))
        .map(({ label }) => label)
        .join("\n");
    case "systems":
      return a.systems
        .map((s) => (s === "Other" && a.otherSystem.trim() ? `Other (${a.otherSystem.trim()})` : s))
        .join(", ");
    case "tracking":
      return a.tracking.join(", ");
    case "hours": {
      const hours = a.hours[a.period];
      return hours ? `${estimateText(hours, MAX_HOURS[a.period], HOURS)} per ${a.period}` : "";
    }
    case "people":
      return a.people ? estimateText(a.people, MAX_PEOPLE, PEOPLE) : "";
    case "agreement":
    case "audit":
    case "subcontractors":
      return a[step];
    case "contact":
      return "";
  }
}

const ANSWER_LABELS: Record<Exclude<StepId, "contact">, string> = {
  topics: "Interested in",
  systems: "Systems",
  tracking: "Tracks insurance with",
  agreement: "Subcontract help",
  hours: "Time spent",
  people: "Team size",
  audit: "Audit",
  subcontractors: "Subcontractors per year",
};

export function ConsultationForm({ review }: { review: boolean }) {
  const start: StepId = review ? "contact" : "topics";
  const [answers, setAnswers] = useState(EMPTY);
  // Only visited steps count. Going back drops a step from the path but keeps
  // what was typed, so a changed topic can't send answers to a hidden question.
  const [path, setPath] = useState<StepId[]>([start]);
  const [status, setStatus] = useState<"editing" | "sending" | "sent">("editing");
  const [error, setError] = useState("");
  const sheet = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  const step = path[path.length - 1];
  const { title, hint } = STEPS.find(({ id }) => id === step)!;
  const route = STEPS.filter(
    ({ when }) => !when || when.some((topic: Topic) => answers.topics.includes(topic)),
  );
  const position = route.findIndex(({ id }) => id === step);
  const detailCount = route.length - 2;
  const first = step === "topics";
  const last = step === "contact";
  const set = (change: Partial<Answers>) => setAnswers((current) => ({ ...current, ...change }));

  // Move focus with the visitor, but never on first load.
  useEffect(() => {
    if (!moved.current) return;
    sheet.current?.querySelector<HTMLElement>("h2, h3")?.focus({ preventScroll: true });
    sheet.current?.closest(".mp-sheet")?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [path, status]);

  function go(next: StepId[]) {
    moved.current = true;
    setError("");
    setPath(next);
  }

  async function submit() {
    const request: ConsultationRequest = {
      name: answers.name.trim(),
      company: answers.company.trim(),
      email: answers.email.trim(),
      question: answers.question.trim(),
      trap: answers.trap,
      review,
      source: currentCampaign(),
      answers: path
        .filter((id) => id !== "contact")
        .map((id) => ({ label: ANSWER_LABELS[id], value: answerFor(id, answers) }))
        .filter(({ value }) => value),
    };
    setStatus("sending");
    setError("");
    try {
      await sendConsultation(request);
      moved.current = true;
      setAnswers(EMPTY);
      setStatus("sent");
    } catch (failure) {
      setError((failure as Error).message);
      setStatus("editing");
    }
  }

  if (status === "sent") {
    return (
      <div ref={sheet} className="mp-confirm">
        <h3 tabIndex={-1}>We received your request.</h3>
        <p>We’ll email you to confirm a time. For the call, have a blank or redacted subcontract handy.</p>
        <button
          type="button"
          className="textlink"
          onClick={() => {
            setStatus("editing");
            go([start]);
          }}
        >
          Back to the form
        </button>
      </div>
    );
  }

  const choose = (key: "agreement" | "audit" | "subcontractors", options: string[]) => (
    <Choices
      type="radio"
      name={key}
      options={options}
      selected={[answers[key]]}
      onToggle={(value) => set({ [key]: value })}
    />
  );

  const section = first ? 0 : last ? 2 : 1;
  const stages = [
    "Priorities",
    section === 1 && detailCount > 1 ? `Details ${position}/${detailCount}` : "Details",
    "Contact",
  ];

  return (
    <div ref={sheet}>
      <form
        id="mp-book-form"
        aria-busy={status === "sending"}
        onSubmit={(event) => {
          event.preventDefault();
          if (status === "sending") return;
          if (last) submit();
          else go([...path, route[position + 1].id]);
        }}
      >
        {review ? null : (
          <div className="mp-progress" aria-label="Consultation progress" role="group">
            {stages.map((label, i) => (
              <span
                key={i}
                aria-current={i === section ? "step" : undefined}
                className={i < section ? "mp-done" : undefined}
              >
                {label}
              </span>
            ))}
          </div>
        )}
        <fieldset key={step} id={`mp-${step}`} className="mp-stage" aria-labelledby="mp-step-title">
          <div>
            <h2 id="mp-step-title" tabIndex={-1}>
              {title}
            </h2>
            <p>
              {review
                ? "We’ll contact you to discuss the insurance section and how to share a redacted copy."
                : hint}
            </p>
          </div>
          {step === "topics" ? (
            <div className="mp-topics">
              <Choices
                type="checkbox"
                name="topics"
                options={TOPICS}
                selected={answers.topics}
                onToggle={(value) => set({ topics: toggle(answers.topics, value) })}
              />
            </div>
          ) : null}
          {step === "systems" ? (
            <>
              {[...SYSTEM_GROUPS, { label: "", options: ["Other", NO_SOFTWARE] }].map(
                ({ label, options }) => (
                  <div key={label} className="mp-options" role="group" aria-label={label || "Something else"}>
                    {label ? <p>{label}</p> : null}
                    <Choices
                      type="checkbox"
                      name="systems"
                      options={options.map((value) => ({
                        value,
                        label: value === NO_SOFTWARE ? "We don’t use software" : value,
                      }))}
                      selected={answers.systems}
                      onToggle={(value) => set({ systems: toggle(answers.systems, value, NO_SOFTWARE) })}
                    />
                  </div>
                ),
              )}
              {answers.systems.includes("Other") ? (
                <label>
                  Which other systems do you use?
                  <input
                    name="otherSystem"
                    maxLength={80}
                    value={answers.otherSystem}
                    onChange={(event) => set({ otherSystem: event.target.value })}
                  />
                </label>
              ) : null}
            </>
          ) : null}
          {step === "tracking" ? (
            <div className="mp-options">
              <Choices
                type="checkbox"
                name="tracking"
                options={TRACKING}
                selected={answers.tracking}
                onToggle={(value) => set({ tracking: toggle(answers.tracking, value, NO_PROCESS) })}
              />
            </div>
          ) : null}
          {step === "agreement" ? <div className="mp-topics">{choose("agreement", AGREEMENT)}</div> : null}
          {step === "audit" ? <div className="mp-topics">{choose("audit", AUDIT)}</div> : null}
          {step === "subcontractors" ? (
            <div className="mp-options">{choose("subcontractors", SUBCONTRACTORS)}</div>
          ) : null}
          {step === "hours" ? (
            <>
              <div className="mp-period" role="group" aria-label="Time period">
                <Choices
                  type="radio"
                  name="period"
                  options={[
                    { value: "week", label: "Per week" },
                    { value: "month", label: "Per month" },
                  ]}
                  selected={[answers.period]}
                  onToggle={(value) => set({ period: value as Period })}
                />
              </div>
              <Estimate
                id="mp-hours-range"
                label={`Total hours per ${answers.period}`}
                value={answers.hours[answers.period]}
                max={MAX_HOURS[answers.period]}
                unit={HOURS}
                per={answers.period}
                onChange={(value) => set({ hours: { ...answers.hours, [answers.period]: value } })}
              />
            </>
          ) : null}
          {step === "people" ? (
            <Estimate
              id="mp-people-range"
              label="Team size"
              value={answers.people}
              max={MAX_PEOPLE}
              unit={PEOPLE}
              onChange={(people) => set({ people })}
            />
          ) : null}
          {last ? (
            <>
              <label>
                Your name
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={120}
                  pattern=".*\S.*"
                  value={answers.name}
                  onChange={(event) => set({ name: event.target.value })}
                />
              </label>
              <label>
                Company
                <input
                  type="text"
                  name="company"
                  autoComplete="organization"
                  required
                  maxLength={150}
                  pattern=".*\S.*"
                  value={answers.company}
                  onChange={(event) => set({ company: event.target.value })}
                />
              </label>
              <label>
                Work email
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={answers.email}
                  onChange={(event) => set({ email: event.target.value })}
                />
              </label>
              <label>
                Anything else you’d like us to know? <span>(optional)</span>
                <textarea
                  name="question"
                  rows={3}
                  maxLength={1000}
                  value={answers.question}
                  onChange={(event) => set({ question: event.target.value })}
                />
              </label>
              <label className="mp-trap" aria-hidden="true">
                Leave blank
                <input
                  name="leave_blank"
                  tabIndex={-1}
                  autoComplete="off"
                  value={answers.trap}
                  onChange={(event) => set({ trap: event.target.value })}
                />
              </label>
              <p className="mp-note">
                Leave out contracts, policy numbers, claim details and personal records. Ask us how to share
                documents separately.{" "}
                <SiteLink className="textlink" href="/privacy">
                  Privacy
                </SiteLink>
              </p>
            </>
          ) : null}
        </fieldset>
        <div className="mp-actions">
          {path.length > 1 ? (
            <button type="button" className="textlink" id="mp-back" onClick={() => go(path.slice(0, -1))}>
              <ArrowRight /> Back
            </button>
          ) : null}
          {!last && step !== "subcontractors" ? (
            <button type="button" className="textlink" id="mp-skip" onClick={() => go([...path, "contact"])}>
              Skip to contact
            </button>
          ) : null}
          {last ? (
            <button type="submit" className="btn black" disabled={status === "sending"}>
              {review ? "Request my review" : "Request a call"}
            </button>
          ) : (
            <button type="submit" id="mp-continue" className="btn black">
              <span>{first || answerFor(step, answers) ? "Continue" : "Skip question"}</span> <ArrowRight />
            </button>
          )}
        </div>
        <p className="mp-status" role="status" aria-live="polite">
          {status === "sending" ? "One moment…" : error}
        </p>
      </form>
    </div>
  );
}
