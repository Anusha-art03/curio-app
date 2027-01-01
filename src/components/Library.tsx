import { useEffect, useState } from "react";
import type { Topic, Category } from "../types/topic";
import "../styles/Library.css";

type LibraryTab = "saved" | "notes" | "history";

type LibraryProps = {
  initialTab: LibraryTab;
  savedTopics: Topic[];
  historyTopics: Topic[];
  allTopics: Topic[];
  categories: Category[];
  onOpen: (topic: Topic) => void;
  onRemove: (topicId: string) => void;
  onDiscover: () => void;
};

type Note = {
  topic: Topic;
  content: string;
};

function getNotes(topics: Topic[]): Note[] {
  try {
    return topics.flatMap((topic) => {
      const content = localStorage.getItem(
        `curio-notes-${topic.id}`
      );

      return content?.trim()
        ? [{ topic, content }]
        : [];
    });
  } catch {
    return [];
  }
}

function Library({
  savedTopics,
  historyTopics,
  allTopics,
  categories,
  onOpen,
  onRemove,
  onDiscover,
  initialTab,
}: LibraryProps) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [editingId, setEditingId] =
    useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [storageError, setStorageError] =
    useState(false);

  useEffect(() => {
    setNotes(getNotes(allTopics));
  }, [allTopics]);

  function getCategoryName(categoryId: string) {
    return (
      categories.find(
        (category) => category.id === categoryId
      )?.name || categoryId
    );
  }

  function handleCardKeyDown(
    event: React.KeyboardEvent<HTMLElement>,
    topic: Topic
  ) {
    if (
      event.target !== event.currentTarget
    ) {
      return;
    }

    if (
      event.key === "Enter" ||
      event.key === " "
    ) {
      event.preventDefault();
      onOpen(topic);
    }
  }

  function editNote(note: Note) {
    setEditingId(note.topic.id);
    setDraft(note.content);
    setStorageError(false);
  }

  function saveNote(note: Note) {
    if (!draft.trim()) return;

    try {
      localStorage.setItem(
        `curio-notes-${note.topic.id}`,
        draft
      );

      setNotes((previous) =>
        previous.map((item) =>
          item.topic.id === note.topic.id
            ? { ...item, content: draft }
            : item
        )
      );

      window.dispatchEvent(new Event("curio-notes-changed"));

      setEditingId(null);
      setDraft("");
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }

  function deleteNote(topicId: string) {
    if (!window.confirm("Delete this note?")) return;

    try {
      localStorage.removeItem(
        `curio-notes-${topicId}`
      );

      setNotes((previous) =>
        previous.filter(
          (note) => note.topic.id !== topicId
        )
      );

      window.dispatchEvent(new Event("curio-notes-changed"));

      setEditingId(null);
      setDraft("");
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }

  return (
    <section className="library">
      <div className="library-header">
        <span className="library-eyebrow">
          02 / YOUR PERSONAL ARCHIVE
        </span>

        <h1>
          Curiosity,<br />
          collected<span>.</span>
        </h1>

        <p>
          Everything you discover,
          save and learn along the way.
        </p>
      </div>

      {/* SAVED TOPICS */}
      {initialTab === "saved" && (
        <div className="library-content">
          <div className="library-content-heading">
            <h2>Saved discoveries.</h2>
            <span>{savedTopics.length} TOPICS</span>
          </div>

          {savedTopics.length === 0 ? (
            <div className="library-empty">
              <span>01 / EMPTY ARCHIVE</span>
              <h3>Nothing saved yet.</h3>
              <p>
                Bookmark ideas you want
                to return to later.
              </p>
              <button type="button" onClick={onDiscover}>
                Explore topics →
              </button>
            </div>
          ) : (
            <div className="library-grid">
              {savedTopics.map((topic) => (
                <article
                  className="library-card"
                  key={topic.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => onOpen(topic)}
                  onKeyDown={(event) =>
                    handleCardKeyDown(event, topic)
                  }
                >
                  <div className="library-card-top">
                    <span>
                      {getCategoryName(topic.category)}
                    </span>

                    <button
                      type="button"
                      className="library-remove"
                      onClick={(event) => {
                        event.stopPropagation();
                        onRemove(topic.id);
                      }}
                      aria-label="Remove topic"
                    >
                      ×
                    </button>
                  </div>

                  <h3>{topic.title}</h3>

                  <button
                    type="button"
                    className="library-card-action"
                    onClick={(event) => {
                      event.stopPropagation();
                      onOpen(topic);
                    }}
                  >
                    Revisit topic →
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* MY NOTES */}
      {initialTab === "notes" && (
        <div className="library-content">
          <div className="library-content-heading">
            <h2>Thoughts worth keeping.</h2>
            <span>{notes.length} NOTES</span>
          </div>

          {storageError && (
            <p className="library-notes-error" role="alert">
              Couldn't update notes. Try again.
            </p>
          )}

          {notes.length === 0 ? (
            <div className="library-empty">
              <span>02 / FIELD NOTES</span>
              <h3>Your notes belong here.</h3>
              <p>
                Explore a topic and save
                your personal takeaways.
              </p>
              <button type="button" onClick={onDiscover}>
                Discover something →
              </button>
            </div>
          ) : (
            <div className="library-notes-grid">
              {notes.map((note) => {
                const isEditing =
                  editingId === note.topic.id;

                return (
                  <article
                    className={`library-note-card ${
                      isEditing
                        ? "is-editing"
                        : "library-note-card-clickable"
                    }`}
                    key={note.topic.id}
                    role={isEditing ? undefined : "button"}
                    tabIndex={isEditing ? undefined : 0}
                    onClick={
                      isEditing
                        ? undefined
                        : () => onOpen(note.topic)
                    }
                    onKeyDown={
                      isEditing
                        ? undefined
                        : (event) =>
                            handleCardKeyDown(
                              event,
                              note.topic
                            )
                    }
                  >
                    <div className="library-note-top">
                      <span>
                        {getCategoryName(
                          note.topic.category
                        )}
                      </span>
                      <span>✦ FIELD NOTE</span>
                    </div>

                    <h3>{note.topic.title}</h3>

                    {isEditing ? (
                      <>
                        <textarea
                          className="library-note-editor"
                          value={draft}
                          onChange={(event) =>
                            setDraft(event.target.value)
                          }
                          rows={6}
                        />

                        <div className="library-note-actions">
                          <button
                            type="button"
                            className="library-note-primary"
                            disabled={!draft.trim()}
                            onClick={() => saveNote(note)}
                          >
                            Save changes ✓
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setEditingId(null);
                              setDraft("");
                              setStorageError(false);
                            }}
                          >
                            Cancel
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <p className="library-note-text">
                          {note.content}
                        </p>

                        <div className="library-note-actions">
                          <button
                            type="button"
                            className="library-note-primary"
                            onClick={(event) => {
                              event.stopPropagation();
                              onOpen(note.topic);
                            }}
                          >
                            Open topic →
                          </button>

                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              editNote(note);
                            }}
                          >
                            Edit note ↗
                          </button>

                          <button
                            type="button"
                            className="library-note-delete"
                            onClick={(event) => {
                              event.stopPropagation();
                              deleteNote(note.topic.id);
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* HISTORY */}
      {initialTab === "history" && (
        <div className="library-content">
          <div className="library-content-heading">
            <h2>Down the rabbit hole.</h2>
            <span>{historyTopics.length} TOPICS</span>
          </div>

          {historyTopics.length === 0 ? (
            <div className="library-empty">
              <span>03 / NO HISTORY</span>
              <h3>The journey begins here.</h3>
              <p>
                Your explored topics
                will appear here.
              </p>
              <button type="button" onClick={onDiscover}>
                Start discovering →
              </button>
            </div>
          ) : (
            <div className="library-grid">
              {historyTopics.map((topic) => (
                <article
                  className="library-card"
                  key={topic.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => onOpen(topic)}
                  onKeyDown={(event) =>
                    handleCardKeyDown(event, topic)
                  }
                >
                  <div className="library-card-top">
                    <span>
                      {getCategoryName(topic.category)}
                    </span>
                    <span>EXPLORED</span>
                  </div>

                  <h3>{topic.title}</h3>

                  <button
                    type="button"
                    className="library-card-action"
                    onClick={(event) => {
                      event.stopPropagation();
                      onOpen(topic);
                    }}
                  >
                    Explore again →
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default Library;
