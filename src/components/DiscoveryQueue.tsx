import {
  ArrowUpRight,
  LockKeyhole,
  Sparkles,
} from "lucide-react";

import type {
  Category,
  Topic,
} from "../types/topic";

import "../styles/DiscoveryQueue.css";

type DiscoveryQueueProps = {
  topics: Topic[];
  categories: Category[];

  onOpen: (topic: Topic) => void;
  onSurprise: () => void;
};

function DiscoveryQueue({
  topics,
  categories,
  onOpen,
  onSurprise,
}: DiscoveryQueueProps) {
  return (
    <div className="discovery-queue">

      <header className="queue-header">

        <div>
          <span className="queue-eyebrow">
            THE INBOX
          </span>

          <h2>
            The queue<span>.</span>
          </h2>
        </div>

       

      </header>

      <div className="queue-status">

        <span>
          <i />
          UNREAD FILES
        </span>

        <span>
          READY TO EXPLORE | Scroll down
        </span>

      </div>

      <div className="queue-list">

        {topics.length > 0 ? (

          topics.map((topic, index) => {
            const category =
              categories.find(
                (item) =>
                  item.id === topic.category
              );

            return (
              <article
                className="queue-file"
                key={topic.id}
              >

                <div className="queue-file-meta">

                  <span>
                    FILE / {String(index + 1)
                      .padStart(2, "0")}
                  </span>

                  <span className="queue-unread">
                    ● UNREAD
                  </span>

                </div>

                <span className="queue-category">
                  {category?.name ??
                    topic.category}
                </span>

                <h3>{topic.title}</h3>

                <p>{topic.hook}</p>

                <button
                  className="queue-open"
                  onClick={() =>
                    onOpen(topic)
                  }
                >
                  OPEN FILE
                  <ArrowUpRight size={16} />
                </button>

              </article>
            );
          })

        ) : (

          <div className="queue-empty">

            <span>END OF CURRENT QUEUE</span>

            <h3>
              You've opened every
              available file.
            </h3>

            <p>
              You can still revisit previous
              discoveries or open a surprise.
            </p>

          </div>

        )}

      </div>

      <button
        className="queue-secret"
        onClick={onSurprise}
      >

        <div className="queue-secret-icon">
          <LockKeyhole size={21} />
        </div>

        <div>
          <span>
            <Sparkles size={12} />
            CLASSIFIED / UNKNOWN
          </span>

          <strong>
            Mystery file
          </strong>

          <small>
            Open an unexpected discovery.
          </small>
        </div>

        <ArrowUpRight
          size={20}
          className="queue-secret-arrow"
        />

      </button>

    </div>
  );
}

export default DiscoveryQueue;