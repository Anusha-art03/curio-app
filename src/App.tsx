import {
  useEffect,
  useRef,
  useState,
} from "react";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "./components/Navbar";
import CategoryCard from "./components/CategoryCard";
import Library from "./components/Library";
import Profile from "./components/Profile";
import CurioClub from "./components/CurioClub";
import ResearchCard from "./components/ResearchCard";
import ExplorerPanel from "./components/ExplorerPanel";
import DiscoveryQueue from "./components/DiscoveryQueue";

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

/* =========================================
   TYPES
   ========================================= */

type Page =
  | "discover"
  | "categories"
  | "library"
  | "profile";

type LibraryTab =
  | "saved"
  | "notes"
  | "history";

type MobilePanel =
  | "paper"
  | "explorer"
  | "queue";

/* =========================================
   HELPERS
   ========================================= */

function getNotesCount() {
  return topics.filter((topic) =>
    localStorage
      .getItem(`curio-notes-${topic.id}`)
      ?.trim()
  ).length;
}

function clamp(
  value: number,
  min: number,
  max: number
) {
  return Math.min(
    Math.max(value, min),
    max
  );
}

function getMaxScroll(
  element: HTMLElement
) {
  return Math.max(
    0,
    element.scrollHeight -
      element.clientHeight
  );
}


const LAST_OPENED_KEY = "curio-last-opened-topic";

function getLastOpenedTopic(): Topic | null {
  try {
    const id = localStorage.getItem(LAST_OPENED_KEY);

    return topics.find((topic) => topic.id === id) ?? null;
  } catch {
    return null;
  }
}
/* =========================================
   APP
   ========================================= */

