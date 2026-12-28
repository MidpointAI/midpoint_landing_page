"use client";

import { useState } from "react";
import { useHash } from "../use-hash";
import { courtCases } from "./court-cases";

const TOPICS = ["All cases", "Agreements", "Water damage", "Who’s covered", "Owner disputes"];
const inTopic = (topic: number) => courtCases.filter((c) => topic === 0 || c.topic === topic).length;

export function CaseList() {
  const hash = useHash();
  const [seenHash, setSeenHash] = useState("");
  const [topic, setTopic] = useState(1);

  // A link to one case has to show the topic it belongs to.
  if (hash !== seenHash) {
    setSeenHash(hash);
    const linked = courtCases.find(({ id }) => id === hash);
    if (linked) setTopic(linked.topic);
  }

  return (
    <>
      <div className="res-filters" role="group" aria-label="Filter court cases by topic">
        {TOPICS.map((name, i) => (
          <button key={name} type="button" aria-pressed={i === topic} onClick={() => setTopic(i)}>
            {name} <span>{inTopic(i)}</span>
          </button>
        ))}
      </div>
      <div className="sr-only" role="status">
        Showing {inTopic(topic)} cases
      </div>
      <div className="res-rows">
        {courtCases.map(({ id, topic: caseTopic, title, place, body }, i) => (
          <details key={id} id={id} className="mg-row mg-case" hidden={topic !== 0 && topic !== caseTopic}>
            <summary>
              <span className="mg-idx">{String(i + 1).padStart(2, "0")}</span>
              <span className="mg-ttl">{title}</span>
              <span className="mg-loc">{place}</span>
              <span className="mg-plus" aria-hidden="true" />
            </summary>
            <div className="mg-body">{body}</div>
          </details>
        ))}
      </div>
    </>
  );
}
