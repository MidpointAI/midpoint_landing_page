import type { Metadata } from "next";
import Image from "next/image";
import { SiteLink } from "@/components/site/site-link";
import { Questions } from "@/components/site/questions";
import { FilmButton } from "@/components/site/media-viewer";
import { CourtCases } from "@/components/site/resources/case-studies";
import { Comparator } from "@/components/site/resources/comparator";
import { FloodReader } from "@/components/site/resources/flood-reader";
import { GuidePanels } from "@/components/site/resources/guide-panels";
import { JobChecklist } from "@/components/site/resources/job-checklist";
import { PolicyGuide } from "@/components/site/resources/policy-guide";

export const metadata: Metadata = {
  title: "Insurance Resources for General Contractors | Midpoint",
  description:
    "Explore jobsite stories, court cases, subcontract tools and insurance guides for general contractors.",
  alternates: { canonical: "/resources" },
  openGraph: {
    title: "Insurance Resources for General Contractors | Midpoint",
    description:
      "Explore jobsite stories, court cases, subcontract tools and insurance guides for general contractors.",
    type: "website",
  },
};

export default function ResourcesPage() {
  return (
    <main>
      <GuidePanels
        panels={{
          "case-studies": (
            <>
              <section className="wrap pair flood-feature" aria-labelledby="flood-headline">
                <div className="copy-column">
                  <h2 id="flood-headline">A $6&nbsp;million home flooded on closing day.</h2>
                  <p>
                    When the cleaners opened the door, water poured out. The plumber denied responsibility.
                    See how Midpoint took the claim directly to the plumber’s insurer.
                  </p>
                  <div className="service-links">
                    <SiteLink
                      className="btn"
                      href="/resources#plumber"
                      aria-haspopup="dialog"
                      aria-controls="field-reader"
                    >
                      Read the story
                    </SiteLink>{" "}
                    <SiteLink className="textlink" href="/resources#court-cases">
                      Browse 17 court cases
                    </SiteLink>
                  </div>
                </div>
                <Image
                  src="/media/house.webp"
                  alt=""
                  width={1100}
                  height={734}
                  sizes="(max-width: 680px) 90vw, 45vw"
                />
              </section>
              <FloodReader /> <CourtCases />
            </>
          ),
          tools: (
            <>
              <nav className="wrap resource-index" aria-label="Tools">
                <SiteLink href="/resources#comparator">Benchmark your subcontract</SiteLink>{" "}
                <SiteLink href="/resources#job-checklist">Job checklist</SiteLink>
              </nav>
              <Comparator /> <JobChecklist />
            </>
          ),
          "insurance-insights": (
            <>
              <nav className="wrap resource-index" aria-label="Insurance insights">
                <SiteLink href="/resources#guide">Insurance guide</SiteLink>{" "}
                <SiteLink href="/resources#audit">Audit guide</SiteLink>{" "}
                <SiteLink href="/resources#policy-examples">Policy examples</SiteLink>{" "}
                <SiteLink href="/resources#claims-data">Claims data</SiteLink>{" "}
                <SiteLink href="/resources#terms">Insurance terms</SiteLink>
              </nav>
              <div className="wrap pad pair resource-guides">
                <section id="guide" className="copy-column">
                  <h2>What did the sub agree to carry?</h2>
                  <p>
                    Pick a trade that starts next week. Use the signed subcontract, certificate and
                    endorsements to check six items before the crew arrives.
                  </p>
                  <div className="service-links">
                    <SiteLink className="textlink" href="/resources#job-checklist">
                      Check your job file
                    </SiteLink>
                    <SiteLink href="/one-pager" className="textlink">
                      Print the Midpoint one-pager
                    </SiteLink>{" "}
                    <SiteLink href="/resources/proper-risk-transfer" className="textlink">
                      Read the risk transfer guide
                    </SiteLink>
                  </div>
                  <details className="form-examples">
                    <summary>Sample additional insured endorsements</summary>
                    <p>
                      If the subcontract requires coverage during and after the work, ask the agent for both
                      forms or equivalent wording. Review the editions, schedules, exclusions and blanket
                      conditions with your broker.
                    </p>
                    <div className="field-source">
                      <a
                        className="source-link"
                        href="https://ogs.ny.gov/system/files/documents/2021/09/cg-20-10-12-19.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        CG 20 10 (12/19) · Ongoing operations (PDF)
                      </a>{" "}
                      <a
                        className="source-link"
                        href="https://ogs.ny.gov/system/files/documents/2021/09/cg-20-37-12-19-.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        CG 20 37 (12/19) · Completed operations (PDF)
                      </a>
                    </div>
                    <p>
                      <strong>What to ask the agent</strong>
                    </p>
                    <p>
                      “I have the form for ongoing operations. Can you send the one that includes us once the
                      work is done?” Save the reply with your agreement.
                    </p>
                  </details>
                </section>
                <section id="audit" className="copy-column">
                  <h2>Do the policy dates cover the work?</h2>
                  <p>
                    Compare each trade’s work dates with the policy periods on file. Check the policy’s
                    effective date separately from the certificate’s issue date.
                  </p>
                  <div className="service-links">
                    <SiteLink className="textlink" href="/#starwood">
                      How Starwood prepares
                    </SiteLink>
                  </div>
                  <details className="form-examples">
                    <summary>Audit preparation checklist</summary>
                    <ol>
                      <li>
                        <h3>Check the dates worked.</h3>
                        <p>
                          Match payment records for the audit period with the superintendent’s log. Record
                          when each trade worked on the job.
                        </p>
                      </li>
                      <li>
                        <h3>Request missing records.</h3>
                        <p>
                          Ask the auditor which records they need. Give the agent the exact dates you still
                          need to document.
                        </p>
                      </li>
                      <li>
                        <h3>Organize the file by trade.</h3>
                        <p>
                          Save the records under the sub’s name with the job and dates worked. If any dates
                          remain unresolved, tell your broker and follow the auditor’s instructions and
                          deadlines.
                        </p>
                        <div className="field-source">
                          <a
                            className="source-link"
                            href="https://www.travelers.com/business-insurance/services/premium-audit/workers-compensation-premium-audit"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Travelers’ workers’ compensation audit guide
                          </a>
                        </div>
                      </li>
                    </ol>
                  </details>
                </section>
              </div>
              <PolicyGuide />
              <Questions
                id="terms"
                title="What does that mean?"
                intro={
                  <SiteLink className="textlink" href="/book#request-review">
                    Complimentary insurance requirements review
                  </SiteLink>
                }
                items={TERMS}
              />
            </>
          ),
          media: (
            <>
              <section className="on-dark" id="videos">
                <div className="wrap pad">
                  <h2>Insurance on the job.</h2>
                  <p>Conversations with Tyler Woodruff</p>
                  <div className="listen">
                    <FilmButton className="">
                      <span>Video, 0:54</span>
                      <strong>What a certificate can miss</strong>
                    </FilmButton>{" "}
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://www.bradleavitt.com/podcast/tyler-woodruff"
                    >
                      <span>Podcast, episode 310</span>
                      <strong>Tyler Woodruff with Brad Leavitt</strong>
                    </a>
                  </div>
                  <details className="film-copy">
                    <summary>Read the video transcript</summary>
                    <p>
                      <strong>00:00</strong> &nbsp; This looks like it’s a perfect COI. That is not the case.
                      And if you were to ever read the top of a certificate, it says that this certificate is
                      issued as a matter of information only and confers no rights upon the certificate
                      holder.
                    </p>
                    <p>
                      <strong>00:13</strong> &nbsp; So there’s other documents and forms that we need to check
                      according to this subcontract agreement.
                    </p>
                    <p>
                      <strong>00:20</strong> &nbsp; So here we have an endorsement for additional insured. We
                      can also see that they have additional insured status for completed operations.
                    </p>
                    <p>
                      <strong>00:28</strong> &nbsp; We required a waiver of subrogation. Even though it looked
                      like, from a glance, that they had a perfect COI, three of the six items that we were
                      asking for, they did not supply to us. <em>On screen</em> &nbsp; The example file shows
                      three documented items. The team still needs evidence of a waiver of subrogation,
                      additional insured status for auto liability and a 30-day cancellation notice provision.
                    </p>
                    <p>
                      <strong>00:39</strong> &nbsp; So at Midpoint, we essentially facilitate this for you.
                      We’ll reach out to your subcontractors. We’ll gather the documentation. We’ll reconcile
                      that to the contract that they have signed.
                    </p>
                    <p>
                      <strong>00:49</strong> &nbsp; <em>On screen</em> &nbsp; Midpoint asks the agent for the
                      applicable waiver wording and flags the open item. Coverage depends on the policy and
                      the facts of the loss.
                    </p>
                  </details>
                </div>
              </section>
            </>
          ),
        }}
      />
    </main>
  );
}

const TERMS = [
  {
    question: "Certificate of insurance (COI)",
    answer: (
      <p>
        A certificate summarizes reported policies, limits and dates. It cannot change the policy or create
        additional rights. Check the policy and endorsements for the actual terms.
      </p>
    ),
  },
  {
    question: "Additional insured",
    answer: (
      <p>
        Your sub’s policy may cover you for certain claims connected to their work. We look for wording about
        who qualifies and when. Your broker can help interpret any conditions.
      </p>
    ),
  },
  {
    question: "Ongoing and completed operations",
    answer: (
      <p>
        These terms distinguish work in progress from work the policy considers complete. The relevant date
        can depend on the trade’s scope and when the work is put to use. Ask your broker which provisions
        apply.
      </p>
    ),
  },
  {
    question: "Primary and noncontributory",
    answer: (
      <p>
        These terms address when a policy responds first without seeking a contribution from another insurer.
        The actual order depends on the applicable policies and facts.
      </p>
    ),
  },
  {
    question: "Waiver of subrogation",
    answer: (
      <p>
        This can limit the insurer’s ability to come back to you for money it paid on a claim. We check the
        wording and which parties and policies it applies to.
      </p>
    ),
  },
];