function App() {

  /* =========================================
     STATE
     ========================================= */

  const [page, setPage] =
    useState<Page>("discover");

  const [libraryTab, setLibraryTab] =
    useState<LibraryTab>("saved");

  const [notesCount, setNotesCount] =
    useState(getNotesCount);

  const [activityDates, setActivityDates] =
    useState<string[]>(getActivityDates);

    const [history, setHistory] =
  useState<string[]>(getTopicHistory);

  const [currentTopic, setCurrentTopic] =
  useState<Topic | null>(() =>
    getRandomTopic(
      topics,
      undefined,
      getTopicHistory()
    )
  );

  const [lastOpenedTopic, setLastOpenedTopic] =
  useState<Topic | null>(getLastOpenedTopic);

  const [mysteryMode, setMysteryMode] =
    useState(false);

  const [activeCategory, setActiveCategory] =
    useState<string | undefined>();

  const [savedIds, setSavedIds] =
    useState<string[]>(getSavedTopics);



  const [paperKey, setPaperKey] =
    useState(0);

  const [mobilePanel, setMobilePanel] =
    useState<MobilePanel>("paper");


  /* =========================================
     REFS
     ========================================= */

  const workspaceRef =
    useRef<HTMLElement>(null);

  const explorerRef =
    useRef<HTMLElement>(null);

  const queueRef =
    useRef<HTMLElement>(null);

  const categoryViewRef =
    useRef<HTMLElement>(null);

  const scrollProgressRef =
    useRef(0);


  /* =========================================
     SYNCHRONIZED SIDE PANEL SCROLLING
     Desktop only
     ========================================= */

  useEffect(() => {

    if (page !== "discover") {
      return;
    }

    const workspace = workspaceRef.current;
    const explorer = explorerRef.current;
    const queue = queueRef.current;

    if (!workspace || !explorer || !queue) {
      return;
    }

    const desktop = window.matchMedia(
      "(min-width: 1001px)"
    );

    function applyProgress(
      progress: number
    ) {
      if (!explorer || !queue) return;

      const safeProgress =
        clamp(progress, 0, 1);

      scrollProgressRef.current =
        safeProgress;

      explorer.scrollTop =
        getMaxScroll(explorer) *
        safeProgress;

      queue.scrollTop =
        getMaxScroll(queue) *
        safeProgress;
    }

    function syncFrom(
      source: HTMLElement
    ) {
      if (!desktop.matches) return;

      const maxScroll =
        getMaxScroll(source);

      if (maxScroll <= 0) return;

      const progress =
        source.scrollTop / maxScroll;

      if (
        Math.abs(
          progress -
            scrollProgressRef.current
        ) < 0.001
      ) {
        return;
      }

      applyProgress(progress);
    }

    function handleExplorerScroll() {
      if (explorer) {
        syncFrom(explorer);
      }
    }

    function handleQueueScroll() {
      if (queue) {
        syncFrom(queue);
      }
    }

    function handleWheel(
      event: WheelEvent
    ) {
      if (
        !desktop.matches ||
        !workspace ||
        !explorer ||
        !queue
      ) {
        return;
      }

      if (
        event.ctrlKey ||
        event.metaKey ||
        Math.abs(event.deltaX) >
          Math.abs(event.deltaY)
      ) {
        return;
      }

      const target = event.target;

      if (
        target instanceof Element &&
        target.closest(
          "input, textarea, select, [contenteditable='true']"
        )
      ) {
        return;
      }

      const maxScroll = Math.max(
        getMaxScroll(explorer),
        getMaxScroll(queue)
      );

      if (maxScroll <= 0) return;

      let delta = event.deltaY;

      if (event.deltaMode === 1) {
        delta *= 16;
      }

      if (event.deltaMode === 2) {
        delta *= workspace.clientHeight;
      }

      const nextProgress = clamp(
        scrollProgressRef.current +
          delta / maxScroll,
        0,
        1
      );

      event.preventDefault();

      applyProgress(nextProgress);
    }

    function handleResize() {
      if (desktop.matches) {
        applyProgress(
          scrollProgressRef.current
        );
      }
    }

    function handleBreakpointChange() {
      if (desktop.matches) {
        scrollProgressRef.current = 0;
        applyProgress(0);
      }
    }

    explorer.addEventListener(
      "scroll",
      handleExplorerScroll,
      { passive: true }
    );

    queue.addEventListener(
      "scroll",
      handleQueueScroll,
      { passive: true }
    );

    workspace.addEventListener(
      "wheel",
      handleWheel,
      { passive: false }
    );

    window.addEventListener(
      "resize",
      handleResize
    );

    desktop.addEventListener(
      "change",
      handleBreakpointChange
    );

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            if (desktop.matches) {
              applyProgress(
                scrollProgressRef.current
              );
            }
          })
        : null;

    resizeObserver?.observe(explorer);
    resizeObserver?.observe(queue);

    if (explorer.firstElementChild) {
      resizeObserver?.observe(
        explorer.firstElementChild
      );
    }

    if (queue.firstElementChild) {
      resizeObserver?.observe(
        queue.firstElementChild
      );
    }

    if (desktop.matches) {
      applyProgress(
        scrollProgressRef.current
      );
    }

    return () => {

      explorer.removeEventListener(
        "scroll",
        handleExplorerScroll
      );

      queue.removeEventListener(
        "scroll",
        handleQueueScroll
      );

      workspace.removeEventListener(
        "wheel",
        handleWheel
      );

      window.removeEventListener(
        "resize",
        handleResize
      );

      desktop.removeEventListener(
        "change",
        handleBreakpointChange
      );

      resizeObserver?.disconnect();
    };

  }, [page]);


  /* =========================================
     ACTIVITY + NOTES
     ========================================= */

  useEffect(() => {

    function handleNotesChanged() {
      setNotesCount(getNotesCount());
      setActivityDates(recordActivity());
    }

    function handleStorage() {
      setNotesCount(getNotesCount());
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


  /* =========================================
     NAVIGATION
     ========================================= */

  function resetPanelScroll() {

    scrollProgressRef.current = 0;

    explorerRef.current?.scrollTo({
      top: 0,
      behavior: "auto",
    });

    queueRef.current?.scrollTo({
      top: 0,
      behavior: "auto",
    });
  }

  function goTop() {

    if (
      page === "discover" &&
      window.matchMedia(
        "(min-width: 1001px)"
      ).matches
    ) {
      resetPanelScroll();
    }

    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  }

  /*
    HOME = Research dashboard

    Discover = Category archive

    No toggling.
  */

  function openHome() {

    setPage("discover");

    setMobilePanel("paper");

    resetPanelScroll();

    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  }

  function openDiscover() {

    setPage("categories");

    categoryViewRef.current?.scrollTo({
      top: 0,
      behavior: "auto",
    });

    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  }

  function openResearch() {

    openHome();
  }

  function openLibrary(
    tab: LibraryTab = "saved"
  ) {

    setLibraryTab(tab);

    setPage("library");

    setNotesCount(getNotesCount());

    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  }

  function openProfile() {

    setPage("profile");

    setNotesCount(getNotesCount());

    setActivityDates(getActivityDates());

    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  }

  function closeTopic() {

    setCurrentTopic(null);

    setActiveCategory(undefined);

    setMysteryMode(false);
  }


  /* =========================================
     DISCOVERY
     ========================================= */

  function showTopic(
    topic: Topic,
    categoryId?: string,
    mystery = false
  ) {

    const newHistory =
      updateHistory(
        history,
        topic.id
      );

    setHistory(newHistory);

    saveTopicHistory(newHistory);

    setActivityDates(recordActivity());

    setActiveCategory(categoryId);

    setMysteryMode(mystery);

    setCurrentTopic(topic);
setLastOpenedTopic(topic);

try {
  localStorage.setItem(
    LAST_OPENED_KEY,
    topic.id
  );
} catch {
  // Continue working even if localStorage is unavailable.
}

    setPage("discover");

    setMobilePanel("paper");

    scrollProgressRef.current = 0;

    setPaperKey(
      (previous) => previous + 1
    );

    goTop();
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

    showTopic(
      topic,
      categoryId,
      mystery
    );
  }

  function nextTopic() {

    discoverTopic(
      activeCategory,
      mysteryMode
    );
  }


  /* =========================================
     SAVED TOPICS
     ========================================= */

  function toggleSaved(
    topicId: string
  ) {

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

  const savedTopics = savedIds
    .map((id) =>
      topics.find(
        (topic) => topic.id === id
      )
    )
    .filter(
      (topic): topic is Topic =>
        Boolean(topic)
    );

  const historyTopics = history
    .map((id) =>
      topics.find(
        (topic) => topic.id === id
      )
    )
    .filter(
      (topic): topic is Topic =>
        Boolean(topic)
    );


  /* =========================================
     PROFILE STATISTICS
     ========================================= */

  const categoryCounts =
    historyTopics.reduce<
      Record<string, number>
    >(
      (counts, topic) => {

        counts[topic.category] =
          (counts[topic.category] || 0) + 1;

        return counts;
      },
      {}
    );

  const favouriteCategoryId =
    Object.entries(categoryCounts)
      .sort(
        (a, b) => b[1] - a[1]
      )[0]?.[0];

  const streak =
    calculateStreak(activityDates);

  const profileStats =
    calculateProfileStats({
      explored: new Set(history).size,

      saved: savedTopics.length,

      notes: notesCount,

      activityDates,

      streak,

      favouriteCategory:
        favouriteCategoryId || "",
    });


  /* =========================================
     DISPLAYED RESEARCH
     ========================================= */

  const displayedTopic =
    currentTopic ?? topics[0];

  const currentCategory =
    categories.find(
      (category) =>
        category.id ===
        displayedTopic?.category
    );

  const queueTopics = topics
    .filter(
      (topic) =>
        topic.id !== displayedTopic?.id &&
        !history.includes(topic.id)
    )
    .slice(0, 4);


  /* =========================================
     RENDER
     ========================================= */

  return (

    <div
      className={`app museum-app ${
        page === "discover"
          ? "museum-discover-page"
          : page === "categories"
            ? "museum-category-page"
            : "museum-inner-page"
      }`}
    >

      {/* =====================================
          NAVBAR
          ===================================== */}

      <Navbar

        activePage={page}

        savedCount={savedTopics.length}

        notesCount={notesCount}

        historyCount={historyTopics.length}

        onHome={openHome}

        onDiscover={openDiscover}

        onLibrary={openLibrary}

        onProfile={openProfile}

      />


      {/* =====================================
          COMMAND BAR — HOME ONLY
          ===================================== */}

      {page === "discover" && (

        <div className="museum-commandbar">

          <div className="museum-command-info">

            <span className="museum-live-dot" />

            <span>
              CURIO RESEARCH NETWORK
            </span>

            <span className="museum-command-divider" />

            <span className="museum-session">
              EXPLORATION SESSION / ACTIVE
            </span>

          </div>

          <button

            type="button"

            className="museum-surprise"

            onClick={() => discoverTopic()}

          >

            <span>✳</span>

            SURPRISE ME

            <span>↗</span>

          </button>

        </div>

      )}


      {/* =====================================
          MAIN
          ===================================== */}

      <main

        className={`museum-main ${
          page === "discover"
            ? "museum-discover-main"
            : page === "categories"
              ? "museum-category-main"
              : ""
        }`}

      >

        {/* =================================
            PROFILE
            ================================= */}

        {page === "profile" ? (

          <Profile stats={profileStats} />

        ) : page === "library" ? (

          /* =================================
             LIBRARY
             ================================= */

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

            onDiscover={openResearch}

          />

        ) : page === "categories" ? (

          /* =================================
             DISCOVER — CATEGORY ARCHIVE ONLY
             ================================= */

          <section

            id="categories"

            ref={categoryViewRef}

            className="categories-section museum-categories museum-category-view"

            aria-label="Research categories"

          >

            <div className="categories-heading">

              <div>

                <span className="section-eyebrow">
                  02 / THE RESEARCH ARCHIVE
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

              <button

                type="button"

                className="museum-back-research"

                onClick={openHome}

              >

                <span>←</span>

                BACK TO HOME

              </button>

            </div>


            {/* CATEGORY CARDS */}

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


            {/* CURIO CLUB */}

            <CurioClub />

          </section>

        ) : (

          /* =================================
             HOME — RESEARCH DASHBOARD
             ================================= */

          <>

            <section

              ref={workspaceRef}

              className="museum-workspace"

              aria-label="Curiosity workspace"

            >

              {/* =============================
                  LEFT — EXPLORER
                  ============================= */}

              <aside

                ref={explorerRef}

                className={`museum-explorer ${
                  mobilePanel === "explorer"
                    ? "mobile-visible"
                    : ""
                }`}

              >

                <ExplorerPanel

                  streak={streak}

                  exploredCount={
                    new Set(history).size
                  }

                  savedCount={
                    savedTopics.length
                  }

                  notesCount={notesCount}

                  categories={categories}

                  activeCategory={
                    activeCategory
                  }

                  onExplore={discoverTopic}

                  onLibrary={openLibrary}

                />

              </aside>


              {/* =============================
                  CENTER — RESEARCH STACK
                  ============================= */}

              <section

                id="discovery-result"

                className={`museum-paper-column ${
                  mobilePanel === "paper"
                    ? "mobile-visible"
                    : ""
                }`}

              >
<div className="museum-paper-status">

  <span>
    <i />
    {currentTopic
      ? "CURRENT INVESTIGATION"
      : "FEATURED DISCOVERY"}
  </span>

  <span>
    CURIO / FIELD NOTES
  </span>

</div>

{lastOpenedTopic &&
  lastOpenedTopic.id !== displayedTopic?.id && (
    <button
      type="button"
      className="museum-continue-card"
      onClick={() =>
        showTopic(
          lastOpenedTopic,
          lastOpenedTopic.category
        )
      }
    >
      <span>↗ CONTINUE EXPLORING</span>

      <strong>{lastOpenedTopic.title}</strong>

      <span>RETURN TO YOUR LAST DISCOVERY</span>
    </button>
  )}


                {displayedTopic ? (

                  <div className="museum-paper-stage">

                    <ResearchCard

                      key={`${displayedTopic.id}-${paperKey}`}

                      mysteryMode={mysteryMode}

                      topic={displayedTopic}

                      category={currentCategory}

                      isSaved={savedIds.includes(
                        displayedTopic.id
                      )}

                      onSave={() =>
                        toggleSaved(
                          displayedTopic.id
                        )
                      }

                      onNext={nextTopic}

                      onClose={closeTopic}

                    />

                  </div>

                ) : (

                  <div className="museum-empty">

                    <span>
                      NO FILE OPEN
                    </span>

                    <h2>
                      The unknown
                      awaits.
                    </h2>

                    <button

                      type="button"

                      onClick={() =>
                        discoverTopic()
                      }

                    >
                      OPEN A DISCOVERY ↗
                    </button>

                  </div>

                )}


                <div className="museum-paper-index">

                  

                  <span>
                    CURIO® / DIGITAL ARCHIVE
                  </span>

                </div>

              </section>


              {/* =============================
                  RIGHT — DISCOVERY QUEUE
                  ============================= */}

              <aside

                ref={queueRef}

                className={`museum-queue ${
                  mobilePanel === "queue"
                    ? "mobile-visible"
                    : ""
                }`}

              >

                <DiscoveryQueue

                  topics={queueTopics}

                  categories={categories}

                  onOpen={(topic) =>
                    showTopic(
                      topic,
                      topic.category
                    )
                  }

                  onSurprise={() =>
                    discoverTopic(
                      undefined,
                      true
                    )
                  }

                />

              </aside>

            </section>


            {/* ===============================
                MOBILE PANEL NAVIGATION
                =============================== */}

            <nav

              className="museum-mobile-nav"

              aria-label="Workspace panels"

            >

              <button

                type="button"

                className={
                  mobilePanel === "explorer"
                    ? "active"
                    : ""
                }

                onClick={() =>
                  setMobilePanel("explorer")
                }

              >

                <span>01</span>

                DESK

              </button>


              <button

                type="button"

                className={
                  mobilePanel === "paper"
                    ? "active"
                    : ""
                }

                onClick={() =>
                  setMobilePanel("paper")
                }

              >

                <span>02</span>

                RESEARCH

              </button>


              <button

                type="button"

                className={
                  mobilePanel === "queue"
                    ? "active"
                    : ""
                }

                onClick={() =>
                  setMobilePanel("queue")
                }

              >

                <span>03</span>

                QUEUE

              </button>

            </nav>

          </>

        )}

      </main>


      {/* =====================================
          FOOTER
          ===================================== */}

      <footer className="footer museum-footer">

        <div className="footer-inner">

          <div>

            <span className="footer-logo">

              CURIO<span>.</span>

            </span>

            <p>
              Stay curious. Stay human.
            </p>

            <p className="footer-credit">

              Designed & Developed by
              Anusha Tiwari

            </p>

          </div>

          <span className="footer-note">

            THE WORLD IS FULL OF THINGS

            YOU DON'T KNOW YET.

          </span>

        </div>

       </footer>

      {/* VERCEL ANALYTICS */}
      <Analytics />

    </div>

  );
}

export default App;