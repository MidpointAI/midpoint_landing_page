import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "@/components/site/icons";
import { BookButton } from "@/components/site/book-button";
import { SiteLink } from "@/components/site/site-link";

export const metadata: Metadata = {
  title: "Pricing | Midpoint",
  description:
    "See how your subcontractor roster, projects and scope of service shape your Midpoint proposal.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Pricing | Midpoint",
    description:
      "See how your subcontractor roster, projects and scope of service shape your Midpoint proposal.",
    type: "website",
  },
};

export default function PricingPage() {
  return (
    <main>
      <section className="subhero on-dark">
        <Image
          src="/media/sunset.jpg"
          alt=""
          width={3000}
          height={2000}
          sizes="(max-width: 700px) 90vw, 45vw"
          preload
        />
        <div className="wrap pad">
          <div className="kicker">Pricing</div>
          <h1>Predictable pricing. Built around your business.</h1>
          <p>
            We know cash flow matters. We explain your fee and what could change it up front so you can budget
            before work starts.
          </p>
          <BookButton />
        </div>
      </section>
      <section className="wrap duo pad faq">
        <div className="copy-column">
          <div className="kicker">Budgeting for the year</div>
          <h2>How many subs do you use?</h2>
          <p>
            For our call, bring an estimate of your active subcontractors and projects, plus a blank or
            redacted copy of your standard subcontract. If one electrician works on five jobs, we’ll show you
            how that affects your quote.
          </p>
        </div>
        <div>
          <details open>
            <summary>What does the proposal cover?</summary>
            <p>
              We spell out the work included in your fee, from collecting certificates and endorsements to
              following up on renewals and preparing audit records. We also show how changes to your
              subcontractor list or project scope affect the fee.
            </p>
          </details>
          <details>
            <summary>Does company size matter?</summary>
            <p>
              We work with residential and commercial general contractors. It usually makes the most sense if
              you sub out most of the work. We don’t currently serve GCs in New York.
            </p>
          </details>
          <details>
            <summary>Can this help with our insurance costs?</summary>
            <p>
              Yes, it can. We document how you manage subcontractor risk so your broker can present that work
              to underwriters. Through our broker relationships, we help general contractors pursue more
              competitive insurance terms. Insurers set the rates based on factors including loss history,
              company size, coverage and local market conditions.
            </p>
            <SiteLink href="/#results" className="textlink">
              See results by Midpoint <ArrowRight />
            </SiteLink>
          </details>
        </div>
      </section>
    </main>
  );
}
