"use client";

import { usePathname } from "next/navigation";
import { CampaignTracker } from "./campaign-tracker";
import { BookButton } from "./book-button";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

/** Pages that already end in their own call to action. */
const NO_CLOSING = ["/book", "/one-pager", "/signup/success"];

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <CampaignTracker />
      <SiteHeader />
      <div id="main" tabIndex={-1}>
        {children}
      </div>
      {NO_CLOSING.includes(pathname) ? null : (
        <aside className="closing" aria-label="Talk to the Midpoint team">
          <div className="wrap">
            <div>
              <h2>Let’s look at one of your upcoming projects.</h2>
              <p>Bring the agreement and what you have on file. We’ll walk through it with you.</p>
            </div>
            <BookButton className="btn black" />
          </div>
        </aside>
      )}
      <SiteFooter />
    </>
  );
}
