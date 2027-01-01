import {
  Activity,
  ArrowUpRight,
  Bookmark,
  FileText,
  Flame,
  Radio,
} from "lucide-react";

import type {
  Category,
} from "../types/topic";

import "../styles/ExplorerPanel.css";

type ExplorerPanelProps = {
  streak: number;
  exploredCount: number;
  savedCount: number;
  notesCount: number;
  categories: Category[];
  activeCategory?: string;

  onExplore: (
    categoryId?: string,
    mystery?: boolean
  ) => void;

  onLibrary: (
    tab?: "saved" | "notes" | "history"
  ) => void;
};

function ExplorerPanel({
  streak,
  exploredCount,
  savedCount,
  notesCount,
  categories,
  activeCategory,
  onExplore,
  onLibrary,
}: ExplorerPanelProps) {
  return (
    <div className="explorer-panel">

      <header className="explorer-header">

        <div>
          <span className="explorer-eyebrow">
           THE EXPLORER
          </span>

          <h2>
            Your desk<span>.</span>
          </h2>
        </div>

        <Radio
          size={18}
          className="explorer-radio"
        />

      </header>

      <section className="explorer-streak">

        <div className="explorer-streak-top">
          <span>
            <Flame size={15} />
            CURIOSITY STREAK
          </span>

          <span className="explorer-status">
            TRACKING
          </span>
        </div>

        <div className="explorer-streak-number">
          {String(streak).padStart(2, "0")}
          <span>DAYS</span>
        </div>

        <p>
          {streak > 0
            ? "Keep the questions alive."
            : "Every investigation begins somewhere."}
        </p>

        <div className="explorer-streak-track">
          {Array.from(
            { length: 7 },
            (_, index) => (
              <span
                key={index}
                className={
                  index <
                  Math.min(streak, 7)
                    ? "filled"
                    : ""
                }
              />
            )
          )}
        </div>

      </section>

      <section className="explorer-stats">

        <button
          onClick={() =>
            onLibrary("history")
          }
        >
          <Activity size={17} />

          <span>EXPLORED</span>

          <strong>
            {String(exploredCount)
              .padStart(2, "0")}
          </strong>

          <ArrowUpRight size={14} />
        </button>

        <button
          onClick={() =>
            onLibrary("saved")
          }
        >
          <Bookmark size={17} />

          <span>SAVED FILES</span>

          <strong>
            {String(savedCount)
              .padStart(2, "0")}
          </strong>

          <ArrowUpRight size={14} />
        </button>

        <button
          onClick={() =>
            onLibrary("notes")
          }
        >
          <FileText size={17} />

          <span>FIELD NOTES</span>

          <strong>
            {String(notesCount)
              .padStart(2, "0")}
          </strong>

          <ArrowUpRight size={14} />
        </button>

      </section>

      <section className="explorer-trails">

        <div className="explorer-section-title">

          <span>CURIOSITY TRAILS</span>

          <span>
            {String(categories.length)
              .padStart(2, "0")}
          </span>

        </div>

        <div className="explorer-trail-list">

          {categories.map(
            (category, index) => (
              <button
                key={category.id}
                className={
                  activeCategory ===
                  category.id
                    ? "active"
                    : ""
                }
                onClick={() =>
                  onExplore(category.id)
                }
              >

                <span className="trail-index">
                  {String(index + 1)
                    .padStart(2, "0")}
                </span>

                <span className="trail-name">
                  {category.name}
                </span>

                <ArrowUpRight size={14} />

              </button>
            )
          )}

        </div>

      </section>

      <div className="explorer-field-note">

        <span>◉ FIELD OBJECTIVE</span>

        <p>
          Find something today that
          makes you question what
          you already know.
        </p>

        <small>
          THE UNKNOWN IS WORTH
          INVESTIGATING.
        </small>

      </div>

    </div>
  );
}

export default ExplorerPanel;