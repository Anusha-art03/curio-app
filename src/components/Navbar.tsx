import {
  useEffect,
  useRef,
  useState,
} from "react";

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
   CURIO LOGO
=================================== */

function CurioLogo() {
  return (
    <svg
      className="curio-logo"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g
        stroke="#c8f36a"
        strokeLinecap="round"
      >
        <path
          d="M72 18 A40 40 0 1 0 72 82"
          strokeWidth="4"
        />

        <path
          d="M67 27 A30 30 0 1 0 67 73"
          strokeWidth="3.5"
        />

        <path
          d="M62 36 A20 20 0 1 0 62 64"
          strokeWidth="3"
        />

        <path
          d="M57 44 A10 10 0 1 0 57 56"
          strokeWidth="2.5"
        />
      </g>

      <circle
        cx="80"
        cy="50"
        r="4.5"
        fill="#c8f36a"
      />
    </svg>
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
    | "discover"
    | "library"
    | "profile";

  savedCount: number;
  notesCount: number;
  historyCount: number;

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

  return (
    <header className="navbar">
      <div className="navbar-inner">

        {/* =========================
            LEFT — BRAND
        ========================== */}

        <button
          type="button"
          className="navbar-logo"
          onClick={onDiscover}
          aria-label="Curio home"
        >
          <CurioLogo />

          <span className="logo-text">
            CURIO<span>.</span>
          </span>
        </button>

        {/* =========================
            RIGHT — ALL CONTROLS
        ========================== */}

        <div className="navbar-right">

          {/* MAIN NAVIGATION */}

          <nav
            className="navbar-links"
            aria-label="Main navigation"
          >
            <button
              type="button"
              className={`nav-link ${
                activePage === "discover"
                  ? "active"
                  : ""
              }`}
              onClick={() => {
                setIsOpen(false);
                onDiscover();
              }}
            >
              Discover
            </button>

            {/* LIBRARY */}

            <div
              ref={dropdownRef}
              className="nav-library"
              onMouseEnter={() =>
                setIsOpen(true)
              }
              onMouseLeave={() =>
                setIsOpen(false)
              }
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