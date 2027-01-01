"use client";

import { useEffect } from "react";
import { useHash } from "../use-hash";

const PANELS = [
  { id: "case-studies", label: "Case studies" },
  { id: "tools", label: "Tools" },
  { id: "insurance-insights", label: "Insurance insights" },
  { id: "media", label: "Media" },
] as const;

type PanelId = (typeof PANELS)[number]["id"];

/** Sections that live inside a panel other than Case studies. */
const SECTIONS: Record<string, PanelId> = {
  comparator: "tools",
  "job-checklist": "tools",
  guide: "insurance-insights",
  audit: "insurance-insights",
  "policy-examples": "insurance-insights",
  "claims-data": "insurance-insights",
  terms: "insurance-insights",
  "ml-arizona": "insurance-insights",
  videos: "media",
};

function panelFor(hash: string): PanelId {
  const panel = PANELS.find(({ id }) => id === hash);
  if (panel) return panel.id;
  if (hash.startsWith("ml-policy-")) return "insurance-insights";
  return SECTIONS[hash] ?? "case-studies";
}

/** Scrolls to a section, opening it first if it is collapsed. */
function reveal(hash: string) {
  const target = document.getElementById(hash);
  // The flood story opens in its own panel. Tabs keep the page where it is.
  if (!target || hash === "plumber") return;
  if (target instanceof HTMLDetailsElement) target.open = true;
  const isPanel = PANELS.some(({ id }) => id === hash);
  const destination = isPanel ? document.getElementById("resource-tools") : target;
  destination?.scrollIntoView({ behavior: "instant", block: "start" });
}

/** The resource categories. The URL hash picks the open one, so every section has a direct link. */
export function GuidePanels({ panels }: { panels: Record<PanelId, React.ReactNode> }) {
  const hash = useHash();
  const active = panelFor(hash);

  useEffect(() => {
    if (!hash) return;
    const frame = requestAnimationFrame(() => reveal(hash));
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  // Following a link to the section already in the address fires no hashchange.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest("a");
      if (link?.hash && link.hash === window.location.hash) reveal(link.hash.slice(1));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div id="contractor-guide">
      <header className="wrap resource-header" id="resource-tools">
        <div>
          <div className="kicker">For general contractors</div>
          <h1>Resources</h1>
        </div>
        <nav className="res-links" aria-label="Resource categories">
          {PANELS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-controls={id}
              aria-current={id === active ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>
      {PANELS.map(({ id }) => (
        <div key={id} id={id} hidden={id !== active}>
          {panels[id]}
        </div>
      ))}
      <div className="wrap res-base">
        <a href="#resource-tools">Back to resources ↑</a>
      </div>
    </div>
  );
}
