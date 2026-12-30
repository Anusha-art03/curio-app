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
  
} from "lucide-react";

import "../styles/Navbar.css";

type LibraryTab =
  | "saved"
  | "notes"
  | "history";

type NavbarProps = {
  activePage: "discover" | "library" | "profile";
  savedCount: number;
  notesCount: number;
  historyCount: number;
  onDiscover: () => void;
  onLibrary: (tab?: LibraryTab) => void;
  onProfile: () => void;
};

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

  const dropdownRef =
    useRef<HTMLDivElement>(null);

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

        <button
          type="button"
          className="navbar-logo"
          onClick={onDiscover}
          aria-label="Curio home"
        >
          CURIO<span>.</span>
        </button>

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
                {String(savedCount).padStart(2, "0")}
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

            <div
              id="nav-library-menu"
              className={`nav-dropdown ${
                isOpen ? "open" : ""
              }`}
              hidden={!isOpen}
            >

              <div className="dropdown-heading">
                <span>YOUR COLLECTION</span>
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
      </div>
    </header>
  );
}

export default Navbar;