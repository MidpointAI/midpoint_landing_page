import type { Metadata } from "next";
import { BookButton } from "@/components/site/book-button";
import { SiteLink } from "@/components/site/site-link";
import { ZoomFigure } from "@/components/site/media-viewer";
import { DocTabs } from "@/components/site/doc-tabs";
import { SubcontractSheet } from "@/components/site/document-sheet";

export const metadata: Metadata = {
  title: "How It Works | Midpoint",
  description:
    "See who contacts your subs, how we compare insurance documents and what onboarding can look like.",
  alternates: { canonical: "/how-it-works" },
  openGraph: {
    title: "How It Works | Midpoint",
    description:
      "See who contacts your subs, how we compare insurance documents and what onboarding can look like.",
    type: "website",
  },
};

export default function HowItWorksPage() {
  return (
    <main>
      <section className="wrap pad split opening">
        <div>
          <h1>Copy us on the signed subcontract.</h1>
          <p>As long as you can send us a signed contract, Midpoint will handle the rest.</p>
          <BookButton />
        </div>
        <div className="desk">
          <SubcontractSheet />
        </div>
      </section>
      <section className="wrap pad steps">
        <div className="split">
          <h2>Who reaches out to your subcontractors and trade partners?</h2>
          <p className="lead">
            Your compliance account manager does. You’ll know who to call if you have a question about a job.
          </p>
        </div>
        <ol>
          <li>
            <h3>Review the signed subcontract.</h3>
            <p>
              We read the insurance section of the signed subcontract to identify the coverage, limits and
              endorsements the subcontractor agreed to provide.
            </p>
          </li>
          <li>
            <h3>Contact the subcontractor.</h3>
            <p>
              We check what’s already on file, then ask the subcontractor and their agent for anything
              missing. That might be a certificate of insurance, specific forms or endorsements, or policy
              wording your contract requires.
            </p>
          </li>
          <li>
            <h3>Reconcile the documents.</h3>
            <p>
              We compare the documents we receive and the records already in Midpoint against the signed
              subcontract. We flag differences in names, dates, limits and policy wording.
            </p>
          </li>
          <li>
            <h3>Ongoing monitoring.</h3>
            <p>
              We track renewals, flag cancellation notices and follow up with subs and their agents until we
              receive the required documents. If a sub can’t or won’t provide them, we explain what’s
              outstanding and ask how you’d like to proceed.
            </p>
          </li>
          <li>
            <h3>Organize records for audits and claims.</h3>
            <p>
              For an audit, we organize records as your auditor requests. If a claim comes in, we can help
              your broker gather the agreements, forms and policy language needed to tender the claim to the
              subcontractor. Follow your policy’s notice deadlines even while we assemble the file.
            </p>
          </li>
        </ol>
      </section>
      <section className="soft" id="onboarding">
        <div className="wrap pad">
          <h2>What to expect in your first six weeks.</h2>
          <div className="timeline">
            <div>
              <Weeks from={1} to={2} />
              <h3>Gather initial information.</h3>
              <p>
                We collect contact details and signed agreements for the subcontractors you work with most
                often. We prioritize trades already on site or scheduled to start soon.
              </p>
            </div>
            <div>
              <Weeks from={3} to={5} />
              <h3>Collect and reconcile documents.</h3>
              <p>
                We reach out to subs and their agents, collect insurance documents and compare them with each
                signed agreement. Patterns in missing documents and unmet requirements help us understand your
                risk profile.
              </p>
            </div>
            <div>
              <Weeks from={6} to={6} />
              <h3>Walk through Midpoint.</h3>
              <p>
                We show you around your dashboard, review where each subcontractor stands and highlight
                anything that needs your decision. We’ll answer your questions as we go.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap pad index files" id="files">
        <div className="copy-column">
          <h2>What’s still outstanding?</h2>
          <p>
            The certificate and endorsement columns tell you different things. The certificate may list the
            limits you requested while your file still lacks the endorsements you need to review.
          </p>
          <p>
            We use AI to help read incoming documents. Our team reviews open questions and follows up with the
            sub or agent.
          </p>
          <SiteLink className="textlink" href="/resources#guide">
            What we look for
          </SiteLink>
        </div>
        <DocTabs
          label="Anonymized Midpoint screenshots"
          tabs={["Documents", "All projects", "Follow-up"]}
          panels={[
            <ZoomFigure
              key="first.png"
              src="/media/first.png"
              width={996}
              height={412}
              alt="Records show certificate limits and separate counts of endorsements received."
              label="Enlarge the certificate and endorsement example"
              caption={
                <>
                  Row two shows 100% for limits against a generic checklist. Only one of three endorsements is
                  on file, and the signed agreement is still missing.
                </>
              }
            />,
            <ZoomFigure
              key="second.png"
              src="/media/second.png"
              width={1920}
              height={1072}
              alt="All projects show 41 subcontractors and 122 outstanding requirements."
              label="Enlarge the all-projects summary"
              caption={
                <>
                  The dashboard shows 15% average compliance across 41 subcontractors. The status breakdown
                  shows how many meet every requirement. Here, that’s zero.
                </>
              }
            />,
            <ZoomFigure
              key="third.png"
              src="/media/third.png"
              width={1920}
              height={1072}
              alt="Dated requests for renewals and documentation with delivery status."
              label="Enlarge the follow-up history"
              caption={
                <>
                  The history distinguishes delivered messages from requests that never went out because
                  outreach was off or an email address was missing.
                </>
              }
            />,
          ]}
        />
      </section>
    </main>
  );
}

/** Marks which of the six onboarding weeks a stage covers. */
function Weeks({ from, to }: { from: number; to: number }) {
  return (
    <div className="weeks">
      <div aria-hidden="true">
        {[1, 2, 3, 4, 5, 6].map((week) => (
          <i key={week} className={week >= from && week <= to ? "on" : undefined} />
        ))}
      </div>
      {from === to ? `Week ${from}` : `Weeks ${from}–${to}`}
    </div>
  );
}
