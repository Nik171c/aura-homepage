import { useRef, useState } from "react";

import { Menu, Search, ChevronDown, X } from "lucide-react";

import MobileMenu from "./mobile-menu";

import "./mobile-header.css";

const products = [
  "Botanical Green",
  "Classic White Luxury",
  "Geometric Cotton",
  "Blue Floral Premium",
  "Botanical Floral",
  "Sateen Cotton",
  "Striped Linen",
];

type Panel = "Search" | "Language" | "Shopping bag";

export default function MobileHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [language, setLanguage] = useState("NO");

  const [panel, setPanel] = useState<Panel>("Search");

  const [query, setQuery] = useState("");

  const dialogRef = useRef<HTMLDialogElement>(null);

  function openPanel(name: Panel) {
    setPanel(name);
    setQuery("");

    dialogRef.current?.showModal();
  }

  function closePanel() {
    dialogRef.current?.close();
  }

  function changeLanguage(code: string) {
    setLanguage(code);

    window.dispatchEvent(
      new CustomEvent("aura-language", {
        detail: code,
      }),
    );

    closePanel();
  }

  return (
    <>
      <header className="am-header">
        {/* MENU */}

        <button
          type="button"
          className="am-header-button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? "aura-mobile-menu" : undefined}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <X size={24} strokeWidth={1.25} />
          ) : (
            <Menu size={24} strokeWidth={1.25} />
          )}
        </button>

        {/* SEARCH */}

        <button
          type="button"
          className="am-header-button"
          aria-label="Search"
          onClick={() => openPanel("Search")}
        >
          <Search size={23} strokeWidth={1.3} />
        </button>

        {/* AURA LOGO */}

        <a href="/" className="am-header-logo">
          <span className="am-logo-title">
            AURA
            <sup>®</sup>
          </span>

          <span className="am-logo-subtitle">TEXTILE &amp; MACRAMÉ STUDIO</span>
        </a>

        {/* LANGUAGE */}

        <button
          type="button"
          className="am-header-button am-language"
          aria-label="Language"
          onClick={() => openPanel("Language")}
        >
          <span>{language}</span>

          <ChevronDown size={14} strokeWidth={1.5} />
        </button>

        {/* SHOPPING BAG */}

        <button
          type="button"
          className="am-header-button"
          aria-label="Shopping bag"
          onClick={() => openPanel("Shopping bag")}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 7h16l1 15H3L4 7Z" />

            <path d="M8 9V5a4 4 0 0 1 8 0v4" />
          </svg>
        </button>
      </header>

      {/* MOBILE NAVIGATION MENU */}

      {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}

      {/* SEARCH / LANGUAGE / BAG */}

      <dialog ref={dialogRef} className="am-dialog" aria-label={panel}>
        <button
          type="button"
          className="am-dialog-close"
          aria-label="Close"
          onClick={closePanel}
        >
          <X size={24} strokeWidth={1.3} />
        </button>

        <h2>{panel}</h2>

        {panel === "Search" && (
          <>
            <input
              type="search"
              placeholder="Search bedding"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />

            {products.map((name, index) => {
              const productName = `${name} Bedding Set`;

              if (
                !productName.toLowerCase().includes(query.trim().toLowerCase())
              ) {
                return null;
              }

              return (
                <a key={name} href={`/products/${index + 1}`}>
                  {productName}
                </a>
              );
            })}

            <a href="/collections/bedding">All Bed Linen →</a>
          </>
        )}

        {panel === "Language" && (
          <>
            <button type="button" onClick={() => changeLanguage("NO")}>
              Norsk
            </button>

            <button type="button" onClick={() => changeLanguage("EN")}>
              English
            </button>
          </>
        )}

        {panel === "Shopping bag" && (
          <>
            <p>Your bag is empty.</p>

            <a href="/collections/bedding">Explore bedding →</a>
          </>
        )}
      </dialog>
    </>
  );
}
