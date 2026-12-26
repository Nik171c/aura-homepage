import { useState, useRef, type TouchEvent } from "react";

import { ArrowLeft, ArrowRight, Heart, Star } from "lucide-react";

import "./mobile-bedding-showcase.css";

type MobileProduct = {
  id: number;
  name: string;
  description: string;
  material: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
};

const products: MobileProduct[] = [
  {
    id: 1,
    name: "AURA Serenity",
    description: "Duvet cover set,",
    material: "100% cotton satin",
    price: 2695,
    rating: 4,
    reviews: 437,
    image: "/images/products/set-1.jpg",
  },

  {
    id: 2,
    name: "AURA Nordlys",
    description: "Duvet cover set,",
    material: "100% cotton percale",
    price: 2495,
    rating: 4,
    reviews: 602,
    image: "/images/products/set-2.jpg",
  },

  {
    id: 3,
    name: "AURA Classic White",
    description: "Duvet cover set,",
    material: "100% premium cotton",
    price: 1995,
    rating: 4,
    reviews: 51,
    image: "/images/products/set-3.jpg",
  },

  {
    id: 4,
    name: "AURA Autumn",
    description: "Duvet cover set,",
    material: "100% cotton satin",
    price: 2295,
    rating: 4,
    reviews: 204,
    image: "/images/products/set-4.jpg",
  },
];

const FAVORITES_KEY = "aura-mobile-favorites";

function getFavorites(): number[] {
  try {
    const saved = localStorage.getItem(FAVORITES_KEY);

    if (!saved) return [];

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed)
      ? parsed.filter((id) => typeof id === "number")
      : [];
  } catch {
    return [];
  }
}

function formatPrice(price: number) {
  return `${price.toLocaleString("de-DE")},- NOK`;
}

