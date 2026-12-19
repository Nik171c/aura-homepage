import { useState, useRef, useEffect } from "react";
import StickyPurchaseBar from "../components/sticky-purchase-bar/sticky-purchase-bar";
import CompleteTheLook from "../components/complete-the-look/complete-the-look";
import RecommendedForYou from "../components/recommended-for-you/recommended-for-you";
import CustomerReviews from "../components/customer-reviews/customer-reviews";
import RecentlyViewed from "../components/products/recently-viewed";
import ProductPurchaseSection from "../components/products/product-purchase-section";
import type {
  CSSProperties,
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from "react";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
  Search,
} from "lucide-react";

import "./product-detail.css";

const product = {
  id: "botanical-blue",
  name: "Botanical Blue Bedding Set",
  subtitle: "Premium Bedding Collection",
  material: "100% Egyptian Cotton",
  weave: "Sateen",
  threadCount: "300 TC",
  description:
    "A refined bedding collection combining natural softness, elegant botanical patterns and exceptional comfort.",
  price: "From NOK 2,490",
  unitPrice: 2490,
  rating: 5,
  reviews: 437,
};

/* GALLERY */
const gallery = [
  {
    id: 1,
    type: "hero",
    label: "BEDDING SET",
    image: "/images/products/bedding-set.jpg",
    alt: "Complete blue botanical bedding set in luxury bedroom",
  },
  {
    id: 2,
    type: "macro",
    label: "FABRIC TEXTURE",
    image: "/images/products/fabric-macro.jpg",
    alt: "Close-up of cotton fabric texture",
  },
  {
    id: 3,
    type: "detail",
    label: "STITCH & FINISH",
    image: "/images/products/stitch-detail.jpg",
    alt: "Close-up of bedding seams and finishing",
  },
  {
    id: 4,
    type: "pillow",
    label: "PILLOW DETAIL",
    image: "/images/products/pillow-detail.jpg",
    alt: "Pillow with blue botanical print",
  },
  {
    id: 5,
    type: "duvet",
    label: "DUVET COVER",
    image: "/images/products/duvet-detail.jpg",
    alt: "Duvet cover fabric and closure detail",
  },
];

type GalleryItem = (typeof gallery)[number];

type ExtraOrderItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

const clampNum = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const getSlidePosition = (
  index: number,
  activeIndex: number,
  total: number,
) => {
  const raw = (index - activeIndex + total) % total;
  return raw > Math.floor(total / 2) ? raw - total : raw;
};

/* =========================================================
   LENS PANEL
========================================================= */

type LensState = {
  x: number;
  y: number;
  w: number;
  h: number;
  touch: boolean;
};

function LensPanel({
  src,
  alt,
  enabled,
  className = "",
  hint,
  onClick,
  children,
  lensSize = 170,
  magnify = 2.5,
}: {
  src: string;
  alt: string;
  enabled: boolean;
  className?: string;
  hint?: string;
  onClick?: () => void;
  children?: ReactNode;
  lensSize?: number;
  magnify?: number;
}) {
  const [lens, setLens] = useState<LensState | null>(null);

  useEffect(() => {
    if (!enabled) setLens(null);
  }, [enabled]);

  const update = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!enabled) return;

    if ((e.target as HTMLElement).closest("button")) {
      setLens(null);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();

    setLens({
      x: clampNum(e.clientX - rect.left, 0, rect.width),
      y: clampNum(e.clientY - rect.top, 0, rect.height),
      w: rect.width,
      h: rect.height,
      touch: e.pointerType !== "mouse",
    });
  };

  const hide = () => setLens(null);

  const lensTop = lens ? lens.y - (lens.touch ? lensSize * 0.75 : 0) : 0;

  return (
    <div
      className={`aura-lens-panel ${
        enabled ? "aura-lens-active" : ""
      } ${className}`}
      onPointerEnter={update}
      onPointerMove={update}
      onPointerDown={update}
      onPointerLeave={hide}
      onPointerCancel={hide}
      onPointerUp={(e) => {
        if (e.pointerType !== "mouse") hide();
      }}
      onClick={onClick}
    >
      <img className="aura-panel-img" src={src} alt={alt} draggable={false} />

      {enabled && lens && (
        <div
          className="aura-lens"
          style={{
            width: lensSize,
            height: lensSize,
            left: lens.x,
            top: lensTop,
          }}
        >
          <img
            src={src}
            alt=""
            draggable={false}
            style={{
              width: lens.w * magnify,
              height: lens.h * magnify,
              left: lensSize / 2 - lens.x * magnify,
              top: lensSize / 2 - lens.y * magnify,
            }}
          />
        </div>
      )}

      {enabled && hint && !lens && (
        <div className="aura-lens-hint">
          <Search size={15} />
          {hint}
        </div>
      )}

      {children}
    </div>
  );
}

