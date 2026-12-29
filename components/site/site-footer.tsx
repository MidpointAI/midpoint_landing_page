"use client";

import Link from "next/link";
import { APP_LOGIN_URL, PHONE } from "@/lib/site";
import { Brand } from "./site-header";
import { SiteLink } from "./site-link";

export function SiteFooter() {
  return (
    <footer className="on-dark" id="footer">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Brand tagline="Build with Confidence." />
          </div>
          <div>
            <strong>Midpoint</strong>
            <SiteLink href="/how-it-works">How It Works</SiteLink>
            <SiteLink href="/#customer-stories">Customer stories</SiteLink>
            <SiteLink href="/pricing">Pricing</SiteLink>
            <SiteLink href="/team">Our Team</SiteLink>
          </div>
          <div>
            <strong>For builders</strong>
            <SiteLink href="/resources">Resources</SiteLink>
            <SiteLink href="/resources#comparator">Benchmark Your Subcontract</SiteLink>
            <SiteLink href="/one-pager">Midpoint One-Pager</SiteLink>
            <SiteLink href="/resources#terms">Insurance Terms</SiteLink>
            <a href={APP_LOGIN_URL}>Client Login</a>
          </div>
          <div>
            <strong>Connect</strong>
            <SiteLink href="/book">Book a Consultation</SiteLink>
            <SiteLink href="/book#request-review">Complimentary Insurance Requirements Review</SiteLink>
            <a href={PHONE.href}>{PHONE.label}</a>
          </div>
        </div>
        <p className="scope-note">
          Midpoint provides insurance compliance management and documentation support. Our services do not
          constitute legal advice or guarantee insurance coverage, claim outcomes or premium reductions.
          Coverage depends on policy terms, conditions, exclusions and applicable law. General contractors
          retain responsibility for their contractual and business decisions.
        </p>
        <div className="foot-base">
          <small>© {new Date().getFullYear()} Midpoint</small>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Website terms</Link>
          <button type="button" className="to-top" onClick={() => window.scrollTo({ top: 0 })}>
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
