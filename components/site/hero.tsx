import { BookButton } from "./book-button";
import { PlumberFile } from "./document-sheet";
import { FilmButton } from "./media-viewer";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="headline">
      <div className="wrap split hero-top">
        <h1 id="headline">
          Your system says <br />
          they’re compliant. <br />
          Are they?
        </h1>
        <div>
          <p>
            Tracking certificates can give you a false sense of security. We check each subcontractor’s
            insurance against the agreement they signed. Our team proactively reaches out to subs and their
            agents for missing documents so yours doesn’t have to.
          </p>
          <div className="actions">
            <BookButton />
            <FilmButton className="textlink">Watch the example (0:54)</FilmButton>
          </div>
        </div>
      </div>
      <PlumberFile />
    </section>
  );
}
