import { SiteLink } from "@/components/site/site-link";
import { DocumentSheet, Flag, Ticked } from "@/components/site/document-sheet";

export function FloodStory() {
  return (
    <>
      <article id="plumber" className="example">
        <div className="copy-column">
          <h2 id="plumber-title">A $6&nbsp;million home flooded on closing day.</h2>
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
            Benchmark your subcontract
          </SiteLink>
          <div className="field-source">
            <SiteLink className="source-link" href="/resources#ml-faucet">
              Read the separate faucet case
            </SiteLink>
          </div>
          <div className="field-source">
            <a
              className="source-link"
              href="https://agentblog.nationwide.com/commercial-lines/commercial-weather-resilience/non-weather-water-damage-risk-rising-for-construction/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Nationwide on water damage in construction
            </a>
          </div>
        </div>
        <figure className="file file-story">
          <figcaption>Sample documents</figcaption>
          <div className="thirds sheets">
            <DocumentSheet title="Signed subcontract" details={[["Section", "Insurance requirements"]]}>
              <p>
                The subcontractor shall name the general contractor as an additional insured for ongoing and
                completed operations.
              </p>
              <p>
                <strong>What you asked for</strong> You asked for coverage while the plumber was working and
                after the job was done.
              </p>
            </DocumentSheet>
            <DocumentSheet
              title="Certificate of insurance"
              details={[["Coverage", "Commercial general liability"]]}
            >
              <Ticked>Additional insured</Ticked>
              <p>
                <strong>What’s still missing</strong> The checked box doesn’t tell you whether the policy
                covers completed work.
              </p>
            </DocumentSheet>
            <DocumentSheet
              title="Policy endorsements"
              details={[
                ["CG 20 10 (12/19)", "Ongoing. Received."],
                ["CG 20 37 (12/19)", "Completed. Requested."],
              ]}
            >
              <p>
                The form for <Flag>completed operations</Flag> isn’t in the file.
              </p>
              <p>
                <strong>Who makes the call?</strong> We do. We ask the agent for the completed operations form
                or equivalent wording. We check the edition, listed parties and project details.
              </p>
            </DocumentSheet>
          </div>
        </figure>
      </article>
    </>
  );
}
