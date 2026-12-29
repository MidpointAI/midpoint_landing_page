import { SiteLink } from "./site-link";

// The first story leads. Each id is a link target, such as /#starwood.
const STORIES = [
  {
    id: "stonegate",
    quote: "“It’s streamlined, accountable, and a big win for our risk management.”",
    name: "Andy Becker",
    role: "Owner, Stonegate Custom Homes",
    summary:
      "Stonegate needed signed agreements from its trade partners. We helped collect them, then asked each trade and its agent for the certificates and endorsements the agreement required.",
    href: "/resources#guide",
    label: "What to check in your agreement",
  },
  {
    id: "aft",
    quote: "“Their approach has reduced time spent managing the compliance process…”",
    name: "Spencer Nield",
    role: "Director of Operations, A Finer Touch Construction",
    summary:
      "A Finer Touch already tracked certificates. We checked the paperwork against each signed subcontract and followed up on missing documents. At renewal, their agent had a record for each project.",
    href: "/how-it-works#files",
    label: "See a Midpoint file",
  },
  {
    id: "starwood",
    quote: "“…it has significantly reduced preparation time and stress during insurance audits…”",
    name: "Samantha Becher",
    role: "Office Manager, Starwood Custom Homes",
    summary:
      "Starwood used to track down missing policy periods at audit time. Now we check certificates and endorsements against each agreement and file them by job, so the team can see what’s on hand.",
    href: "/resources#audit",
    label: "What to pull for an audit",
  },
];

export function CustomerStories() {
  return (
    <section className="wrap pad stories" id="customer-stories" aria-labelledby="stories-title">
      <div className="split stories-head">
        <h2 id="stories-title">What builders say</h2>
        <p>
          We manage thousands of subcontractors nationwide and have processed tens of thousands of documents.
        </p>
      </div>
      <div className="stories-list">
        {STORIES.map(({ id, quote, name, role, summary, href, label }) => (
          <article key={id} id={id} aria-labelledby={`speaker-${id}`}>
            <figure>
              <blockquote>{quote}</blockquote>
              <figcaption id={`speaker-${id}`}>
                <strong>{name}</strong>
                {role}
              </figcaption>
            </figure>
            <p>{summary}</p>
            <SiteLink href={href} className="textlink">
              {label}
            </SiteLink>
          </article>
        ))}
      </div>
    </section>
  );
}
