"use client";

import { useState } from "react";
import { ArrowRight } from "../icons";
import { SiteLink } from "../site-link";

const ITEMS = [
  {
    title: "List everyone who will be on site.",
    detail:
      "Match next week’s schedule to the companies in your files. Include any crews the subcontractor hired.",
  },
  {
    title: "Check your own policy deadlines.",
    detail:
      "Ask your broker what you must collect, when you need it and what your policies leave out. Include any extra layers of insurance.",
  },
  {
    title: "Check the signed pages.",
    detail:
      "Match names, job and scope. Check signatures and dates. Note when you received the documents. Read the insurance exhibit and any requirements the owner passed down.",
  },
  {
    title: "Read the pages behind the certificate.",
    detail:
      "Compare the policy number, coverage types, limits and dates with the job requirements. Check who qualifies as an additional insured during and after the work, and for how long.",
  },
  {
    title: "Give someone responsibility for open items.",
    detail:
      "Record what’s missing, who will get it and when it’s due. Resolve it with the broker or attorney as needed. Record who at your company approved the start.",
  },
  {
    title: "Plan for the rest of the job.",
    detail:
      "Calendar renewals. If a policy renews mid-job, keep records for both periods. Keep inspection notes and photos after the job ends.",
  },
];

export function JobChecklist() {
  const [checked, setChecked] = useState<number[]>([]);
  const toggle = (i: number) =>
    setChecked(checked.includes(i) ? checked.filter((n) => n !== i) : [...checked, i]);

  return (
    <section id="job-checklist" className="res-guide wrap guide-chapter" aria-labelledby="res-check-heading">
      <div className="res-check">
        <div>
          <div className="kicker">Job file review</div>
          <h2 id="res-check-heading">Before the crew arrives</h2>
          <p>
            Pick a trade due to start next week. Check each item you can document. Give the rest to the person
            who approves work on that project.
          </p>
          <div className="res-meter">
            <b aria-live="polite">
              {checked.length} of {ITEMS.length} checked
            </b>
            <button type="button" onClick={() => setChecked([])}>
              Reset
            </button>
          </div>
          <progress value={checked.length} max={ITEMS.length} aria-label="Job checklist" />
          <p className="res-note">
            This list clears when you reload. A checked box doesn’t confirm coverage or authorize work.
          </p>
          <SiteLink href="/one-pager" className="textlink">
            Open the printable document guide <ArrowRight />
          </SiteLink>
        </div>
        <div className="mg-ck">
          {ITEMS.map(({ title, detail }, i) => (
            <label key={title}>
              <input type="checkbox" checked={checked.includes(i)} onChange={() => toggle(i)} />
              <span>
                <b>{title}</b>
                <span>{detail}</span>
              </span>
            </label>
          ))}
        </div>
      </div>
    </section>
  );
}
