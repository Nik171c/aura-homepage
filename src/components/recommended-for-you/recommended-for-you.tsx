import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import "./recommended-for-you.css";

type Product = {
  id: number;
  name: string;
  description: string;
  price: string;
  rating: number;
  reviews: number;
  image: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "SOVA Serenity",
    description: "Duvet cover set, 100% cotton satin",
    price: "2.695,-",
    rating: 4,
    reviews: 437,
    image: "/images/products/set-1.jpg",
  },
  {
    id: 2,
    name: "SOVA Classic White",
    description: "Duvet cover set, 100% premium cotton",
    price: "1.995,-",
    rating: 4,
    reviews: 51,
    image: "/images/products/set-2.jpg",
  },
  {
    id: 3,
    name: "SOVA Nordlys",
    description: "Duvet cover set, cotton percale",
    price: "2.495,-",
    rating: 4,
    reviews: 602,
    image: "/images/products/set-3.jpg",
  },
  {
    id: 4,
    name: "SOVA Autumn",
    description: "Duvet cover set, 100% cotton satin",
    price: "2.295,-",
    rating: 4,
    reviews: 204,
    image: "/images/products/set-4.jpg",
  },
  {
    id: 5,
    name: "SOVA Linen",
    description: "Duvet cover set, linen blend",
    price: "3.495,-",
    rating: 4,
    reviews: 178,
    image: "/images/products/bedding-set.jpg",
  },
];

export default function RecommendedForYou() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const [favorites, setFavorites] = useState<number[]>([]);
  const [activeSlide, setActiveSlide] = useState(0);
  const [maxSlides, setMaxSlides] = useState(1);

  const updateCarousel = () => {
    const element = carouselRef.current;
    if (!element) return;

    const maxScroll = element.scrollWidth - element.clientWidth;

    if (maxScroll <= 0) {
      setActiveSlide(0);
      setMaxSlides(1);
      return;
    }

    const cardWidth =
      element.querySelector(".recommended-card")?.getBoundingClientRect()
        .width || 1;

    const step = cardWidth + 8;
    const total = Math.max(1, Math.ceil(maxScroll / step) + 1);

    setMaxSlides(total);

    const current = Math.round(element.scrollLeft / step);
    setActiveSlide(Math.min(current, total - 1));
  };

  useEffect(() => {
    updateCarousel();

    window.addEventListener("resize", updateCarousel);

    return () => {
      window.removeEventListener("resize", updateCarousel);
    };
  }, []);

  const scrollCarousel = (direction: number) => {
    const element = carouselRef.current;
    if (!element) return;

    const card = element.querySelector(".recommended-card");
    if (!card) return;

    const gap = 8;
    const step = card.getBoundingClientRect().width + gap;

    element.scrollBy({
      left: direction * step,
      behavior: "smooth",
    });
  };

  const toggleFavorite = (id: number) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const goToSlide = (index: number) => {
    const element = carouselRef.current;
    if (!element) return;

    const card = element.querySelector(".recommended-card");
    if (!card) return;

    const step = card.getBoundingClientRect().width + 8;

    element.scrollTo({
      left: step * index,
      behavior: "smooth",
    });
  };

  return (
    <section className="recommended-section">
      <div className="recommended-header">
        <h2>Recommended for you</h2>
      </div>

      <div className="recommended-carousel-wrapper">
        <button
          className="recommended-arrow recommended-arrow-left"
          onClick={() => scrollCarousel(-1)}
          aria-label="Previous products"
          type="button"
        >
          <ChevronLeft size={22} />
        </button>

        <div
          className="recommended-track"
          ref={carouselRef}
          onScroll={updateCarousel}
        >
          {products.map((product) => (
            <article className="recommended-card" key={product.id}>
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

              <div className="recommended-info">
                <a
                  href={`/products/${product.id}`}
                  className="recommended-product-name"
                >
                  {product.name}
                </a>

                <p className="recommended-description">{product.description}</p>

                <div className="recommended-price">
                  <strong>{product.price}</strong>
                  <span>NOK</span>
                </div>

                <div className="recommended-bottom">
                  <div className="recommended-rating">
                    <div
                      className="recommended-stars"
                      aria-label={`${product.rating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, index) => (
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

                    <a
                      href={`/products/${product.id}#reviews`}
                      className="recommended-reviews"
                    >
                      ({product.reviews})
                    </a>
                  </div>

                  <button
                    type="button"
                    className={`recommended-favorite ${
                      favorites.includes(product.id) ? "is-favorite" : ""
                    }`}
                    onClick={() => toggleFavorite(product.id)}
                    aria-label={`Add ${product.name} to favorites`}
                    aria-pressed={favorites.includes(product.id)}
                  >
                    <Heart
                      size={21}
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

        <button
          className="recommended-arrow recommended-arrow-right"
          onClick={() => scrollCarousel(1)}
          aria-label="Next products"
          type="button"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      <div className="recommended-pagination">
        {Array.from({ length: maxSlides }).map((_, index) => (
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
    </section>
  );
}
