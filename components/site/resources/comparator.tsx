"use client";

import { useState } from "react";
import { ArrowRight } from "../icons";
import { SiteLink } from "../site-link";
import { agreementChecks } from "./agreement-checks";

const EXAMPLES = [
  {
    title: "General liability aggregate",
    sample: (
      <>
        $2 million <strong>per location</strong>
      </>
    ),
    template: (
      <>
        $2 million <strong>per project</strong>
      </>
    ),
    question: "Two jobs can share an address. Would each job have its own $2 million limit?",
  },
  {
    title: "Workers’ compensation",
    sample: (
      <>
        The <strong>owner</strong> must carry coverage.
      </>
    ),
    template: (
      <>
        The <strong>subcontractor</strong> must carry coverage.
      </>
    ),
    question: "Where does the agreement spell out the subcontractor’s own insurance obligation?",
  },
  {
    title: "Cancellation notice",
    sample: (
      <>
        The <strong>subcontractor</strong> must give the GC 30 days’ notice.
      </>
    ),
    template: (
      <>
        The <strong>policy</strong> must provide for 30 days’ notice to the GC.
      </>
    ),
    question:
      "Who is entitled to notice under the policy? Are there exceptions for nonpayment or other reasons?",
  },
];

export function Comparator() {
  const [active, setActive] = useState(0);
  const { title, sample, template, question } = EXAMPLES[active];
  const move = (step: number) => setActive((active + step + EXAMPLES.length) % EXAMPLES.length);

  return (
    <section className="mp-compare wrap pad" id="comparator" aria-labelledby="compare-title">
      <div className="duo compare-intro">
        <div className="copy-column">
          <div className="kicker">Subcontract agreement comparator</div>
          <h2 id="compare-title">
            Benchmark your <em>subcontract.</em>
          </h2>
          <p>
            Explore three sample clauses from Midpoint’s 72 insurance checks. Compare each with the March 2019
            template and see what to ask your broker or attorney.
          </p>
          <SiteLink className="textlink" href="/book#request-review">
            Complimentary Insurance Requirements Review <ArrowRight />
          </SiteLink>
          <p className="compare-note">
            These examples compare wording only. Your broker can review the actual policies. Ask your attorney
            how the agreement applies to your project.
          </p>
        </div>
        <figure className="compare-finding">
          <figcaption>
            <span className="cap">
              Example {String(active + 1).padStart(2, "0")} / {String(EXAMPLES.length).padStart(2, "0")}
            </span>
            <span className="compare-arrows">
              <button className="round" type="button" aria-label="Previous clause" onClick={() => move(-1)}>
                <ArrowRight />
              </button>
              <button className="round" type="button" aria-label="Next clause" onClick={() => move(1)}>
                <ArrowRight />
              </button>
            </span>
          </figcaption>
          <div aria-live="polite" aria-atomic="true">
            <h3>{title}</h3>
            <dl>
              <div>
                <dt>Sample subcontract</dt>
                <dd>{sample}</dd>
              </div>
              <div>
                <dt>March 2019 template</dt>
                <dd>{template}</dd>
              </div>
            </dl>
            <p>{question}</p>
          </div>
        </figure>
      </div>
      <details className="compare-guide">
        <summary>Explore all 72 checks</summary>
        <p>
          Choose a topic to review questions drawn from one sample agreement. Your requirements may differ by
          trade, project and state. These questions cannot establish legal enforceability or confirm coverage.
        </p>
        {agreementChecks.map(({ name, checks }) => (
          <details key={name} className="compare-category">
            <summary>
              {name} <span>{checks.length} checks</span>
            </summary>
            <ol>
              {checks.map(({ id, question: check }) => (
                <li key={id}>
                  <span>{id}</span>
                  {check}
                </li>
              ))}
            </ol>
          </details>
        ))}
      </details>
    </section>
  );
}
