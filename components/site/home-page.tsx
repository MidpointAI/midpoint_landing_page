import { CustomerStories } from "./customer-stories";
import { Hero } from "./hero";
import { Questions } from "./questions";
import { Results } from "./results";
import { SiteLink } from "./site-link";

/** The homepage. Partner landing pages reuse it with a short welcome line. */
export function HomePage({ welcome }: { welcome?: string }) {
  return (
    <main>
      {welcome ? <div className="campaign">{welcome}</div> : null}
      <Hero />
      <section className="pad wrap split" id="inside">
        <h2>“We already track certificates.”</h2>
        <div className="prose">
          <p>
            Spreadsheets, payroll systems, and construction tools can store certificates. Midpoint manages
            compliance end to end, verifying signed contracts, certificates of insurance, and policy
            endorsements together.
          </p>
          <p>Exclusively for general contractors, our team does the work. Our software backs them up.</p>
          <div className="actions">
            <SiteLink href="/how-it-works" className="textlink">
              How it works
            </SiteLink>
            <SiteLink href="/resources#comparator" className="textlink">
              Benchmark your subcontract
            </SiteLink>
          </div>
        </div>
      </section>
      <Results />
      <CustomerStories />
      <Questions id="questions" title="What GCs ask us." items={QUESTIONS} />
    </main>
  );
}

const QUESTIONS = [
  {
    question: "Can we keep our current system?",
    answer: <p>Yes. Send us the signed contract and we’ll handle the rest.</p>,
  },
  {
    question: "Do my project managers need another login?",
    answer: (
      <p>
        No. We email you a weekly project update showing what we’ve verified, what’s missing and what needs
        your decision. Your team can also sign in to Midpoint to see individual files.
      </p>
    ),
  },
  {
    question: "What if a sub falls short?",
    answer: (
      <p>
        We work with the subcontractor to bring their insurance into compliance with your contract. If they
        can’t or won’t meet a requirement, we explain what’s missing. You decide whether to use that
        subcontractor or choose another.
      </p>
    ),
  },
  {
    question: "How long does onboarding take?",
    answer: (
      <>
        <p>
          Initial setup usually takes a day or two. Full onboarding can take up to six weeks while we gather
          and review enough records to show you where your subcontractors stand.
        </p>
        <SiteLink className="textlink" href="/how-it-works#onboarding">
          See the onboarding plan
        </SiteLink>
      </>
    ),
  },
  {
    question: "What happens after the project closes?",
    answer: (
      <p>
        If your subcontract requires completed operations coverage, we continue to track it and request
        updated documents from the sub and their agent for the period your agreement specifies.
      </p>
    ),
  },
];