/* =========================================================
   ZOOM VIEWER
========================================================= */

const MIN_ZOOM = 1;
const MAX_ZOOM = 6;

type View = {
  s: number;
  x: number;
  y: number;
};

function ZoomViewer({
  items,
  index,
  onChange,
  onClose,
}: {
  items: GalleryItem[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const item = items[index];

  const [view, setView] = useState<View>({
    s: 1,
    x: 0,
    y: 0,
  });

  const [dragging, setDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const pointers = useRef(new Map<number, { x: number; y: number }>());

  const lastDist = useRef(0);
  const downPos = useRef({ x: 0, y: 0 });
  const lastTap = useRef({ t: 0, x: 0, y: 0 });

  useEffect(() => {
    setView({ s: 1, x: 0, y: 0 });
  }, [index]);

  /* KEYBOARD AND SCROLL LOCK */

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();

      if (e.key === "ArrowLeft") {
        onChange((index - 1 + items.length) % items.length);
      }

      if (e.key === "ArrowRight") {
        onChange((index + 1) % items.length);
      }
    };

    window.addEventListener("keydown", onKey);

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);

      document.body.style.overflow = previousOverflow;
    };
  }, [index, items.length, onChange, onClose]);

  /* LIMIT IMAGE MOVEMENT */

  const clampView = (v: View): View => {
    const img = imgRef.current;
    const stage = stageRef.current;

    if (!img || !stage) return v;

    const s = clampNum(v.s, MIN_ZOOM, MAX_ZOOM);

    const maxX = Math.max(0, (img.offsetWidth * s - stage.clientWidth) / 2);

    const maxY = Math.max(0, (img.offsetHeight * s - stage.clientHeight) / 2);

    return {
      s,
      x: clampNum(v.x, -maxX, maxX),
      y: clampNum(v.y, -maxY, maxY),
    };
  };

  /* ZOOM AT POINTER POSITION */

  const zoomTo = (cx: number, cy: number, next: (s: number) => number) => {
    const stage = stageRef.current;

    if (!stage) return;

    const rect = stage.getBoundingClientRect();

    const px = cx - (rect.left + rect.width / 2);

    const py = cy - (rect.top + rect.height / 2);

    setView((v) => {
      const ns = clampNum(next(v.s), MIN_ZOOM, MAX_ZOOM);

      const ratio = ns / v.s;

      return clampView({
        s: ns,
        x: px - (px - v.x) * ratio,
        y: py - (py - v.y) * ratio,
      });
    });
  };

  const stepZoom = (factor: number) => {
    const stage = stageRef.current;

    if (!stage) return;

    const rect = stage.getBoundingClientRect();

    zoomTo(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      (s) => s * factor,
    );
  };

  /* POINTER DOWN */

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);

    pointers.current.set(e.pointerId, {
      x: e.clientX,
      y: e.clientY,
    });

    if (pointers.current.size === 1) {
      downPos.current = {
        x: e.clientX,
        y: e.clientY,
      };
    }

    if (pointers.current.size === 2) {
      const [a, b] = Array.from(pointers.current.values());

      lastDist.current = Math.hypot(a.x - b.x, a.y - b.y);
    }

    setDragging(true);
  };

  /* POINTER MOVE */

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const prev = pointers.current.get(e.pointerId);

    if (!prev) return;

    pointers.current.set(e.pointerId, {
      x: e.clientX,
      y: e.clientY,
    });

    /* PINCH ZOOM */

    if (pointers.current.size === 2) {
      const [a, b] = Array.from(pointers.current.values());

      const dist = Math.hypot(a.x - b.x, a.y - b.y);

      if (lastDist.current > 0) {
        const factor = dist / lastDist.current;

        zoomTo((a.x + b.x) / 2, (a.y + b.y) / 2, (s) => s * factor);
      }

      lastDist.current = dist;

      return;
    }

    /* DRAG */

    if (pointers.current.size === 1) {
      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;

      setView((v) =>
        v.s > 1
          ? clampView({
              ...v,
              x: v.x + dx,
              y: v.y + dy,
            })
          : v,
      );
    }
  };

  /* POINTER UP */

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const wasSingle = pointers.current.size === 1;

    pointers.current.delete(e.pointerId);

    lastDist.current = 0;

    if (pointers.current.size === 0) {
      setDragging(false);
    }

    /* DOUBLE TAP / DOUBLE CLICK */

    if (wasSingle && e.type === "pointerup") {
      const moved = Math.hypot(
        e.clientX - downPos.current.x,
        e.clientY - downPos.current.y,
      );

      const now = Date.now();
      const tap = lastTap.current;

      if (
        moved < 8 &&
        now - tap.t < 320 &&
        Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 30
      ) {
        zoomTo(e.clientX, e.clientY, (s) => (s > 1.05 ? 1 : 3));

        lastTap.current = {
          t: 0,
          x: 0,
          y: 0,
        };
      } else {
        lastTap.current = {
          t: now,
          x: e.clientX,
          y: e.clientY,
        };
      }
    }
  };

  /* MOUSE WHEEL */

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const factor = e.deltaY < 0 ? 1.2 : 1 / 1.2;

    zoomTo(e.clientX, e.clientY, (s) => s * factor);
  };

  const imgStyle: CSSProperties = {
    transform: `translate(${view.x}px, ${view.y}px) scale(${view.s})`,
    transition: dragging ? "none" : "transform 0.2s ease",
    cursor: view.s > 1 ? (dragging ? "grabbing" : "grab") : "zoom-in",
  };

  return (
    <div className="aura-zoom-modal">
      <button
        className="aura-zoom-close"
        onClick={onClose}
        aria-label="Close zoom"
      >
        <X size={27} />
      </button>

      <div className="aura-zoom-title">
        {item.label} · {index + 1} / {items.length}
      </div>

      <button
        className="aura-zoom-nav aura-zoom-nav-prev"
        onClick={() => onChange((index - 1 + items.length) % items.length)}
        aria-label="Previous image"
      >
        <ChevronLeft size={26} />
      </button>

      <button
        className="aura-zoom-nav aura-zoom-nav-next"
        onClick={() => onChange((index + 1) % items.length)}
        aria-label="Next image"
      >
        <ChevronRight size={26} />
      </button>

      <div
        className="aura-zoom-stage"
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={onWheel}
      >
        <img
          ref={imgRef}
          src={item.image}
          alt={item.alt}
          draggable={false}
          style={imgStyle}
        />
      </div>

      <div className="aura-zoom-controls">
        <button onClick={() => stepZoom(1 / 1.25)} aria-label="Zoom out">
          <ZoomOut size={20} />
        </button>

        <span>{Math.round(view.s * 100)}%</span>

        <button onClick={() => stepZoom(1.25)} aria-label="Zoom in">
          <ZoomIn size={20} />
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   PRODUCT DETAIL PAGE
========================================================= */

export default function ProductDetail() {
  const [extraItems, setExtraItems] = useState<ExtraOrderItem[]>([]);

  const addExtraItem = (product: {
    id: string;
    name: string;
    price: number;
  }) => {
    setExtraItems((previous) => {
      const existing = previous.find((item) => item.id === product.id);

      if (existing) {
        return previous.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item,
        );
      }

      return [
        ...previous,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  };

  const changeExtraQuantity = (id: string, delta: number) => {
    setExtraItems((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity + delta,
              }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const [activeIndex, setActiveIndex] = useState(0);

  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const [lensMode, setLensMode] = useState(false);

  const recentlyViewedProduct = {
    id: product.id,
    name: product.name,
    description: product.description,
    price: product.price.replace("From NOK ", ""),
    image: gallery[0].image,
    href: `/products/${product.id}`,
    rating: 5,
    reviews: 437,
  };

  /* SLIDE NAVIGATION */

  const changeSlide = (direction: number) => {
    setActiveIndex(
      (current) => (current + direction + gallery.length) % gallery.length,
    );
  };

  /* OPEN FULLSCREEN IMAGE */

  const openImage = (index: number) => {
    setViewerIndex(index);
  };
  const [isOrderBarHidden, setIsOrderBarHidden] = useState(false);

  const footerTriggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updatePurchaseBar = () => {
      const trigger = footerTriggerRef.current;

      if (!trigger) return;

      const triggerTop = trigger.getBoundingClientRect().top;

      setIsOrderBarHidden(triggerTop <= window.innerHeight + 130);
    };

    updatePurchaseBar();

    window.addEventListener("scroll", updatePurchaseBar, {
      passive: true,
    });

    window.addEventListener("resize", updatePurchaseBar);

    return () => {
      window.removeEventListener("scroll", updatePurchaseBar);
      window.removeEventListener("resize", updatePurchaseBar);
    };
  }, []);

  // ADDITIONAL PRODUCTS — ADD TO CART

  return (
    <div className="aura-product-page">
      {/* FULL-SCREEN AURA CAROUSEL */}

      <section className="aura-gallery-section">
        <div className="aura-product-gallery">
          {gallery.map((item, index) => {
            const position = getSlidePosition(
              index,
              activeIndex,
              gallery.length,
            );

            return (
              <div
                key={item.id}
                className="aura-slide"
                data-pos={position}
                aria-hidden={Math.abs(position) > 1}
              >
                <LensPanel
                  src={item.image}
                  alt={item.alt}
                  enabled={lensMode}
                  lensSize={190}
                  magnify={2.5}
                  hint="Move your cursor over the fabric to explore its texture"
                  className="aura-gallery-slide-panel"
                  onClick={() => {
                    if (lensMode) return;

                    if (position === 0) {
                      openImage(index);
                    } else {
                      setActiveIndex(index);
                    }
                  }}
                >
                  {/* IMAGE LABEL */}

                  <div className="aura-main-overlay">
                    <span className="aura-image-category">AURA COLLECTION</span>

                    <span className="aura-main-label">{item.label}</span>
                  </div>

                  {/* FULLSCREEN ZOOM */}

                  <button
                    className="aura-main-zoom"
                    onClick={(e) => {
                      e.stopPropagation();

                      openImage(index);
                    }}
                    aria-label={`Open ${item.label} fullscreen`}
                  >
                    <Maximize2 size={20} />
                  </button>

                  {/* NAVIGATION */}

                  {position === 0 && (
                    <>
                      <button
                        className="aura-gallery-arrow aura-gallery-prev"
                        onClick={(e) => {
                          e.stopPropagation();

                          changeSlide(-1);
                        }}
                        aria-label="Previous image"
                      >
                        <ChevronLeft size={24} />
                      </button>

                      <button
                        className="aura-gallery-arrow aura-gallery-next"
                        onClick={(e) => {
                          e.stopPropagation();

                          changeSlide(1);
                        }}
                        aria-label="Next image"
                      >
                        <ChevronRight size={24} />
                      </button>
                    </>
                  )}
                </LensPanel>
              </div>
            );
          })}
        </div>

        {/* CAROUSEL FOOTER */}

        <div className="aura-gallery-footer">
          <div className="aura-progress">
            <div
              className="aura-progress-thumb"
              style={{
                left: `${(activeIndex / gallery.length) * 100}%`,
                width: `${100 / gallery.length}%`,
              }}
            />

            {gallery.map((item, index) => (
              <button
                key={item.id}
                className="aura-progress-seg"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${item.label}`}
                aria-current={activeIndex === index ? "true" : undefined}
              />
            ))}
          </div>

          {/* FABRIC MAGNIFIER */}

          <button
            type="button"
            className={`aura-lens-toggle ${lensMode ? "active" : ""}`}
            onClick={() => setLensMode((value) => !value)}
            aria-pressed={lensMode}
          >
            <Search size={18} />

            <span>
              {lensMode
                ? "Turn off fabric magnifier"
                : "Examine the fabric closely"}
            </span>

            <i className="aura-lens-switch" aria-hidden="true" />
          </button>
        </div>
      </section>

      <ProductPurchaseSection
        image="/images/products/bedding-set.jpg"
        productName={product.name}
      />

      {/* CUSTOMER REVIEWS */}

      <CustomerReviews />

      {/* COMPLETE THE LOOK */}

      <CompleteTheLook
        productImage="/images/products/bed-1.jpg"
        onAddExtra={addExtraItem}
      />

      {/* RECOMMENDED FOR YOU */}

      <RecommendedForYou />

      {/* RECENTLY VIEWED */}

      <RecentlyViewed currentProduct={recentlyViewedProduct} />

      {/* FULLSCREEN VIEWER */}

      {viewerIndex !== null && (
        <ZoomViewer
          items={gallery}
          index={viewerIndex}
          onChange={setViewerIndex}
          onClose={() => {
            setActiveIndex(viewerIndex);

            setViewerIndex(null);
          }}
        />
      )}

      {/* STICKY PURCHASE BAR */}

      <div
        className={`aura-purchase-wrapper ${
          isOrderBarHidden ? "aura-purchase-wrapper--hidden" : ""
        }`}
      >
        {/* FOOTER TRIGGER */}

        <div
          ref={footerTriggerRef}
          className="aura-footer-trigger"
          aria-hidden="true"
        />

        {/* STICKY PURCHASE BAR */}

        {!isOrderBarHidden && (
          <StickyPurchaseBar
            productName={product.name}
            productPrice={product.unitPrice}
            extraItems={extraItems}
            onChangeExtraQuantity={changeExtraQuantity}
          />
        )}
      </div>
    </div>
  );
}
