import "../styles/Hero.css";

type HeroProps = {
  onMystery: () => void;
  onSurprise: () => void;
  topicCount: number;
  categoryCount: number;
};

function Hero({
  onMystery,
  onSurprise,
  topicCount,
  categoryCount,
}: HeroProps) {
  return (
    <section className="hero" aria-label="Curio introduction">
      {/* LEFT SIDE */}

      <div className="hero-content">
        <div className="hero-tag">
          <span />
          THE INTERNET IS BIGGER THAN YOUR FEED.
        </div>

        <h1>
          Stay
          <span>curious.</span>
        </h1>

        <p className="hero-description">
          Somewhere between what you know and
          what you don't, there's something
          worth discovering.
        </p>

        {/* ACTIONS */}

        <div className="hero-actions">
          <button
            type="button"
            className="surprise-btn"
            onClick={onSurprise}
          >
            Surprise me
            <span aria-hidden="true">↗</span>
          </button>

          <button
            type="button"
            className="hero-mystery-btn"
            onClick={onMystery}
          >
            <span aria-hidden="true">?</span>
            Mystery Mode
          </button>
        </div>

        {/* DISCOVERY STATS */}

        <div className="hero-stats">
          <div>
            <strong>
              {String(topicCount).padStart(2, "0")}
            </strong>

            <span>ideas to discover</span>
          </div>

          <div
            className="stats-divider"
            aria-hidden="true"
          />

          <div>
            <strong>
              {String(categoryCount).padStart(2, "0")}
            </strong>

            <span>different rabbit holes</span>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE — DECORATIVE ART */}

      <div
        className="hero-visual"
        aria-hidden="true"
      >
       

        {/* ORBITAL RINGS */}

        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="orbit orbit-three" />

        {/* CENTER */}

        <div className="orbit-center">?</div>

        {/* FLOATING ELEMENTS */}

        <span className="orbit-star star-one">
          ✳
        </span>

        <span className="orbit-star star-two">
          ✦
        </span>

        <span className="orbit-star star-three">
          +
        </span>

        {/* EDITORIAL CAPTION */}

        <span className="visual-caption">
          THE UNKNOWN IS A GOOD PLACE TO START.
        </span>
      </div>
    </section>
  );
}

export default Hero;