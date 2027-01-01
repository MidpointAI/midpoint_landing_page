"use client";

import { useState } from "react";

// Rounded percentage changes only. Each bar starts at its own baseline.
const MEASURES = {
  rate: {
    label: "Reduction in rate",
    title: "General liability rate reductions",
    note: "Three contractors’ general liability rates after adopting Midpoint, compared with prior rates or quotes.",
    results: [
      { company: "A", change: 41.2, baseline: "prior rate" },
      { company: "B", change: 64.3, baseline: "prior rate" },
      // Compares an earlier quote to the reported effective rate.
      { company: "C", change: 21.0, baseline: "quoted rate" },
    ],
  },
  premium: {
    label: "Reduction in premium",
    title: "General liability premium reductions for subcontracted work",
    note: "These premiums cover one category of subcontracted work before and after Midpoint. The cost of the work also changed. These figures exclude the rest of each policy.",
    results: [
      { company: "A", change: 40.1, baseline: "prior premium" },
      { company: "B", change: 48.8, baseline: "prior premium" },
    ],
  },
} as const;

type Measure = keyof typeof MEASURES;

export function Results() {
  const [measure, setMeasure] = useState<Measure>("rate");
  return (
    <section className="on-dark home-results" id="results" aria-labelledby="results-title">
      <div className="wrap pad">
        <div className="kicker">General liability</div>
        <div className="section-head">
          <h2 id="results-title">
            Results by <em>Midpoint</em>
          </h2>
          <div className="measures" role="group" aria-label="What to compare">
            {(Object.keys(MEASURES) as Measure[]).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={key === measure}
                aria-controls={`${key}-charts`}
                onClick={() => setMeasure(key)}
              >
                {MEASURES[key].label}
              </button>
            ))}
          </div>
        </div>
        <div aria-live="polite" aria-atomic="true">
          {(Object.keys(MEASURES) as Measure[]).map((key) => (
            <div key={key} id={`${key}-charts`} hidden={key !== measure}>
              <dl className="rate-highlights" aria-label={MEASURES[key].title}>
                {MEASURES[key].results.map(({ company, change, baseline }) => (
                  <div key={company} className="rate-graph">
                    <dt className="cap">Company {company}</dt>
                    <dd>
                      <strong>{change.toFixed(1)}%</strong> lower than the {baseline}
                      <div className="rate-line" aria-hidden="true">
                        <span>Before</span>
                        <div className="rate-track">
                          <i />
                        </div>
                      </div>
                      <div className="rate-line" aria-hidden="true">
                        <span>After</span>
                        <div className="rate-track">
                          <i style={{ width: `${(100 - change).toFixed(1)}%` }} />
                        </div>
                      </div>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="results-note">{MEASURES[key].note}</p>
            </div>
          ))}
        </div>
        <p className="results-note">
          These are selected examples. They do not establish typical savings or isolate Midpoint’s effect.
          Savings aren’t guaranteed.
        </p>
      </div>
    </section>
  );
}
