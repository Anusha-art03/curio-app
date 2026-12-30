import { useRef } from "react";
import type { PointerEvent, MouseEvent } from "react";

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
  const portalRef =
    useRef<HTMLButtonElement>(null);

  const pointerStart = useRef({
    x: 0,
    y: 0,
  });

  const isPressed = useRef(false);

  const hasDragged = useRef(false);


   const updateDot = (
  event: PointerEvent<HTMLButtonElement>
) => {
  const portal = event.currentTarget;
  const bounds = portal.getBoundingClientRect();

  let x =
    event.clientX - pointerStart.current.x;

  let y =
    event.clientY - pointerStart.current.y;

  const maxDistance = bounds.width * 0.38;

  const distance = Math.hypot(x, y);

  if (distance > maxDistance) {
    const ratio = maxDistance / distance;

    x *= ratio;
    y *= ratio;
  }

  portal.style.setProperty(
    "--dot-x",
    `${x}px`
  );

  portal.style.setProperty(
    "--dot-y",
    `${y}px`
  );
};

  const centerDot = (
    portal: HTMLButtonElement
  ) => {
    portal.style.setProperty(
      "--dot-x",
      "0px"
    );

    portal.style.setProperty(
      "--dot-y",
      "0px"
    );
  };
const handlePointerDown = (
  event: PointerEvent<HTMLButtonElement>
) => {
  if (event.button !== 0) return;

  pointerStart.current = {
    x: event.clientX,
    y: event.clientY,
  };

  isPressed.current = true;
  hasDragged.current = false;

  event.currentTarget.setPointerCapture(
    event.pointerId
  );
};

const handlePointerMove = (
  event: PointerEvent<HTMLButtonElement>
) => {
  // Never move on normal hover
  if (!isPressed.current) return;

  const dx =
    event.clientX - pointerStart.current.x;

  const dy =
    event.clientY - pointerStart.current.y;

  // Ignore tiny accidental movements
  if (!hasDragged.current) {
    if (Math.hypot(dx, dy) < 8) return;

    hasDragged.current = true;
  }

  updateDot(event);
};

  const handlePointerUp = (
    event: PointerEvent<HTMLButtonElement>
  ) => {
    isPressed.current = false;

    if (
      event.currentTarget.hasPointerCapture(
        event.pointerId
      )
    ) {
      event.currentTarget.releasePointerCapture(
        event.pointerId
      );
    }

    if (
      event.pointerType === "touch" ||
      hasDragged.current
    ) {
      centerDot(event.currentTarget);
    }
  };

  const handlePointerLeave = (
    event: PointerEvent<HTMLButtonElement>
  ) => {
    if (isPressed.current) return;

    centerDot(event.currentTarget);
  };

  const handlePointerCancel = (
    event: PointerEvent<HTMLButtonElement>
  ) => {
    isPressed.current = false;

    hasDragged.current = true;

    centerDot(event.currentTarget);
  };

  const handlePortalClick = (
    event: MouseEvent<HTMLButtonElement>
  ) => {
    // detail === 0 means keyboard activation

    if (event.detail === 0) {
      onSurprise();
      return;
    }

    if (hasDragged.current) {
      hasDragged.current = false;
      return;
    }

    onSurprise();
  };

  return (
    <section
      className="hero"
      aria-label="Curio introduction"
    >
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

        <div className="hero-actions">
          <button
            type="button"
            className="surprise-btn"
            onClick={onSurprise}
          >
            Surprise me

            <span aria-hidden="true">
              ↗
            </span>
          </button>

          <button
            type="button"
            className="hero-mystery-btn"
            onClick={onMystery}
          >
            <span aria-hidden="true">
              ?
            </span>

            Mystery Mode
          </button>
        </div>

        <div className="hero-stats">
          <div>
            <strong>
              {String(topicCount).padStart(
                2,
                "0"
              )}
            </strong>

            <span>
              ideas to discover
            </span>
          </div>

          <div
            className="stats-divider"
            aria-hidden="true"
          />

          <div>
            <strong>
              {String(categoryCount).padStart(
                2,
                "0"
              )}
            </strong>

            <span>
              different rabbit holes
            </span>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}

      <div className="hero-visual">

        <div className="orbit orbit-one" />

        <div className="orbit orbit-two" />

        <div className="orbit orbit-three" />

        {/* INTERACTIVE PORTAL */}

        <button
          ref={portalRef}
          type="button"
          className="rabbit-hole"
          aria-label="Discover a random topic"
          draggable={false}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerLeave}
          onPointerCancel={handlePointerCancel}
          onClick={handlePortalClick}
        >
          <span className="rabbit-ring ring-1" />

          <span className="rabbit-ring ring-2" />

          <span className="rabbit-ring ring-3" />

          <span className="rabbit-ring ring-4" />

          <span className="rabbit-ring ring-5" />

          <span className="rabbit-ring ring-6" />

          <span className="rabbit-ring ring-7" />

          <span className="rabbit-core" />

          <span className="rabbit-tooltip">
            ENTER THE UNKNOWN ↗
          </span>
        </button>

        {/* FLOATING ELEMENTS */}

        <span
          className="orbit-star star-one"
          aria-hidden="true"
        >
          ✳
        </span>

        <span
          className="orbit-star star-two"
          aria-hidden="true"
        >
          ✦
        </span>

        <span
          className="orbit-star star-three"
          aria-hidden="true"
        >
          +
        </span>

        <span className="visual-caption">
          THE UNKNOWN IS A GOOD PLACE TO START.
        </span>
      </div>
    </section>
  );
}

export default Hero;