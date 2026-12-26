import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "./recently-viewed.css";
import ProductCardInfo from "./product-card-info";

/* =========================================
   TYPES
========================================= */

export type ViewedProduct = {
  id: string | number;
  name: string;
  rating: number;
  reviews: number;
  description: string;
  price: string;
  image: string;
  href?: string;
};

type Props = {
  currentProduct?: ViewedProduct;
};

/* =========================================
   SETTINGS
========================================= */

const STORAGE_KEY = "sova-recently-viewed";
const MAX_PRODUCTS = 12;

/* =========================================
   RECENTLY VIEWED
========================================= */

export default function RecentlyViewed({ currentProduct }: Props) {
  const [products, setProducts] = useState<ViewedProduct[]>([]);

  const trackRef = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);

  const [canScrollRight, setCanScrollRight] = useState(false);

  /* =========================================
   LOAD VIEWING HISTORY
========================================= */

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      const parsed = saved ? JSON.parse(saved) : [];

      const previous: ViewedProduct[] = Array.isArray(parsed) ? parsed : [];

      /* CATALOG PAGE */

      if (!currentProduct) {
        setProducts(previous.slice(0, MAX_PRODUCTS));

        return;
      }

      /* PRODUCT DETAIL PAGE */

      const updated = [
        currentProduct,

        ...previous.filter(
          (item) => String(item.id) !== String(currentProduct.id),
        ),
      ].slice(0, MAX_PRODUCTS);

      setProducts(updated);

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error("Recently viewed error:", error);

      setProducts(currentProduct ? [currentProduct] : []);
    }
  }, [currentProduct]);

  /* =========================================
     CHECK ARROWS
  ========================================= */

  useEffect(() => {
    const track = trackRef.current;

    if (!track) return;

    const updateArrows = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;

      setCanScrollLeft(track.scrollLeft > 2);

      setCanScrollRight(track.scrollLeft < maxScroll - 2);
    };

    updateArrows();

    track.addEventListener("scroll", updateArrows, {
      passive: true,
    });

    const observer = new ResizeObserver(updateArrows);

    observer.observe(track);

    if (track.firstElementChild) {
      observer.observe(track.firstElementChild);
    }

    return () => {
      track.removeEventListener("scroll", updateArrows);

      observer.disconnect();
    };
  }, [products]);

  /* =========================================
     SCROLL PRODUCTS
  ========================================= */

  const scrollProducts = (direction: number) => {
    const track = trackRef.current;

    if (!track) return;

    const card = track.querySelector<HTMLElement>(".recently-viewed-card");

    if (!card) return;

    const cardWidth = card.getBoundingClientRect().width;

    const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;

    track.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: "smooth",
    });
  };

  /* =========================================
     EMPTY STATE
  ========================================= */

  if (products.length === 0) return null;

  /* =========================================
     RENDER
  ========================================= */

  return (
    <section className="recently-viewed-section">
      {/* HEADER */}

      <div className="recently-viewed-header">
        <h2>Recently Viewed</h2>

        {/* NAVIGATION ARROWS */}

        <div className="recently-viewed-arrows">
          {/* PREVIOUS */}

          <button
            type="button"
            className="recently-viewed-prev"
            onClick={() => scrollProducts(-1)}
            disabled={!canScrollLeft}
            aria-label="Previous products"
          >
            <ChevronLeft size={18} strokeWidth={1.5} />
          </button>

          {/* NEXT */}

          <button
            type="button"
            className="recently-viewed-next"
            onClick={() => scrollProducts(1)}
            disabled={!canScrollRight}
            aria-label="Next products"
          >
            <ChevronRight size={18} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* =====================================
          PRODUCTS CAROUSEL
      ===================================== */}

      <div className="recently-viewed-track" ref={trackRef}>
        {products.map((product) => (
          <article className="recently-viewed-card" key={product.id}>
            {/* PRODUCT IMAGE */}

            <a
              href={`/products/${product.id}`}
              className="aura-product-image-wrapper"
              data-aura-product-photo
            >
              <img src={product.image} alt={product.name} loading="lazy" />
            </a>

            {/* PRODUCT INFORMATION */}

            <ProductCardInfo
              name={product.name}
              description={product.description}
              price={product.price}
              rating={product.rating}
              reviews={product.reviews}
              href={product.href || `/products/${product.id}`}
            />
          </article>
        ))}
      </div>

      {/* DIVIDER */}

      <div className="recently-viewed-divider" />
    </section>
  );
}
