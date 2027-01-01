import { useEffect, useState } from "react";
import {
  rabbitHoles,
  secretDrop,
  type RabbitHole,
} from "../data/rabbitHoles";

import "../styles/CurioClub.css";

export default function CurioClub() {
  const [activeHole, setActiveHole] =
    useState<RabbitHole | null>(null);

  const [currentStep, setCurrentStep] = useState(0);

  const [completed, setCompleted] = useState<string[]>(() => {
    try {
      return JSON.parse(
        localStorage.getItem("curio-club-completed") || "[]"
      );
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "curio-club-completed",
      JSON.stringify(completed)
    );
  }, [completed]);

  const closeHole = () => {
    setActiveHole(null);
    setCurrentStep(0);
  };

  useEffect(() => {
    if (!activeHole) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveHole(null);
        setCurrentStep(0);
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeHole]);

  const openHole = (hole: RabbitHole) => {
    setCurrentStep(0);
    setActiveHole(hole);
  };

  const nextStep = () => {
    if (!activeHole) return;

    if (currentStep < activeHole.steps.length - 1) {
      setCurrentStep((previous) => previous + 1);
      return;
    }

    setCompleted((previous) => {
      if (previous.includes(activeHole.id)) {
        return previous;
      }

      return [...previous, activeHole.id];
    });

    closeHole();
  };

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep((previous) => previous - 1);
    }
  };

  return (
    <section className="curio-club">
      <div className="club-header">
        <div>
          <p className="club-kicker">
            THE CURIOUS GO DEEPER
          </p>

          <h2>
            CURIO <span>CLUB.</span>
          </h2>

          <p className="club-description">
            One question leads to another.
            Follow the trail and discover something
            you didn't know you needed to know.
          </p>
        </div>

        <div className="club-counter">
          <span>YOUR EXPLORATION</span>

          <strong>
            {completed.length}
            <small>
              {" "} / {rabbitHoles.length + 1}
            </small>
          </strong>

          <span>TRAILS COMPLETED</span>
        </div>
      </div>

      <div className="rabbit-grid">
        {rabbitHoles.map((hole, index) => {
          const isCompleted =
            completed.includes(hole.id);

          return (
            <button
              type="button"
              className="rabbit-card"
              key={hole.id}
              onClick={() => openHole(hole)}
            >
              <div className="rabbit-card-top">
                <span className="rabbit-index">
                  FIELD NOTE / 0{index + 1}
                </span>

                <span className="rabbit-arrow">
                  ↗
                </span>
              </div>

              <div className="rabbit-symbol">
                {hole.symbol}
              </div>

              <span className="rabbit-category">
                {hole.category}
              </span>

              <h3>{hole.title}</h3>

              <p>{hole.description}</p>

              <div className="rabbit-card-bottom">
                <span>
                  {hole.steps.length} DISCOVERIES
                </span>

                <span>
                  {isCompleted
                    ? "REPLAY ↻"
                    : "EXPLORE →"}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className="secret-drop"
        onClick={() => openHole(secretDrop)}
      >
        <div>
          <span className="secret-label">
            ◆ THE SECRET DROP
          </span>

          <h3>{secretDrop.title}</h3>

          <p>{secretDrop.description}</p>
        </div>

        <span className="secret-arrow">↗</span>
      </button>

      {activeHole && (
        <div
          className="rabbit-overlay"
          onClick={closeHole}
        >
          <div
            className="rabbit-modal"
            role="dialog"
            aria-modal="true"
            aria-label={activeHole.title}
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="rabbit-modal-top">
              <span>
                CURIO CLUB / {activeHole.category}
              </span>

              <button
                type="button"
                className="rabbit-close"
                aria-label="Close rabbit hole"
                onClick={closeHole}
              >
                ✕
              </button>
            </div>

            <div className="rabbit-progress">
              {activeHole.steps.map((_, index) => (
                <div
                  key={index}
                  className={
                    index <= currentStep
                      ? "rabbit-progress-item active"
                      : "rabbit-progress-item"
                  }
                />
              ))}
            </div>

            <div
              className="rabbit-step"
              key={currentStep}
            >
              <span className="rabbit-step-number">
                DISCOVERY / 0{currentStep + 1}
              </span>

              <h2>
                {activeHole.steps[currentStep].question}
              </h2>

              <p className="rabbit-hook">
                {activeHole.steps[currentStep].hook}
              </p>

              <div className="rabbit-explanation">
                <span>THE INVESTIGATION</span>

                <p>
                  {activeHole.steps[currentStep].explanation}
                </p>
              </div>

              <div className="rabbit-finding">
                <span>THE FINDING</span>

                <p>
                  {activeHole.steps[currentStep].finding}
                </p>
              </div>

              <a
                className="rabbit-source"
                href={activeHole.steps[currentStep].sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                SOURCE:{" "}
                {activeHole.steps[currentStep].source} ↗
              </a>

              {activeHole.steps[currentStep].nextQuestion && (
                <p className="rabbit-next-question">
                  BUT THEN...
                  <br />
                  {activeHole.steps[currentStep].nextQuestion}
                </p>
              )}
            </div>

            <div className="rabbit-controls">
              <button
                type="button"
                className="rabbit-back"
                disabled={currentStep === 0}
                onClick={previousStep}
              >
                ← BACK
              </button>

              <span>
                {currentStep + 1} / {activeHole.steps.length}
              </span>

              <button
                type="button"
                className="rabbit-next"
                onClick={nextStep}
              >
                {currentStep === activeHole.steps.length - 1
                  ? "COMPLETE ✓"
                  : "GO DEEPER →"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}