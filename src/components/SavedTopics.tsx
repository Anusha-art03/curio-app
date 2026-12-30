import type {
  Topic,
  Category,
} from "../types/topic";

import "../styles/SavedTopics.css";

type SavedTopicsProps = {
  topics: Topic[];
  categories: Category[];
  onOpen: (topic: Topic) => void;
  onRemove: (topicId: string) => void;
  onDiscover: () => void;
};

function SavedTopics({
  topics,
  categories,
  onOpen,
  onRemove,
  onDiscover,
}: SavedTopicsProps) {
  return (
    <section className="saved-page">
      <span className="saved-eyebrow">
        YOUR PERSONAL COLLECTION /
      </span>

      <div className="saved-heading">
        <h1>
          Saved<span>.</span>
        </h1>

        <span className="saved-total">
          {String(topics.length).padStart(2, "0")} IDEAS
        </span>
      </div>

      {topics.length === 0 ? (
        <div className="saved-empty">
          <span className="saved-empty-icon">
            ☆
          </span>

          <h2>Nothing here. Yet.</h2>

          <p>
            Save interesting ideas while exploring.
            Your future rabbit holes will live here.
          </p>

          <button onClick={onDiscover}>
            Start discovering ↗
          </button>
        </div>
      ) : (
        <div className="saved-list">
          {topics.map((topic, index) => {
            const category = categories.find(
              (item) => item.id === topic.category
            );

            return (
              <article
                className="saved-item"
                key={topic.id}
              >
                <span className="saved-item-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <button
                  className="saved-item-content"
                  onClick={() => onOpen(topic)}
                >
                  <span
                    style={{
                      color: category?.color ?? "#c8f36a",
                    }}
                  >
                    {category?.name ?? topic.category}
                  </span>

                  <h3>{topic.title}</h3>
                  <p>{topic.hook}</p>
                </button>

                <button
                  className="saved-remove"
                  onClick={() => onRemove(topic.id)}
                  aria-label={`Remove ${topic.title} from saved topics`}
                >
                  ×
                </button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default SavedTopics;