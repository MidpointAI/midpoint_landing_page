"use client";

import Image from "next/image";
import { useState } from "react";
import { BookButton } from "./book-button";
import { ArrowDown, ArrowRight, PlayIcon } from "./icons";
import { FilmButton } from "./media-viewer";

const SCENES = [
  { src: "/media/crew.webp", label: "Concrete formwork", width: 2200, height: 1466 },
  { src: "/media/steel.webp", label: "Tower cranes", width: 2200, height: 1466 },
  { src: "/media/sunset.jpg", label: "Structure at sunset", width: 3000, height: 2000 },
];

export function Hero() {
  const [active, setActive] = useState(0);
  const move = (step: number) => setActive((active + step + SCENES.length) % SCENES.length);
  const count = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="hero on-dark" aria-labelledby="headline">
      <div className="scenery" aria-hidden="true">
        {SCENES.map(({ src, width, height }, i) => (
          <div key={src} className={i === active ? "shot current" : "shot"}>
            <Image
              src={src}
              alt=""
              width={width}
              height={height}
              sizes="(max-width: 700px) 90vw, 45vw"
              preload={i === 0}
            />
          </div>
        ))}
      </div>
      <div className="wrap heroInner">
        <div className="lead-in">
          <div className="kicker">Managed insurance compliance for general contractors</div>
          <h1 id="headline">
            Your system says
            <br /> they’re compliant.
            <br /> <em>Are they?</em>
          </h1>
          <p>
            Tracking certificates can give you a false sense of security. We check each subcontractor’s
            insurance against the agreement they signed. Our team proactively reaches out to subs and their
            agents for missing documents so yours doesn’t have to.
          </p>
          <div className="hero-actions">
            <BookButton />
            <FilmButton className="watch" label="Watch the endorsement example, 54 seconds">
              <span className="round">
                <PlayIcon />
              </span>
              <span className="videoLabel">Watch the example</span> <small>0:54</small>
            </FilmButton>
          </div>
        </div>
        <div className="hero-foot">
          <a className="scroll-link cap" href="#inside">
            <ArrowDown /> Explore Midpoint
          </a>
          <div className="slide-controls" role="group" aria-label="Jobsite photography">
            <span aria-live="polite" className="sr sceneLabel">
              {SCENES[active].label}, photo {active + 1} of {SCENES.length}
            </span>
            <span className="shot-index">{count(active + 1)}</span>
            <span className="line-meter">
              <i style={{ transform: `translateX(${active * 100}%)` }} />
            </span>
            <span className="shot-count">{count(SCENES.length)}</span>
            <button
              type="button"
              className="round previous"
              aria-label="Previous jobsite photo"
              onClick={() => move(-1)}
            >
              <ArrowRight />
            </button>
            <button
              type="button"
              className="round next"
              aria-label="Next jobsite photo"
              onClick={() => move(1)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
