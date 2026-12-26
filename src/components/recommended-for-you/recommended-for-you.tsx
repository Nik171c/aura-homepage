import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";

import "./recommended-for-you.css";

import { beddingProducts as products } from "../../data/bedding-products";

/* =========================================
   RECOMMENDED FOR YOU
========================================= */

export default function RecommendedForYou() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const [favorites, setFavorites] = useState<number[]>([]);

  const [activeSlide, setActiveSlide] = useState(0);

  const [maxSlides, setMaxSlides] = useState(1);

  /* =========================================
     UPDATE CAROUSEL
  ========================================= */

  const updateCarousel = () => {
    const element = carouselRef.current;

    if (!element) return;

    const card = element.querySelector<HTMLElement>(".recommended-card");

    if (!card) return;

    const gap = parseFloat(window.getComputedStyle(element).columnGap) || 0;

    const cardWidth = card.getBoundingClientRect().width;

    const step = cardWidth + gap;

    const maxScroll = element.scrollWidth - element.clientWidth;

    if (maxScroll <= 2 || step <= 0) {
      setActiveSlide(0);
      setMaxSlides(1);

      return;
    }

    const total = Math.ceil((maxScroll - 2) / step) + 1;

    const isLastSlide = element.scrollLeft >= maxScroll - 2;

    const current = isLastSlide
      ? total - 1
      : Math.round(element.scrollLeft / step);

    setMaxSlides(total);

    setActiveSlide(Math.max(0, Math.min(current, total - 1)));
  };

  /* =========================================
     INITIALIZE CAROUSEL
  ========================================= */

  useEffect(() => {
    const element = carouselRef.current;

    if (!element) return;

    updateCarousel();

    const observer = new ResizeObserver(updateCarousel);

    observer.observe(element);

    const firstCard = element.querySelector<HTMLElement>(".recommended-card");

    if (firstCard) {
      observer.observe(firstCard);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  /* =========================================
     GO TO SELECTED SLIDE
  ========================================= */

  const goToSlide = (index: number) => {
    const element = carouselRef.current;

    if (!element) return;

    const card = element.querySelector<HTMLElement>(".recommended-card");

    if (!card) return;

    const gap = parseFloat(window.getComputedStyle(element).columnGap) || 0;

    const cardWidth = card.getBoundingClientRect().width;

    const step = cardWidth + gap;

    const maxScroll = Math.max(0, element.scrollWidth - element.clientWidth);

    const targetIndex = Math.max(0, Math.min(index, maxSlides - 1));

    element.scrollTo({
      left: Math.min(targetIndex * step, maxScroll),

      behavior: "smooth",
    });
  };

  /* =========================================
     PREVIOUS / NEXT PRODUCT
  ========================================= */

  const scrollCarousel = (direction: number) => {
    goToSlide(activeSlide + direction);
  };

  /* =========================================
     FAVORITES
  ========================================= */

  const toggleFavorite = (id: number) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  /* =========================================
     RENDER
  ========================================= */

  return (
    <section className="recommended-section">
      {/* HEADER */}

      <div className="recommended-header">
        <h2>Recommended for you</h2>
      </div>

      {/* =====================================
          CAROUSEL
      ===================================== */}

      <div className="recommended-carousel-wrapper">
        {/* LEFT ARROW */}

        <button
          type="button"
          className="recommended-arrow recommended-arrow-left"
          onClick={() => scrollCarousel(-1)}
          disabled={activeSlide === 0}
          aria-label="Previous products"
        >
          <ChevronLeft size={22} strokeWidth={1.5} />
        </button>

        {/* ===================================
            PRODUCTS TRACK
        =================================== */}

        <div
          className="recommended-track"
          ref={carouselRef}
          onScroll={updateCarousel}
        >
          {products.map((product) => (
            <article className="recommended-card" key={product.id}>
              {/* PRODUCT IMAGE */}

              <a
                className="recommended-image-link"
                href={`/products/${product.id}`}
                aria-label={`View ${product.name}`}
              >
                <img
                  src={product.image}
                  alt={`${product.name} bedding set in a bedroom`}
                  className="recommended-image"
                  loading="lazy"
                />
              </a>

              {/* =================================
                  PRODUCT INFORMATION
              ================================= */}

              <div className="recommended-info">
                {/* PRODUCT NAME */}

                <a
                  href={`/products/${product.id}`}
                  className="recommended-product-name"
                >
                  {product.name}
                </a>

                {/* DESCRIPTION */}

                <p className="recommended-description">{product.description}</p>

                {/* PRICE */}

                <div className="recommended-price">
                  <strong>{product.price}</strong>

                  <span>NOK</span>
                </div>

                {/* ===============================
                    RATING + REVIEWS + FAVORITE
                =============================== */}

                <div className="recommended-bottom">
                  <div className="recommended-rating">
                    {/* STARS */}

                    <div
                      className="recommended-stars"
                      aria-label={`${product.rating} out of 5 stars`}
                    >
                      {Array.from({
                        length: 5,
                      }).map((_, index) => (
                        <span
                          key={index}
                          className={
                            index < product.rating
                              ? "star-filled"
                              : "star-empty"
                          }
                        >
                          ★
                        </span>
                      ))}
                    </div>

                    {/* REVIEWS */}

                    <a
                      href={`/products/${product.id}#reviews`}
                      className="recommended-reviews"
                    >
                      ({product.reviews})
                    </a>
                  </div>

                  {/* FAVORITE BUTTON */}

                  <button
                    type="button"
                    className={`recommended-favorite ${
                      favorites.includes(product.id) ? "is-favorite" : ""
                    }`}
                    onClick={() => toggleFavorite(product.id)}
                    aria-label={
                      favorites.includes(product.id)
                        ? `Remove ${product.name} from favorites`
                        : `Add ${product.name} to favorites`
                    }
                    aria-pressed={favorites.includes(product.id)}
                  >
                    <Heart
                      size={21}
                      strokeWidth={1.5}
                      fill={
                        favorites.includes(product.id) ? "currentColor" : "none"
                      }
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* RIGHT ARROW */}

        <button
          type="button"
          className="recommended-arrow recommended-arrow-right"
          onClick={() => scrollCarousel(1)}
          disabled={activeSlide >= maxSlides - 1}
          aria-label="Next products"
        >
          <ChevronRight size={22} strokeWidth={1.5} />
        </button>
      </div>

      {/* =====================================
          BOTTOM PAGINATION
      ===================================== */}

      {maxSlides > 1 && (
        <div className="recommended-pagination">
          {Array.from({
            length: maxSlides,
          }).map((_, index) => (
            <button
              key={index}
              type="button"
              className={`recommended-pagination-line ${
                activeSlide === index ? "active" : ""
              }`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeSlide === index ? "true" : undefined}
            />
          ))}
        </div>
      )}
    </section>
  );
}
