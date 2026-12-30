import {
  useEffect,
  useRef,
  useState,
} from "react";

import "../styles/CuriosityTimer.css";

const MODES = [
  { label: "1 MIN", value: 60 },
  { label: "3 MIN", value: 180 },
  { label: "5 MIN", value: 300 },
  { label: "10 MIN", value: 600 },
  { label: "∞", value: 0 },
];

type CuriosityTimerProps = {
  onComplete: () => void;
};

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remaining
  ).padStart(2, "0")}`;
}

function CuriosityTimer({
  onComplete,
}: CuriosityTimerProps) {
  const [duration, setDuration] = useState(300);
  const [remaining, setRemaining] = useState(300);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);

  const deadline = useRef<number | null>(null);
  const infiniteStart = useRef<number | null>(null);

  const radius = 42;
  const circumference = 2 * Math.PI * radius;

  const progress =
    duration === 0
      ? 1
      : Math.max(0, remaining / duration);

  const offset =
    circumference * (1 - progress);

  function selectMode(value: number) {
    setDuration(value);
    setRemaining(value);
    setRunning(false);
    setFinished(false);

    deadline.current = null;
    infiniteStart.current = null;
  }

  function start() {
    const timeLeft = finished
      ? duration
      : remaining;

    if (finished) {
      setRemaining(duration);
      setFinished(false);
    }

    if (duration === 0) {
      infiniteStart.current =
        Date.now() - timeLeft * 1000;
    } else {
      deadline.current =
        Date.now() + timeLeft * 1000;
    }

    setRunning(true);
  }

  function pause() {
    if (duration === 0) {
      if (infiniteStart.current !== null) {
        setRemaining(
          Math.floor(
            (Date.now() -
              infiniteStart.current) / 1000
          )
        );
      }

      infiniteStart.current = null;
    } else if (deadline.current !== null) {
      setRemaining(
        Math.max(
          0,
          Math.ceil(
            (deadline.current -
              Date.now()) / 1000
          )
        )
      );

      deadline.current = null;
    }

    setRunning(false);
  }

  function reset() {
    deadline.current = null;
    infiniteStart.current = null;

    setRemaining(duration);
    setRunning(false);
    setFinished(false);
  }

  function completeSession() {
    if (finished) return;

    deadline.current = null;
    infiniteStart.current = null;

    setRunning(false);
    setFinished(true);
  }

  useEffect(() => {
    if (!running) return;

    const interval = window.setInterval(() => {
      if (duration === 0) {
        if (infiniteStart.current === null) return;

        setRemaining(
          Math.floor(
            (Date.now() -
              infiniteStart.current) / 1000
          )
        );

        return;
      }

      if (deadline.current === null) return;

      const secondsLeft = Math.max(
        0,
        Math.ceil(
          (deadline.current -
            Date.now()) / 1000
        )
      );

      setRemaining(secondsLeft);

      if (secondsLeft === 0) {
        deadline.current = null;
        setRunning(false);
        setFinished(true);
      }
    }, 100);

    return () => {
      window.clearInterval(interval);
    };
  }, [running, duration]);

  useEffect(() => {
    if (finished) {
      onComplete();
    }
  }, [finished, onComplete]);

  return (
    <section className="curio-timer">
      <div className="curio-timer-top">
        <div className="curio-timer-heading">
          <span className="curio-timer-icon">
            ◷
          </span>

          <span>TIME TO EXPLORE</span>
        </div>

        <span
          className={`curio-timer-status ${
            running ? "is-running" : ""
          } ${finished ? "is-finished" : ""}`}
          aria-live="polite"
        >
          <span className="curio-status-dot" />

          {finished
            ? "SESSION COMPLETE"
            : running
            ? "EXPLORING"
            : remaining !== duration
            ? "PAUSED"
            : "YOUR PACE"}
        </span>
      </div>

      <div className="curio-timer-main">
        <div
          className={`curio-clock ${
            running ? "is-running" : ""
          }`}
        >
          <svg
            viewBox="0 0 100 100"
            className="curio-clock-svg"
            aria-hidden="true"
          >
            <circle
              cx="50"
              cy="50"
              r={radius}
              className="curio-clock-track"
            />

            <circle
              cx="50"
              cy="50"
              r={radius}
              className="curio-clock-progress"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
            />
          </svg>

          <div className="curio-clock-content">
            <strong>{formatTime(remaining)}</strong>

            <span>
              {duration === 0
                ? "NO LIMIT"
                : "MIN : SEC"}
            </span>
          </div>
        </div>

        <div className="curio-timer-right">
          <div
            className="curio-timer-modes"
            aria-label="Timer duration"
          >
            {MODES.map((mode) => (
              <button
                key={mode.value}
                type="button"
                className={
                  duration === mode.value
                    ? "curio-time-mode active"
                    : "curio-time-mode"
                }
                onClick={() =>
                  selectMode(mode.value)
                }
                aria-pressed={
                  duration === mode.value
                }
                aria-label={
                  mode.value === 0
                    ? "Unlimited time"
                    : `${mode.value / 60} minutes`
                }
              >
                {mode.label}
              </button>
            ))}
          </div>

          <div className="curio-timer-controls">
            <button
              type="button"
              className="curio-timer-play"
              onClick={running ? pause : start}
            >
              <span aria-hidden="true">
                {finished
                  ? "↻"
                  : running
                  ? "Ⅱ"
                  : "▶"}
              </span>

              {finished
                ? "Explore again"
                : running
                ? "Pause"
                : remaining !== duration
                ? "Resume"
                : "Start exploring"}
            </button>

            <button
              type="button"
              className="curio-timer-reset"
              onClick={reset}
              aria-label="Reset timer"
              title="Reset timer"
            >
              ↻
            </button>
          </div>

          {duration === 0 &&
            running &&
            !finished && (
              <button
                type="button"
                className="curio-finish-session"
                onClick={completeSession}
              >
                ✓ Finish session
              </button>
            )}

          {finished && (
            <div className="curio-timer-finished">
              <span>✓</span>

              <span>
                Discovery complete.
                Keep following your curiosity.
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default CuriosityTimer;