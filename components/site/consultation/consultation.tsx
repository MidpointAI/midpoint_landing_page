"use client";

import { PHONE } from "@/lib/site";
import { useHash } from "../use-hash";
import { ConsultationForm } from "./consultation-form";

/** /book, and /book#request-review for the complimentary requirements review. */
export function Consultation() {
  const review = useHash() === "request-review";
  return (
    <section className="mp-intake mp-book" id="request-review">
      <div className="pad wrap mp-columns">
        <div className="mp-intro">
          <p className="kicker">
            {review ? "Complimentary Insurance Requirements Review" : "Book a Consultation"}
          </p>
          <h1 className="subhead project-title">
            {review
              ? "Let’s look at your insurance requirements."
              : "Let’s look at one of your upcoming projects."}
          </h1>
          {review ? (
            <p>
              In a complimentary walkthrough, we’ll look at the insurance requirements in one sample
              subcontract and identify questions for your broker or attorney. Your attorney can advise on
              drafting and enforceability.
            </p>
          ) : (
            <p>
              Tell us where your team could use a hand. We’ll walk through how you manage subcontractor
              insurance today and what Midpoint can take off your plate.
            </p>
          )}
          <p>Your insurance agent is welcome to join us.</p>
          <a className="textlink mp-phone" href={PHONE.href}>
            Call {PHONE.label}
          </a>
        </div>
        <div className="mp-sheet">
          {/* The review skips the questions, so switching starts a fresh form. */}
          <ConsultationForm key={String(review)} review={review} />
          <noscript>
            <p>Call {PHONE.label} to arrange a time.</p>
          </noscript>
        </div>
      </div>
    </section>
  );
}
