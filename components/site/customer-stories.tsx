"use client";

import { useState } from "react";
import { ArrowRight } from "./icons";
import { SiteLink } from "./site-link";
import { useHash } from "./use-hash";

const STORIES = [
  {
    id: "aft",
    quote: <>“Their approach has reduced time spent managing the compliance process…”</>,
    name: "Spencer Nield",
    role: "Director of Operations, A Finer Touch Construction",
    summary:
      "A Finer Touch already tracked certificates. We checked the paperwork against each signed subcontract and followed up on missing documents. At renewal, their agent had a record for each project.",
    href: "/how-it-works#files",
    label: "See a Midpoint file",
  },
  {
    id: "stonegate",
    quote: (
      <>
        “It’s streamlined, accountable, and a <em>big win for our risk management.</em>”
      </>
    ),
    name: "Andy Becker",
    role: "Owner, Stonegate Custom Homes",
    summary:
      "Stonegate needed signed agreements from its trade partners. We helped collect them, then asked each trade and its agent for the certificates and endorsements the agreement required.",
    href: "/resources#guide",
    label: "What to check in your agreement",
  },
  {
    id: "starwood",
    quote: <>“…it has significantly reduced preparation time and stress during insurance audits…”</>,
    name: "Samantha Becher",
    role: "Office Manager, Starwood Custom Homes",
    summary:
      "Starwood used to track down missing policy periods at audit time. Now we check certificates and endorsements against each agreement and file them by job, so the team can see what’s on hand.",
    href: "/resources#audit",
    label: "What to pull for an audit",
  },
];

export function CustomerStories() {
  const hash = useHash();
  const [seenHash, setSeenHash] = useState("");
  const [active, setActive] = useState(0);

  // A link such as /#starwood opens on that builder's story.
  if (hash !== seenHash) {
    setSeenHash(hash);
    const linked = STORIES.findIndex(({ id }) => id === hash);
    if (linked >= 0) setActive(linked);
  }

  const move = (step: number) => setActive((active + step + STORIES.length) % STORIES.length);

  return (
    <section
      className="wrap pad duo home-customers"
      aria-roledescription="carousel"
      id="customer-stories"
      aria-labelledby="stories-title"
    >
      <div>
        <div className="kicker">Customer stories</div>
        <h2 id="stories-title">What builders say</h2>
        <p>
          We manage thousands of subcontractors nationwide and have processed tens of thousands of documents.
        </p>
        <div className="quote-controls">
          <button
            className="round"
            type="button"
            data-step="-1"
            aria-controls="builder-quotes"
            aria-label="Previous customer story"
            onClick={() => move(-1)}
          >
            <ArrowRight />
          </button>
          <span className="cap">
            {active + 1} / {STORIES.length}
          </span>
          <button
            className="round"
            type="button"
            data-step="1"
            aria-controls="builder-quotes"
            aria-label="Next customer story"
            onClick={() => move(1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
      <div id="builder-quotes" aria-live="polite" aria-atomic="true">
        {STORIES.map(({ id, quote, name, role, summary, href, label }, i) => (
          <article key={id} id={id} aria-hidden={i !== active} aria-labelledby={`speaker-${id}`}>
            <figure>
              <blockquote>{quote}</blockquote>
              <figcaption id={`speaker-${id}`}>
                <strong>{name}</strong>
                {role}
              </figcaption>
            </figure>
            <p>{summary}</p>
            <SiteLink href={href} className="textlink">
              {label} <ArrowRight />
            </SiteLink>
          </article>
        ))}
      </div>
    </section>
  );
}
