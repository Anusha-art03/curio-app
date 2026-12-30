import {
  useCallback,
  useEffect,
  useId,
  useState,
} from "react";

import CuriosityTimer from "./CuriosityTimer";

import type {
  Topic,
  Category,
} from "../types/topic";

import {
  createTopicLinks,
} from "../lib/topicLinks";

import "../styles/TopicCard.css";

type TopicCardProps = {
  topic: Topic;
  category?: Category;
  isSaved: boolean;
  mysteryMode?: boolean;
  onSave: () => void;
  onNext: () => void;
  onClose: () => void;
};

function readStorage(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(
  key: string,
  value: string
) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function TopicCard({
  topic,
  category,
  isSaved,
  mysteryMode = false,
  onSave,
  onNext,
  onClose,
}: TopicCardProps) {
  const inputId = useId();

  const notesKey =
    `curio-notes-${topic.id}`;

  const unlockedKey =
    `curio-unlocked-${topic.id}`;

  const [revealed, setRevealed] =
    useState(!mysteryMode);

  const [notesUnlocked, setNotesUnlocked] =
    useState(
      () => readStorage(unlockedKey) === "true"
    );

  const [notes, setNotes] =
    useState(
      () => readStorage(notesKey) ?? ""
    );

  const [saveStatus, setSaveStatus] =
    useState<"idle" | "saved" | "error">(
      "idle"
    );

  const links = createTopicLinks(
    topic.title,
    topic.query
  );

  const accent =
    category?.color ?? "#c8f36a";

  useEffect(() => {
    setRevealed(!mysteryMode);

    setNotesUnlocked(
      readStorage(unlockedKey) === "true"
    );

    setNotes(
      readStorage(notesKey) ?? ""
    );

    setSaveStatus("idle");
  }, [
    topic.id,
    mysteryMode,
    notesKey,
    unlockedKey,
  ]);

  const unlockNotes = useCallback(() => {
    setNotesUnlocked(true);

    writeStorage(unlockedKey, "true");
  }, [unlockedKey]);

  function saveNotes() {
    if (!notes.trim()) return;

    const success = writeStorage(
      notesKey,
      notes
    );

    setSaveStatus(
      success ? "saved" : "error"
    );
  }

  return (
    <section
      className={`topic-card ${
        mysteryMode ? "is-mystery" : ""
      }`}
      aria-label="Topic discovery"
    >
      <div
        className="topic-card-accent"
        style={{ background: accent }}
        aria-hidden="true"
      />

      <header className="topic-card-top">
        <div className="topic-top-left">
          <span
            className="topic-category"
            style={{ color: accent }}
          >
            <span className="topic-dot" />

            {mysteryMode && !revealed
              ? "MYSTERY MODE"
              : category?.name ??
                topic.category}
          </span>

          <span className="topic-live">
            <span />
            DISCOVERY SESSION
          </span>
        </div>

        <button
          type="button"
          className="topic-close"
          onClick={onClose}
          aria-label="Close topic"
        >
          ×
        </button>
      </header>

      <div className="topic-card-body">
        <div className="topic-main">

          <div className="topic-editorial">
            <span className="topic-eyebrow">
              {mysteryMode && !revealed
                ? "01 / THE UNKNOWN"
                : "THE RABBIT HOLE /"}
            </span>

            <span
              className="topic-editorial-line"
              aria-hidden="true"
            />
          </div>

          <h2 key={revealed ? topic.id : "hidden"}>
            {revealed
              ? topic.title
              : "Can you figure it out?"}
          </h2>

          <p className="topic-hook">
            {topic.hook}
          </p>

          {mysteryMode && !revealed && (
            <div className="topic-mystery-box">
              <span className="topic-mystery-mark">
                ?
              </span>

              <span>
                One clue.
                <br />
                Endless possibilities.
              </span>
            </div>
          )}

          {mysteryMode && !revealed && (
            <button
              type="button"
              className="topic-next topic-reveal"
              onClick={() => setRevealed(true)}
            >
              Reveal the mystery

              <span aria-hidden="true">
                ↗
              </span>
            </button>
          )}

          {revealed && (
            <>
              <div className="topic-timer-shell">
                <CuriosityTimer
                  key={topic.id}
                  onComplete={unlockNotes}
                />
              </div>

              {notesUnlocked && (
                <section className="curio-notes">
                  <div className="curio-notes-header">
                    <span className="curio-notes-icon">
                      ✦
                    </span>

                    <span>
                      CURIOSITY UNLOCKED
                    </span>

                    <span className="curio-notes-number">
                      01 / NOTES
                    </span>
                  </div>

                  <h3>
                    What did you discover?
                  </h3>

                  <p>
                    Write down the key points you
                    learned. Keep it short.
                    Make it yours.
                  </p>

                  <label
                    htmlFor={inputId}
                    className="curio-notes-label"
                  >
                    YOUR KEY TAKEAWAYS
                  </label>

                  <textarea
                    id={inputId}
                    value={notes}
                    onChange={(e) => {
                      setNotes(e.target.value);
                      setSaveStatus("idle");
                    }}
                    placeholder={
                      "Something interesting I learned...\n\n•\n•\n•"
                    }
                    rows={6}
                  />

                  <div className="curio-notes-footer">
                    <span
                      className="curio-notes-status"
                      aria-live="polite"
                    >
                      {saveStatus === "saved"
                        ? "✓ Saved on this device"
                        : saveStatus === "error"
                        ? "Couldn't save. Try again."
                        : notes.trim()
                        ? "Ready to save"
                        : "YOUR PERSONAL NOTES"}
                    </span>

                    <button
                      type="button"
                      className="curio-notes-save"
                      onClick={saveNotes}
                      disabled={!notes.trim()}
                    >
                      {saveStatus === "saved"
                        ? "Saved ✓"
                        : "Save notes ↗"}
                    </button>
                  </div>
                </section>
              )}

              <div className="topic-actions">
                <button
                  type="button"
                  className={`topic-save ${
                    isSaved ? "is-saved" : ""
                  }`}
                  onClick={onSave}
                  aria-pressed={isSaved}
                >
                  <span aria-hidden="true">
                    {isSaved ? "✓" : "＋"}
                  </span>

                  {isSaved
                    ? "Saved"
                    : "Save topic"}
                </button>

                <button
                  type="button"
                  className="topic-next"
                  onClick={onNext}
                >
                  {mysteryMode
                    ? "Next mystery"
                    : "Next topic"}

                  <span aria-hidden="true">
                    ↗
                  </span>
                </button>
              </div>
            </>
          )}

          {mysteryMode && !revealed && (
            <div className="topic-actions">
              <button
                type="button"
                className="topic-save"
                onClick={onNext}
              >
                Skip mystery →
              </button>
            </div>
          )}
        </div>

        {revealed && (
          <aside className="topic-resources">
            <div className="topic-resources-heading">
              <div>
                <span className="topic-resources-kicker">
                  THE INTERNET IS YOUR LIBRARY
                </span>

                <h3>
                  Go deeper<span>.</span>
                </h3>
              </div>

              <span className="topic-resource-count">
                01 —{" "}
                {String(links.length)
                  .padStart(2, "0")}
              </span>
            </div>

            <p className="topic-resources-intro">
              Follow your curiosity.
              See where it takes you.
            </p>

            <div className="topic-resource-list">
              {links.map((link, index) => (
                <a
                  className="topic-resource"
                  key={`${link.title}-${index}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="topic-resource-number">
                    {String(index + 1)
                      .padStart(2, "0")}
                  </span>

                  <div className="topic-resource-content">
                    <h4>{link.title}</h4>
                    <p>{link.description}</p>
                  </div>

                  <span className="topic-resource-arrow">
                    ↗
                  </span>
                </a>
              ))}
            </div>

            <div className="topic-resources-footer">
              <span className="topic-resources-footer-dot" />
              THE BEST QUESTIONS LEAD TO MORE QUESTIONS.
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}

export default TopicCard;