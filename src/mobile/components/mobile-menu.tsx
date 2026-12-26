import { useEffect, useRef, useState } from "react";

import { ChevronRight, Minus, Plus } from "lucide-react";

import PrivateEnquiry from "../../components/common/private-enquiry";

import "./mobile-menu.css";

/* =========================================
   MENU CATEGORIES
========================================= */

const sections = [
  {
    title: "Bed Linen",
    icon: "bed-linen",
    items: [
      "All Bed Linen",
      "Duvet Covers",
      "Pillowcases",
      "Fitted Sheets",
      "Flat Sheets",
      "Bed Skirts",
    ],
  },

  {
    title: "Curtains",
    icon: "curtains",
    items: ["Curtains", "Custom Designs"],
  },

  {
    title: "Macramé",
    icon: "wall-macrame",
    items: ["Wall Macramé", "Hanging Chairs"],
  },

  {
    title: "Hammocks",
    icon: "hammock",
    items: ["Handcrafted Hammocks"],
  },

  {
    title: "Accessories",
    icon: "cushions",
    items: ["Decorative Cushions", "Poufs", "Bed Runners"],
  },
];

/* =========================================
   CATEGORY IMAGES
========================================= */

const previews: Record<string, string> = {
  "Duvet Covers": "products/duvet-cover",
  Pillowcases: "products/pillows",
  "Bed Skirts": "products/bed-skirt",
  "Bed Runners": "products/bed-runner",
  Curtains: "instagram/curtains-1",
  "Custom Designs": "instagram/curtains-1",
  "Wall Macramé": "instagram/macrame-1",
  "Handcrafted Hammocks": "instagram/hammock-1",
};

/* =========================================
   TYPES
========================================= */

type MobileMenuProps = {
  onClose: () => void;
};

/* =========================================
   MOBILE MENU
========================================= */

export default function MobileMenu({ onClose }: MobileMenuProps) {
  const [active, setActive] = useState("Bed Linen");

  const [detail, setDetail] = useState("");

  const nav = useRef<HTMLElement>(null);

  const back = useRef<HTMLButtonElement>(null);

  /* =========================================
     BLOCK BACKGROUND INTERACTION
  ========================================= */

  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".am-header");

    const toggle = header?.querySelector<HTMLButtonElement>("[aria-expanded]");

    const siblings = Array.from(
      document.querySelectorAll<HTMLElement>(
        "#root > :not(.am-header, #aura-mobile-menu, dialog, :has(.am-header))",
      ),
    ).filter((element) => !element.inert);

    siblings.forEach((element) => {
      element.inert = true;
    });

    toggle?.focus({
      preventScroll: true,
    });

    return () => {
      siblings.forEach((element) => {
        element.inert = false;
      });

      toggle?.focus({
        preventScroll: true,
      });
    };
  }, []);

  /* =========================================
     CLOSE ON ESCAPE
  ========================================= */

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      if (document.querySelector("dialog[open], .enquiry-overlay")) {
        return;
      }

      if (detail) {
        setDetail("");
      } else {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [detail, onClose]);

  /* =========================================
     SCROLL TO TOP
  ========================================= */

  useEffect(() => {
    nav.current?.scrollTo(0, 0);

    if (detail) {
      back.current?.focus({
        preventScroll: true,
      });
    }
  }, [detail]);

  /* =========================================
     RETURN
  ========================================= */

  return (
    <nav ref={nav} id="aura-mobile-menu" className="amm" aria-label="Shop">
      {detail ? (
        /* CATEGORY PREVIEW */

        <div className="amm-preview">
          <button type="button" ref={back} onClick={() => setDetail("")}>
            ← Back to menu
          </button>

          <h2>{detail}</h2>

          {previews[detail] && (
            <img src={`/images/${previews[detail]}.jpg`} alt={detail} />
          )}

          <p>
            For sizes, materials and availability, select Private Enquiry below.
          </p>
        </div>
      ) : (
        <>
          {/* NEW ARRIVALS */}

          <a className="amm-link" href="/products/4" onClick={onClose}>
            New Arrivals
            <ChevronRight />
          </a>

          {/* CATEGORIES */}

          {sections.map(({ title, icon, items }) => {
            const open = active === title;

            return (
              <div className="amm-group" key={title}>
                {/* CATEGORY BUTTON */}

                <button
                  type="button"
                  className="amm-row"
                  aria-expanded={open}
                  aria-controls={`amm-${icon}`}
                  onClick={() => setActive(open ? "" : title)}
                >
                  {/* GOLD ICON */}

                  <img src={`/images/menu/menu-icon/${icon}.jpg`} alt="" />

                  {/* CATEGORY NAME */}

                  <span>{title}</span>

                  {/* PLUS OR MINUS */}

                  {open ? <Minus /> : <Plus />}
                </button>

                {/* SUBMENU */}

                <div className="amm-items" id={`amm-${icon}`} hidden={!open}>
                  {items.map((item) =>
                    item === "All Bed Linen" ? (
                      <a
                        key={item}
                        href="/collections/bedding"
                        onClick={onClose}
                      >
                        {item}

                        <ChevronRight />
                      </a>
                    ) : (
                      <button
                        type="button"
                        key={item}
                        onClick={() => setDetail(item)}
                      >
                        {item}

                        <ChevronRight />
                      </button>
                    ),
                  )}
                </div>
              </div>
            );
          })}

          {/* ABOUT AURA */}

          <a className="amm-link" href="/#aura-beliefs-title" onClick={onClose}>
            About AURA
            <ChevronRight />
          </a>
        </>
      )}

      {/* PRIVATE ENQUIRY */}

      <PrivateEnquiry />
    </nav>
  );
}
