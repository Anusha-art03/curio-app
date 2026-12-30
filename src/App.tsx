import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategoryCard from "./components/CategoryCard";
import TopicCard from "./components/TopicCard";
import Library from "./components/Library";
import Profile from "./components/Profile";

import { categories } from "./data/categories";
import { topics } from "./data/topics";

import {
  getRandomTopic,
  updateHistory,
} from "./lib/randomTopic";

import {
  getSavedTopics,
  saveTopics,
  getTopicHistory,
  saveTopicHistory,
} from "./lib/storage";

import {
  getActivityDates,
  recordActivity,
  calculateStreak,
} from "./lib/activityStorage";

import {
  calculateProfileStats,
} from "./lib/profileStats";

import type { Topic } from "./types/topic";

import "./App.css";

type Page = "discover" | "library" | "profile";

type LibraryTab =
  | "saved"
  | "notes"
  | "history";

function getNotesCount() {
  return topics.filter((topic) =>
    localStorage
      .getItem(`curio-notes-${topic.id}`)
      ?.trim()
  ).length;
}

function App() {
  const [page, setPage] =
    useState<Page>("discover");

  const [libraryTab, setLibraryTab] =
    useState<LibraryTab>("saved");

  const [notesCount, setNotesCount] =
    useState(getNotesCount);

  const [activityDates, setActivityDates] =
    useState<string[]>(getActivityDates);

  const [currentTopic, setCurrentTopic] =
    useState<Topic | null>(null);

  const [mysteryMode, setMysteryMode] =
    useState(false);

  const [activeCategory, setActiveCategory] =
    useState<string | undefined>();

  const [savedIds, setSavedIds] =
    useState<string[]>(getSavedTopics);

  const [history, setHistory] =
    useState<string[]>(getTopicHistory);

  // Sync notes count and activity

  useEffect(() => {
    function refreshNotesCount() {
      setNotesCount(getNotesCount());
    }

    function handleNotesChanged() {
      refreshNotesCount();
      setActivityDates(recordActivity());
    }

    function handleStorage() {
      refreshNotesCount();
      setActivityDates(getActivityDates());
    }

    window.addEventListener(
      "curio-notes-changed",
      handleNotesChanged
    );

    window.addEventListener(
      "storage",
      handleStorage
    );

    return () => {
      window.removeEventListener(
        "curio-notes-changed",
        handleNotesChanged
      );

      window.removeEventListener(
        "storage",
        handleStorage
      );
    };
  }, []);

  // Lock background scrolling + ESC

  useEffect(() => {
    if (!currentTopic) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setCurrentTopic(null);
        setActiveCategory(undefined);
        setMysteryMode(false);
      }
    }

    window.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [currentTopic]);

  function closeTopic() {
    setCurrentTopic(null);
    setActiveCategory(undefined);
    setMysteryMode(false);
  }

  function openDiscover() {
    setPage("discover");
    closeTopic();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function openLibrary(
    tab: LibraryTab = "saved"
  ) {
    setLibraryTab(tab);
    setPage("library");

    closeTopic();
    setNotesCount(getNotesCount());

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function openProfile() {
    setPage("profile");
    closeTopic();

    setNotesCount(getNotesCount());
    setActivityDates(getActivityDates());

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function showTopic(
    topic: Topic,
    categoryId?: string,
    mystery = false
  ) {
    const newHistory = updateHistory(
      history,
      topic.id
    );

    setHistory(newHistory);
    saveTopicHistory(newHistory);

    setActivityDates(recordActivity());

    setActiveCategory(categoryId);
    setMysteryMode(mystery);
    setCurrentTopic(topic);
  }

  function discoverTopic(
    categoryId?: string,
    mystery = false
  ) {
    const topic = getRandomTopic(
      topics,
      categoryId,
      history
    );

    if (!topic) return;

    showTopic(topic, categoryId, mystery);
  }

  function nextTopic() {
    discoverTopic(
      activeCategory,
      mysteryMode
    );
  }

  function toggleSaved(topicId: string) {
    setSavedIds((previous) => {
      const updated =
        previous.includes(topicId)
          ? previous.filter(
              (id) => id !== topicId
            )
          : [...previous, topicId];

      saveTopics(updated);

      return updated;
    });

    setActivityDates(recordActivity());
  }

  const savedTopics: Topic[] = savedIds
    .map((id) =>
      topics.find(
        (topic) => topic.id === id
      )
    )
    .filter(
      (topic): topic is Topic =>
        Boolean(topic)
    );

  const historyTopics: Topic[] = history
    .map((id) =>
      topics.find(
        (topic) => topic.id === id
      )
    )
    .filter(
      (topic): topic is Topic =>
        Boolean(topic)
    );

  const currentCategory = categories.find(
    (category) =>
      category.id === currentTopic?.category
  );

  // Automatic profile statistics

  const categoryCounts =
    historyTopics.reduce<Record<string, number>>(
      (counts, topic) => {
        counts[topic.category] =
          (counts[topic.category] || 0) + 1;

        return counts;
      },
      {}
    );

  const favouriteCategoryId =
    Object.entries(categoryCounts)
      .sort((a, b) => b[1] - a[1])[0]?.[0];

  const profileStats = calculateProfileStats({
    explored: new Set(history).size,
    saved: savedTopics.length,
    notes: notesCount,
    activityDates,
    streak: calculateStreak(activityDates),
    favouriteCategory: favouriteCategoryId || "",
  });

  return (
    <div className="app">

      {/* NAVBAR */}

      <Navbar
        activePage={page}
        savedCount={savedTopics.length}
        notesCount={notesCount}
        historyCount={historyTopics.length}
        onDiscover={openDiscover}
        onLibrary={openLibrary}
        onProfile={openProfile}
      />

     

       

             <main>

        {page === "profile" ? (
          <Profile stats={profileStats} />
        ) : page === "discover" ? (
          <>

            {/* HERO */}

            <Hero
              topicCount={topics.length}
              categoryCount={categories.length}
              onSurprise={() =>
                discoverTopic()
              }
              onMystery={() =>
                discoverTopic(undefined, true)
              }
            />

            {/* CATEGORIES */}

            <section className="categories-section">
              <div className="categories-heading">
                <div>
                  <span className="section-eyebrow">
                    01 / CHOOSE YOUR RABBIT HOLE
                  </span>

                  <h2>
                    Curiosity has
                    <br />
                    no boundaries<span>.</span>
                  </h2>
                </div>

                <p>
                  Explore the invisible ideas,
                  systems and concepts hiding
                  behind everyday life.
                </p>
              </div>

              <div className="categories-grid">
                {categories.map(
                  (category, index) => (
                   <CategoryCard
  key={category.id}
  category={category}
  index={index}
  onExplore={discoverTopic}
/>
                  )
                )}
              </div>
            </section>
          </>
        ) : (

          /* PERSONAL LIBRARY */

          <Library
            initialTab={libraryTab}
            savedTopics={savedTopics}
            historyTopics={historyTopics}
            allTopics={topics}
            categories={categories}
            onOpen={(topic: Topic) =>
              showTopic(
                topic,
                topic.category
              )
            }
            onRemove={toggleSaved}
            onDiscover={openDiscover}
          />
        )}

      </main>

      {/* FOOTER */}

     <footer className="footer">
  <div className="footer-inner">
    <div>
      <span className="footer-logo">
        CURIO<span>.</span>
      </span>

      <p>Stay curious. Stay human.</p>

      <p className="footer-credit">
        Designed & Developed by Anusha Tiwari
      </p>
    </div>

    <span className="footer-note">
      THE WORLD IS FULL OF THINGS
      YOU DON'T KNOW YET.
    </span>
  </div>
</footer>

      {/* TOPIC DISCOVERY MODAL */}

      {currentTopic && (
        <div
          id="discovery-result"
          className="discovery-result"
          role="dialog"
          aria-modal="true"
          aria-label="Topic discovery"
        >
          <TopicCard
            key={currentTopic.id}
            mysteryMode={mysteryMode}
            topic={currentTopic}
            category={currentCategory}
            isSaved={savedIds.includes(
              currentTopic.id
            )}
            onSave={() =>
              toggleSaved(currentTopic.id)
            }
            onNext={nextTopic}
            onClose={closeTopic}
          />
        </div>
      )}

    </div>
  );
}

export default App;