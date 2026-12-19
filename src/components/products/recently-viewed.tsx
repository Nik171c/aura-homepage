import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./recently-viewed.css";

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
  currentProduct: ViewedProduct;
};

const STORAGE_KEY = "sova-recently-viewed";
const MAX_PRODUCTS = 5;

export default function RecentlyViewed({ currentProduct }: Props) {
  const [products, setProducts] = useState<ViewedProduct[]>([]);
  const trackRef = useRef<HTMLDivElement>(null);

  // Load and update viewing history
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const previous: ViewedProduct[] = saved ? JSON.parse(saved) : [];

      const updated = [
        currentProduct,
        ...previous.filter(
          (item) => String(item.id) !== String(currentProduct.id),
        ),
      ].slice(0, MAX_PRODUCTS);

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

      setProducts(updated);
    } catch (error) {
      console.error("Recently viewed error:", error);
    }
  }, [currentProduct]);

  const scroll = (direction: number) => {
    if (!trackRef.current) return;

    trackRef.current.scrollBy({
      left: direction * trackRef.current.clientWidth * 0.75,
      behavior: "smooth",
    });
  };

  if (products.length === 0) return null;

  return (
    <section className="recently-viewed-section">
      <div className="recently-viewed-header">
        <h2>Recently Viewed</h2>

        <div className="recently-viewed-arrows">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Previous products"
          >
            <ChevronLeft size={19} />
          </button>

          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Next products"
          >
            <ChevronRight size={19} />
          </button>
        </div>
      </div>

      <div className="recently-viewed-track" ref={trackRef}>
        {products.map((product) => (
          <article className="recently-viewed-card" key={product.id}>
            <a
              href={product.href || `/products/${product.id}`}
              className="recently-viewed-image-link"
            >
              <img src={product.image} alt={product.name} loading="lazy" />
            </a>

            <div className="recently-viewed-info">
              <a
                href={product.href || `/products/${product.id}`}
                className="recently-viewed-name"
              >
                {product.name}
              </a>

              <p>{product.description}</p>

              <div className="recently-viewed-price">
                {product.price} <span>NOK</span>
              </div>
              <div className="recently-viewed-rating">
                <span className="rating-stars">
                  {"★".repeat(product.rating)}
                  {"☆".repeat(5 - product.rating)}
                </span>

                <span className="rating-reviews">({product.reviews})</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="recently-viewed-divider" />
    </section>
  );
}
