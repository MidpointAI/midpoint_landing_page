"use client";

import { useState } from "react";

/** A short row of buttons that swaps between panels. */
export function DocTabs({
  label,
  tabs,
  panels,
  className,
  footer,
}: {
  label: string;
  tabs: string[];
  panels: React.ReactNode[];
  className?: string;
  /** Adds a caption and a "Next document" button under the panels. */
  footer?: string;
}) {
  const [active, setActive] = useState(0);
  return (
    <div className={className}>
      <div className="case-tabs" role="group" aria-label={label}>
        {tabs.map((tab, i) => (
          <button key={tab} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            {tab}
          </button>
        ))}
      </div>
      {panels.map((panel, i) => (
        <div key={tabs[i]} data-panel hidden={i !== active}>
          {panel}
        </div>
      ))}
      {footer ? (
        <div className="case-bottom">
          <small>{footer}</small>
          <button type="button" onClick={() => setActive((active + 1) % tabs.length)}>
            Next document
          </button>
        </div>
      ) : null}
    </div>
  );
}
