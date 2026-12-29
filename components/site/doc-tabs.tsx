"use client";

import { useState } from "react";

/** A short row of buttons that swaps between panels. */
export function DocTabs({
  label,
  tabs,
  panels,
}: {
  label: string;
  tabs: string[];
  panels: React.ReactNode[];
}) {
  const [active, setActive] = useState(0);
  return (
    <div>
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
    </div>
  );
}
