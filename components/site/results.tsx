// Rounded percentage changes only. Each bar starts at its own baseline.
const MEASURES = [
  {
    id: "rate",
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
  {
    id: "premium",
    label: "Reduction in premium",
    title: "General liability premium reductions for subcontracted work",
    note: "These premiums cover one category of subcontracted work before and after Midpoint. The cost of the work also changed. These figures exclude the rest of each policy.",
    results: [
      { company: "A", change: 40.1, baseline: "prior premium" },
      { company: "B", change: 48.8, baseline: "prior premium" },
    ],
  },
];

export function Results() {
  return (
    <section className="on-dark results" id="results" aria-labelledby="results-title">
      <div className="wrap pad">
        <h2 id="results-title">Results by Midpoint</h2>
        {MEASURES.map(({ id, label, title, note, results }) => (
          <div key={id} className="measure" data-label={label}>
            <table aria-label={title}>
              <thead>
                <tr>
                  <th scope="col">General liability</th>
                  <th scope="col">{label}</th>
                  <th scope="col">After, compared with before</th>
                </tr>
              </thead>
              <tbody>
                {results.map(({ company, change, baseline }) => (
                  <tr key={company}>
                    <th scope="row">Company {company}</th>
                    <td className="figure">{change.toFixed(1)}%</td>
                    <td>
                      <div className="track" aria-hidden="true">
                        <i style={{ width: `${(100 - change).toFixed(1)}%` }} />
                      </div>
                      lower than the {baseline}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="note">{note}</p>
          </div>
        ))}
        <p className="note">
          These are selected examples. They do not establish typical savings or isolate Midpoint’s effect.
          Savings aren’t guaranteed.
        </p>
      </div>
    </section>
  );
}