export default function MobileBeddingShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);

  const [favorites, setFavorites] = useState<number[]>(getFavorites);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const totalProducts = products.length;

  const previousIndex = (activeIndex - 1 + totalProducts) % totalProducts;

  const nextIndex = (activeIndex + 1) % totalProducts;

  const activeProduct = products[activeIndex];

  const previousProduct = products[previousIndex];

  const nextProduct = products[nextIndex];

  // PREVIOUS SLIDE

  function previousSlide() {
    setActiveIndex((current) => (current - 1 + totalProducts) % totalProducts);
  }

  // NEXT SLIDE

  function nextSlide() {
    setActiveIndex((current) => (current + 1) % totalProducts);
  }

  // FAVORITES

  function toggleFavorite(id: number) {
    const updated = favorites.includes(id)
      ? favorites.filter((item) => item !== id)
      : [...favorites, id];

    setFavorites(updated);

    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    } catch {
      // Избранное остаётся доступным в текущей сессии.
    }
  }

  // TOUCH START

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    if (event.touches.length !== 1) {
      touchStartX.current = null;
      touchStartY.current = null;
      return;
    }

    touchStartX.current = event.touches[0].clientX;
    touchStartY.current = event.touches[0].clientY;
  }

  // TOUCH END

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (touchStartX.current === null || touchStartY.current === null) {
      return;
    }

    const endX = event.changedTouches[0].clientX;
    const endY = event.changedTouches[0].clientY;

    const differenceX = touchStartX.current - endX;
    const differenceY = touchStartY.current - endY;

    touchStartX.current = null;
    touchStartY.current = null;

    if (
      Math.abs(differenceX) < 40 ||
      Math.abs(differenceX) <= Math.abs(differenceY)
    ) {
      return;
    }

    if (differenceX > 0) {
      nextSlide();
    } else {
      previousSlide();
    }
  }

  return (
    <section
      className="mobile-bedding"
      id="aura-products"
      aria-labelledby="mobile-bedding-title"
    >
      {/* ОБЯЗАТЕЛЬНЫЙ ЗАГОЛОВОК */}

      <div className="mobile-bedding-header">
        <h2 id="mobile-bedding-title">
          Premium bedding solutions for luxury hotels, boutique resorts and
          private retreats.
        </h2>
      </div>

      {/* CAROUSEL */}

      <div
        className="mobile-bedding-carousel"
        role="region"
        aria-label="Bedding collection"
        aria-roledescription="carousel"
      >
        {/* IMAGES */}

        <div
          className="mobile-bedding-images"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => {
            touchStartX.current = null;
            touchStartY.current = null;
          }}
        >
          {/* PREVIOUS IMAGE */}

          <button
            type="button"
            className="mobile-bedding-side mobile-bedding-side-left"
            onClick={previousSlide}
            aria-label="Previous product"
            tabIndex={-1}
          >
            <img
              src={previousProduct.image}
              alt=""
              loading="lazy"
              draggable={false}
            />
          </button>

          {/* ACTIVE IMAGE */}

          <a
            key={activeProduct.id}
            href={`/products/${activeProduct.id}`}
            className="mobile-bedding-main-image"
          >
            <img
              src={activeProduct.image}
              alt={activeProduct.name}
              loading="lazy"
              draggable={false}
            />
          </a>

          {/* NEXT IMAGE */}

          <button
            type="button"
            className="mobile-bedding-side mobile-bedding-side-right"
            onClick={nextSlide}
            aria-label="Next product"
            tabIndex={-1}
          >
            <img
              src={nextProduct.image}
              alt=""
              loading="lazy"
              draggable={false}
            />
          </button>

          {/* LEFT ARROW */}

          <button
            type="button"
            className="mobile-bedding-arrow mobile-bedding-arrow-left"
            onClick={previousSlide}
            aria-label="Previous slide"
          >
            <ArrowLeft size={19} strokeWidth={1.4} />
          </button>

          {/* RIGHT ARROW */}

          <button
            type="button"
            className="mobile-bedding-arrow mobile-bedding-arrow-right"
            onClick={nextSlide}
            aria-label="Next slide"
          >
            <ArrowRight size={19} strokeWidth={1.4} />
          </button>
        </div>

        {/* PRODUCT INFORMATION */}

        <div
          className="mobile-bedding-info"
          key={`info-${activeProduct.id}`}
          aria-live="polite"
          aria-atomic="true"
        >
          {/* PRODUCT NAME */}

          <a
            href={`/products/${activeProduct.id}`}
            className="mobile-bedding-name"
          >
            {activeProduct.name}
          </a>

          {/* DESCRIPTION */}

          <p className="mobile-bedding-description">
            {activeProduct.description}
          </p>

          {/* MATERIAL */}

          <p className="mobile-bedding-material">{activeProduct.material}</p>

          {/* PRICE */}

          <p className="mobile-bedding-price">
            {formatPrice(activeProduct.price)}
          </p>

          {/* RATING AND FAVORITE */}

          <div className="mobile-bedding-bottom">
            <div className="mobile-bedding-rating">
              <div
                className="mobile-bedding-stars"
                aria-label={`${activeProduct.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    size={17}
                    strokeWidth={1.5}
                    fill={
                      index < activeProduct.rating ? "currentColor" : "none"
                    }
                  />
                ))}
              </div>

              <span className="mobile-bedding-reviews">
                ({activeProduct.reviews})
              </span>
            </div>

            {/* FAVORITE BUTTON */}

            <button
              type="button"
              className={`mobile-bedding-favorite ${
                favorites.includes(activeProduct.id) ? "is-active" : ""
              }`}
              onClick={() => toggleFavorite(activeProduct.id)}
              aria-label="Add to favorites"
              aria-pressed={favorites.includes(activeProduct.id)}
            >
              <Heart
                size={25}
                strokeWidth={1.5}
                fill={
                  favorites.includes(activeProduct.id) ? "currentColor" : "none"
                }
              />
            </button>
          </div>
        </div>

        {/* PROGRESS BAR */}

        <div className="mobile-bedding-progress" aria-hidden="true">
          <div
            className="mobile-bedding-progress-active"
            style={{
              width: `${100 / totalProducts}%`,
              transform: `translateX(${activeIndex * 100}%)`,
            }}
          />
        </div>
      </div>
    </section>
  );
}
