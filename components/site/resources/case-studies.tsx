import Image from "next/image";
import { ArrowDown, ArrowRight } from "@/components/site/icons";
import { SiteLink } from "@/components/site/site-link";
import { CaseList } from "./case-list";

export function CourtCases() {
  return (
    <>
      <section id="court-cases" className="res-guide wrap guide-chapter" aria-labelledby="feature-case">
        <div className="res-lead on-dark">
          <div>
            <div className="kicker">Roofing &nbsp; / &nbsp; Arkansas &nbsp; / &nbsp; 2025</div>
            <h2 id="feature-case">
              Twelve buildings.
              <br />
              One roofer.
              <br />
              <em>No written agreement.</em>
            </h2>
            <p>
              An apartment owner said the new roofs leaked and sued the general contractor. The builder’s own
              insurer didn’t have to defend the lawsuit.
            </p>
            <div className="res-case-links">
              <SiteLink className="textlink" href="/resources#parkside">
                Read the case study <ArrowDown />
              </SiteLink>{" "}
              <SiteLink className="textlink" href="/resources#case-library">
                Browse 16 more cases <ArrowDown />
              </SiteLink>
            </div>
          </div>
          <Image
            src="/media/roofing-study.svg"
            alt="Illustration of twelve apartment buildings with one roof highlighted"
            width={580}
            height={458}
          />
        </div>
        <details className="res-park" id="parkside">
          <summary>
            Why could the builder’s insurer refuse?<span className="mg-plus" aria-hidden="true"></span>
          </summary>
          <div className="res-cols">
            <div>
              <h3>What the court found</h3>
              <p>
                The builder hired a roofer without a written subcontract. Its policy required a written
                agreement confirming the roofer had the right insurance, had added the builder to its policy
                and had agreed to defend the builder and pay for certain losses.
              </p>
              <p>
                Without that agreement, the insurer owed the builder neither a defense nor payment of damages
                in this suit. No one opposed the insurer’s request for that ruling. The court didn’t decide
                whether the damage happened during the policy period.
              </p>
              <div className="mg-links">
                <a
                  href="https://www.govinfo.gov/content/pkg/USCOURTS-arwd-4_24-cv-04072/pdf/USCOURTS-arwd-4_24-cv-04072-0.pdf#page=4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Parkside Apartments · Federal court order, pp. 4–5 <span aria-hidden="true">↗</span>
                </a>
                <a
                  href="https://www.millernash.com/industry-news/contractors-special-conditions-endorsement-sets-traps-for-policyholders-and-defense-counsel"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Miller Nash · Contract conditions <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <div>
              <h3>Before the next roof goes on</h3>
              <p>
                Ask your broker which promises your policy requires from the roofer. Confirm the signed
                agreement contains them. Then get the policy pages that back them up.
              </p>
              <p>
                <strong>Where Midpoint helps</strong> &nbsp;Send the signed agreement and your trade’s contact
                details. Our team compares the insurance documents with the requirements and follows up with
                the trade or agent. Your team makes the decision to start.
              </p>
              <SiteLink href="/resources#job-checklist" className="textlink">
                Check your job file <ArrowRight />
              </SiteLink>
            </div>
          </div>
        </details>
        <div className="res-index" id="case-library">
          <div className="kicker">16 more cases</div>
          <h2>What happened on other jobs?</h2>
          <CaseList />{" "}
          <p className="res-note">
            These cases involved other companies. Each decision applies to its own facts, agreements, policies
            and state law. The job tips are suggestions from Midpoint.
          </p>
        </div>
      </section>
    </>
  );
}
