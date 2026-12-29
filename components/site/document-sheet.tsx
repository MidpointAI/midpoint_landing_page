/** One page from a subcontractor's insurance file. The site's signature element. */
export function DocumentSheet({
  title,
  details,
  children,
}: {
  title: string;
  details?: [label: string, value: string][];
  children: React.ReactNode;
}) {
  return (
    <div className="sheet">
      <p className="sheet-title">{title}</p>
      {details ? (
        <dl>
          {details.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {children}
    </div>
  );
}

/** The red pencil line. Use it only for words that disagree between documents. */
export const Flag = ({ children }: { children: React.ReactNode }) => <span className="flag">{children}</span>;

/** The note beside a red line. */
export const FlagNote = ({ children }: { children: React.ReactNode }) => (
  <p className="flag-note">{children}</p>
);

export const Ticked = ({ children }: { children: React.ReactNode }) => (
  <p className="ticked">
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path d="M1 1h14v14H1zM4 8.5l3 3 5-7" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
    <span className="sr">Checked: </span>
    {children}
  </p>
);

/** What a signed subcontract asks the trade to carry. */
export function SubcontractSheet({ flagged }: { flagged?: boolean }) {
  const term = "during the work and after completion";
  return (
    <DocumentSheet
      title="Signed subcontract"
      details={[
        ["Trade", "Plumbing"],
        ["Section", "Insurance"],
      ]}
    >
      <p>Contractor is an additional insured {flagged ? <Flag>{term}</Flag> : term}.</p>
    </DocumentSheet>
  );
}

/** The three documents that disagree about one plumber. */
export function PlumberFile() {
  return (
    <figure className="file">
      <div className="wrap">
        <div className="thirds sheets">
          <SubcontractSheet flagged />
          <DocumentSheet
            title="Certificate of insurance"
            details={[
              ["Coverage", "General liability"],
              ["Status", "Active"],
            ]}
          >
            <Ticked>Additional insured</Ticked>
            <p>Your system stops here and marks the plumber compliant.</p>
          </DocumentSheet>
          <DocumentSheet
            title="Policy endorsement"
            details={[
              ["Form", "CG 20 10"],
              ["Covers", "Ongoing operations"],
            ]}
          >
            <p>
              Applies <Flag>only while the work is under way</Flag>.
            </p>
            <FlagNote>No cover for a leak after handoff</FlagNote>
          </DocumentSheet>
        </div>
        <figcaption>
          One plumber, three documents. The box is checked, but the policy doesn’t cover what the subcontract
          asked for.
        </figcaption>
      </div>
    </figure>
  );
}
