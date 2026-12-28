import type { Metadata } from "next";
import { Logo } from "@/components/site/logo";
import { SiteLink } from "@/components/site/site-link";
import { PrintButton } from "@/components/site/print-button";

export const metadata: Metadata = {
  title: "Midpoint One-Pager | Midpoint",
  description: "Get a printable guide to the insurance documents we check for general contractors.",
  alternates: { canonical: "/one-pager" },
  openGraph: {
    title: "Midpoint One-Pager | Midpoint",
    description: "Get a printable guide to the insurance documents we check for general contractors.",
    type: "website",
  },
};

export default function OnePagerPage() {
  return (
    <main>
      <article className="brief" aria-labelledby="brief-title">
        <div className="brief-mast">
          <div className="brief-brand">
            <Logo />
            <span>Build with Confidence.</span>
          </div>
          <PrintButton /> <span className="brief-edition">For general contractors</span>
        </div>
        <div className="brief-body">
          <h1 id="brief-title">
            You’ve got the certificate.
            <br />
            Who checked the endorsements?
          </h1>
          <p className="brief-intro">
            Midpoint contacts your subs and their agents, compares certificates and endorsements with signed
            subcontracts, and follows up on missing documents.
          </p>
          <div className="brief-case">
            <h2>What about completed work?</h2>
            <p>
              Imagine a leak after handoff. Your system says the plumber is compliant. What’s in the file?
            </p>
            <dl>
              <div>
                <dt>
                  <span>01</span>Signed subcontract
                </dt>
                <dd>You asked for additional insured status during the work and after completion.</dd>
              </div>
              <div>
                <dt>
                  <span>02</span>Certificate of insurance
                </dt>
                <dd>The additional insured box is checked. What policy wording addresses completed work?</dd>
              </div>
              <div>
                <dt>
                  <span>03</span>Policy endorsements
                </dt>
                <dd>
                  Check form editions, names, conditions and project details. If the file only addresses
                  ongoing work, ask the agent for the completed operations wording.
                </dd>
              </div>
            </dl>
          </div>
          <div className="brief-detail">
            <h2>Who makes that call?</h2>
            <p>
              We do. Send the signed agreement and a contact for the trade. We track requests and renewals,
              organize the file and flag open questions for you and your broker.
            </p>
          </div>
          <div className="brief-close">
            <p>
              <strong>You make the project decisions.</strong> Our review does not provide legal advice or
              guarantee coverage. Policy terms, facts and applicable law govern each claim.
            </p>
            <SiteLink className="btn black" href="/book">
              Book a Consultation
            </SiteLink>
          </div>
        </div>
      </article>
    </main>
  );
}
