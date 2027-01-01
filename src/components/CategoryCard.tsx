import type { CSSProperties } from "react";
import type { Category } from "../types/topic";

import "../styles/CategoryCard.css";

type CategoryCardProps = {
  category: Category;
  index: number;
  onExplore: (categoryId: string) => void;
};

function CategoryCard({
  category,
  index,
  onExplore,
}: CategoryCardProps) {
  const number = String(index + 1).padStart(
    2,
    "0"
  );

  return (
    <button
      type="button"
      className="category-card"
      onClick={() => onExplore(category.id)}
      aria-label={`Explore ${category.name}`}
      style={
        {
          "--category-color":
            category.color || "#FF5500",
          "--card-index": index,
        } as CSSProperties
      }
    >
      {/* Decorative background */}

      <span
        className="category-watermark"
        aria-hidden="true"
      >
        {number}
      </span>

      <span
        className="category-decoration"
        aria-hidden="true"
      />

      {/* Top */}

      <div className="category-card-top">
        <div className="category-index-group">
          <span className="category-dot" />

          <span className="category-index">
            {number}
          </span>
        </div>

        <span
          className="category-arrow"
          aria-hidden="true"
        >
          ↗
        </span>
      </div>

      {/* Content */}

      <div className="category-card-content">
        <span className="category-label">
          THE UNKNOWN / {number}
        </span>

        <h3>{category.name}</h3>

        <p>{category.description}</p>
      </div>

      {/* Bottom */}

      <div className="category-card-bottom">
        <span className="category-explore">
          EXPLORE{" "}

          <span aria-hidden="true">
            →
          </span>
        </span>
      </div>
    </button>
  );
}

export default CategoryCard;