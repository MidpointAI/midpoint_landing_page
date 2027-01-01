import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Our Team | Midpoint",
  description: "Meet the Midpoint team working with general contractors, subcontractors and their agents.",
  alternates: { canonical: "/team" },
  openGraph: {
    title: "Our Team | Midpoint",
    description: "Meet the Midpoint team working with general contractors, subcontractors and their agents.",
    type: "website",
  },
};

export default function TeamPage() {
  return (
    <main>
      <section className="wrap pad folio">
        <div className="kicker">Our team &nbsp; / &nbsp; Tyler’s story</div>
        <div className="duo">
          <h1>
            Why we built <em>Midpoint.</em>
          </h1>
          <div className="copy-column">
            <p>
              Early in my insurance career, I started working exclusively with general contractors. When
              claims came in, I kept seeing the same pattern.
            </p>
            <p>
              Builders collected certificates, tracked expiration dates and trusted their systems to flag
              problems. Then we’d open a file marked compliant and find that the insurance documents didn’t
              match what the subcontract required.
            </p>
            <p>
              I saw how much time and expertise it took to read the agreements, track down the right forms and
              keep calling the agents.
            </p>
            <p>That’s why we built Midpoint. To do that work for them.</p>
            <p className="byline">Tyler Woodruff &nbsp; / &nbsp; Co-Founder &amp; President</p>
          </div>
        </div>
      </section>
      <section className="people wrap">
        <article>
          <div className="president">
            <Image
              src="/media/tyler.jpg"
              alt="Tyler Woodruff"
              width={800}
              height={800}
              sizes="(max-width: 480px) 90vw, (max-width: 1000px) 45vw, 22vw"
            />
          </div>
          <h2>Tyler Woodruff</h2>
          <div className="role">Co-Founder &amp; President</div>
          <p>
            Tyler works with you and your broker to document each trade’s insurance requirements and bring
            open questions back to your team.
          </p>
        </article>
        <article>
          <Image
            src="/media/andy.jpg"
            alt="Andy Beutler"
            width={512}
            height={512}
            sizes="(max-width: 480px) 90vw, (max-width: 1000px) 45vw, 22vw"
          />
          <h2>Andy Beutler</h2>
          <div className="role">Co-Founder &amp; Product</div>
          <p>
            Andy works on the questions your office needs answered before a crew starts. Which subs are ready?
            Who still needs a call?
          </p>
        </article>
        <article>
          <Image
            src="/media/skyler.jpg"
            alt="Skyler Lewis"
            width={460}
            height={460}
            sizes="(max-width: 480px) 90vw, (max-width: 1000px) 45vw, 22vw"
          />
          <h2>Skyler Lewis</h2>
          <div className="role">Co-Founder &amp; CTO</div>
          <p>
            Skyler builds the tools our team uses to keep track of which agreement, policy and job go
            together.
          </p>
        </article>
        <article>
          <div className="lauren">
            <Image
              src="/media/lauren.png"
              alt="Lauren Feuerman"
              width={516}
              height={516}
              sizes="(max-width: 480px) 90vw, (max-width: 1000px) 45vw, 22vw"
            />
          </div>
          <h2>Lauren Feuerman</h2>
          <div className="role">Director of Account Managers</div>
          <p>
            Lauren works directly with subs and their agents. If a form’s missing, she’ll explain what’s
            needed and follow up.
          </p>
        </article>
      </section>
    </main>
  );
}
