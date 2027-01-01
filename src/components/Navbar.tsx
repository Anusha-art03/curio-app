import {
  useEffect,
  useRef,
  useState,
} from "react";
import curioLogo from "../assets/curio-logo.png";
import {
  Bookmark,
  ChevronDown,
  History,
  NotebookPen,
  UserRound,
  Volume2,
  VolumeX,
} from "lucide-react";

import {
  isSoundEnabled,
  setSoundEnabled,
  playSound,
} from "../utils/sounds";

import "../styles/Navbar.css";

/* ===================================
   CURIO — CELESTIAL BRAND MARK
=================================== */

function CurioLogo() {
  return (
    <img
      src={curioLogo}
      className="curio-logo"
      alt=""
      aria-hidden="true"
    />
  );
}
/* ===================================
   TYPES
=================================== */

type LibraryTab =
  | "saved"
  | "notes"
  | "history";

type NavbarProps = {
  activePage:
    | "landing"
    | "discover"
    | "categories"
    | "library"
    | "profile";

  savedCount: number;
  notesCount: number;
  historyCount: number;

  onLanding?: () => void;
  onHome: () => void;
  onDiscover: () => void;
  onLibrary: (tab?: LibraryTab) => void;
  onProfile: () => void;
};

/* ===================================
   NAVBAR
=================================== */

function Navbar({
  activePage,
  savedCount,
  notesCount,
  historyCount,
  onLanding,
  onHome,
  onDiscover,
  onLibrary,
  onProfile,
}: NavbarProps) {
  const [isOpen, setIsOpen] =
    useState(false);

  const [soundEnabled, setSoundState] =
    useState(isSoundEnabled);

  const dropdownRef =
    useRef<HTMLDivElement>(null);

  /* SOUND */

  function toggleSound() {
    const next = !soundEnabled;

    setSoundState(next);
    setSoundEnabled(next);

    if (next) {
      playSound("toggle");
    }
  }

  /* OUTSIDE CLICK + ESCAPE */

  useEffect(() => {
    function handleOutsideClick(
      event: MouseEvent
    ) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(
          event.target as Node
        )
      ) {
        setIsOpen(false);
      }
    }

    function handleEscape(
      event: KeyboardEvent
    ) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  /* LIBRARY DATA */

  const libraryItems = [
    {
      id: "saved" as const,
      title: "Saved Topics",
      description: "Your bookmarks",
      count: savedCount,
      icon: Bookmark,
    },
    {
      id: "notes" as const,
      title: "My Notes",
      description: "Your personal journal",
      count: notesCount,
      icon: NotebookPen,
    },
    {
      id: "history" as const,
      title: "History",
      description: "Your discoveries",
      count: historyCount,
      icon: History,
    },
  ];

  function openLibraryTab(
    tab: LibraryTab
  ) {
    onLibrary(tab);
    setIsOpen(false);
  }

  function navigateBrand() {
    setIsOpen(false);
    if (onLanding) {
      onLanding();
    } else {
      onHome();
    }
  }

  function navigateHome() {
    setIsOpen(false);
    onHome();
  }

  function navigateDiscover() {
    setIsOpen(false);
    onDiscover();
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">

        {/* =========================
            BRAND
        ========================== */}

       <button
  type="button"
  className="navbar-logo"
  onClick={navigateBrand}
  aria-label="Curio home"
  title="Curio"
>
  <CurioLogo />

  <span className="logo-text">
    CURIO<span>.</span>
  </span>
</button>

        {/* =========================
            RIGHT CONTROLS
        ========================== */}

        <div className="navbar-right">

          <nav
            className="navbar-links"
            aria-label="Main navigation"
          >

            {/* HOME */}

            <button
              type="button"
              className={`nav-link ${
                activePage === "discover"
                  ? "active"
                  : ""
              }`}
              aria-current={
                activePage === "discover"
                  ? "page"
                  : undefined
              }
              onClick={navigateHome}
            >
              Home
            </button>

            {/* DISCOVER — CATEGORY ARCHIVE ONLY */}

            <button
              type="button"
              className={`nav-link ${
                activePage === "categories"
                  ? "active"
                  : ""
              }`}
              aria-current={
                activePage === "categories"
                  ? "page"
                  : undefined
              }
              onClick={navigateDiscover}
            >
              Discover
            </button>

            {/* LIBRARY — CLICK TO TOGGLE */}

            <div
              ref={dropdownRef}
              className="nav-library"
            >
              <button
                type="button"
                className={`nav-link nav-library-trigger ${
                  activePage === "library"
                    ? "active"
                    : ""
                }`}
                aria-expanded={isOpen}
                aria-controls="nav-library-menu"
                onClick={() =>
                  setIsOpen((prev) => !prev)
                }
              >
                Library

                <span className="nav-count">
                  {String(savedCount).padStart(
                    2,
                    "0"
                  )}
                </span>

                <ChevronDown
                  size={15}
                  className={
                    isOpen
                      ? "nav-chevron rotated"
                      : "nav-chevron"
                  }
                />
              </button>

              {/* DROPDOWN */}

              <div
                id="nav-library-menu"
                className={`nav-dropdown ${
                  isOpen ? "open" : ""
                }`}
                hidden={!isOpen}
              >
                <div className="dropdown-heading">
                  <span>
                    YOUR COLLECTION
                  </span>

                  <span className="dropdown-heading-dot" />
                </div>

                {libraryItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      className="dropdown-item"
                      onClick={() =>
                        openLibraryTab(item.id)
                      }
                    >
                      <span className="dropdown-icon">
                        <Icon
                          size={19}
                          strokeWidth={1.7}
                        />
                      </span>

                      <span className="dropdown-text">
                        <span className="dropdown-title">
                          {item.title}
                        </span>

                        <span className="dropdown-description">
                          {item.description}
                        </span>
                      </span>

                      <span className="dropdown-count">
                        {item.count}
                      </span>
                    </button>
                  );
                })}

                <div className="dropdown-footer">
                  STAY CURIOUS.
                </div>
              </div>
            </div>
          </nav>

          {/* =========================
              UTILITY BUTTONS
          ========================== */}

          <div className="navbar-utilities">

            {/* SOUND */}

            <button
              type="button"
              className={`nav-link nav-sound ${
                soundEnabled
                  ? "sound-active"
                  : ""
              }`}
              onClick={toggleSound}
              aria-label={
                soundEnabled
                  ? "Mute sounds"
                  : "Enable sounds"
              }
              aria-pressed={soundEnabled}
              title={
                soundEnabled
                  ? "Mute sounds"
                  : "Enable sounds"
              }
            >
              {soundEnabled ? (
                <Volume2
                  size={21}
                  strokeWidth={1.8}
                />
              ) : (
                <VolumeX
                  size={21}
                  strokeWidth={1.8}
                />
              )}
            </button>

            {/* PROFILE */}

            <button
              type="button"
              className={`nav-link nav-profile ${
                activePage === "profile"
                  ? "active"
                  : ""
              }`}
              onClick={() => {
                setIsOpen(false);
                onProfile();
              }}
              aria-label="Profile"
              title="Profile"
            >
              <UserRound
                size={21}
                strokeWidth={1.8}
              />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
