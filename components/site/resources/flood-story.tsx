import { ArrowRight } from "@/components/site/icons";
import { SiteLink } from "@/components/site/site-link";
import { DocTabs } from "@/components/site/doc-tabs";

export function FloodStory() {
  return (
    <>
      <article id="plumber" className="example">
        <div className="copy-column">
          <h2 id="plumber-title">
            A $6&nbsp;million home flooded <em>on closing day.</em>
          </h2>
          <p>
            Around 6 a.m. on closing day, the cleaners arrived to tidy up the house before the builder was due
            to hand the keys to the homeowner. When they opened the door, water poured out.
          </p>
          <p>
            The pot filler over the stove had been leaking. Inside, roughly three to four inches of water
            covered the floors.
          </p>
          <p>
            The cleaners alerted the general contractor (GC), who called their insurance agent and the
            plumbing company that had installed the pot filler. The GC’s agent notified both the general
            liability carrier and the builder’s risk carrier.
          </p>
          <h3>The plumber disputed responsibility</h3>
          <p>
            The first loss control inspection found that the end cap had come off the pot filler, letting
            water run into the house. The plumbing company said it wasn’t at fault and declined to pay for the
            damage.
          </p>
          <h3>How Midpoint helped the GC</h3>
          <p>
            Midpoint tendered the claim directly to the plumbing company’s insurer. We sent the signed
            subcontract, the plumber’s certificate of insurance, and the policy forms and endorsements with a
            request for the insurer to cover the damage.
          </p>
          <p>
            The insurer sent its own loss control team to the home. After reviewing the findings, the insurer
            concluded that the plumbing company was at fault and paid <strong>approximately $300,000</strong>{" "}
            to remediate the home.
          </p>
          <p>
            Having those records on file meant the GC didn’t have to track down the paperwork after the flood
            or pursue the claim alone.
          </p>
          <h3 className="sample-heading">What would your file look like?</h3>
          <p>
            <strong>Illustrative scenario</strong> &nbsp;Imagine pulling the plumber’s certificate from your
            construction management or payroll system. A checked box says “Compliant,” so you file it away.
          </p>
          <p>
            Weeks, months or even years later, a claim comes in. Does the policy include the additional
            insured protection your subcontract required? Does it extend to completed work? Could an exclusion
            apply?
          </p>
          <p>
            <strong>Those are questions worth asking before a loss occurs.</strong>
          </p>
          <SiteLink className="textlink" href="/resources#comparator">
            Benchmark your subcontract <ArrowRight />
          </SiteLink>
          <div className="field-source">
            <SiteLink className="source-link" href="/resources#ml-faucet">
              Read the separate faucet case <ArrowRight />
            </SiteLink>
          </div>
          <div className="field-source">
            <a
              className="source-link"
              href="https://agentblog.nationwide.com/commercial-lines/commercial-weather-resilience/non-weather-water-damage-risk-rising-for-construction/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Nationwide on water damage in construction <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <DocTabs
          className="case"
          label="Compare the insurance documents"
          tabs={["Contract", "Certificate", "Endorsements"]}
          panels={[
            <div key="0" className="paper">
              <div className="paperhead cap">
                Signed subcontract <span>01 / 03</span>
              </div>
              <h3>Insurance requirements</h3>
              <p>
                The subcontractor shall name the general contractor as an additional insured for{" "}
                <mark>ongoing and completed operations.</mark>
              </p>
              <p className="finding">
                <strong>What you asked for</strong> You asked for coverage while the plumber was working and
                after the job was done.
              </p>
            </div>,
            <div key="1" className="paper">
              <div className="paperhead cap">
                Certificate of insurance <span>02 / 03</span>
              </div>
              <h3>Commercial general liability</h3>
              <p className="fake-row">
                <span>Additional insured</span>
                <mark>Yes &nbsp; ✓</mark>
              </p>
              <p className="finding">
                <strong>What’s still missing</strong> The checked box doesn’t tell you whether the policy
                covers completed work.
              </p>
            </div>,
            <div key="2" className="paper">
              <div className="paperhead cap">
                Policy endorsements <span>03 / 03</span>
              </div>
              <h3>Additional insured</h3>
              <p className="fake-row">
                <span>CG 20 10 (12/19) &nbsp; Ongoing</span>Received
              </p>
              <p className="fake-row">
                <span>CG 20 37 (12/19) &nbsp; Completed</span>
                <mark>Requested</mark>
              </p>
              <p className="finding">
                <strong>Who makes the call?</strong> We do. We ask the agent for the completed operations form
                or equivalent wording. We check the edition, listed parties and project details.
              </p>
            </div>,
          ]}
          footer="Sample documents"
        />
      </article>
    </>
  );
}
