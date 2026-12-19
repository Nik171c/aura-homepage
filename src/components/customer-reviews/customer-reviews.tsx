import { useEffect, useState } from "react";
import {
  X,
  ThumbsUp,
  ThumbsDown,
  ShieldCheck,
  SlidersHorizontal,
  ArrowDownWideNarrow,
} from "lucide-react";
import "./customer-reviews.css";

type Review = {
  id: number;
  name: string;
  country: string;
  date: string;
  rating: number;
  title: string;
  text: string;
  images: string[];
  verified: boolean;
  helpful: number;
};

const reviews: Review[] = [
  {
    id: 1,
    name: "Anna",
    country: "Norway",
    date: "12 December 2026",
    rating: 5,
    title: "Excellent product",
    text: "Beautiful quality, soft cotton and an elegant finish. The bedding feels luxurious and looks wonderful in our bedroom.",
    images: [
      "https://www.kensingtonsbedding.co.uk/cdn/shop/articles/Luxury_Bed_Linen_Bedding_Sets_1e98df0a-3c86-4126-bb16-b64da32d57a8.webp?v=1781498943",
      "https://media.thewhitecompany.com/i/white/TT_IN_THE_MAKING_JOUR_IMG1?%24mobile-image%24=&fmt=auto",
      "https://magnolia.com/cdn/shop/files/IPRS-030QOWMELSS-FOWCLDUV-FQ_b80fca7e-a02d-445b-99c8-2372505d00d1.jpg?v=1682427129&width=1946",
    ],
    verified: true,
    helpful: 9,
  },
  {
    id: 2,
    name: "Sophie",
    country: "United Kingdom",
    date: "8 December 2026",
    rating: 5,
    title: "Beautiful hotel quality",
    text: "The fabric is wonderfully soft and the finish is beautiful. It gives our bedroom a lovely luxury hotel feeling.",
    images: [
      "https://luxecosy.com/cdn/shop/files/Bettwaesche-Made-in-Germany-Luxecosy.webp?v=1740229008&width=1200",
      "https://hrd-live.cdn.scayle.cloud/images/5efd3934d76ea7ca759ae77dfef90779.jpg?quality=75",
    ],
    verified: true,
    helpful: 6,
  },
  {
    id: 3,
    name: "Maria",
    country: "Germany",
    date: "2 December 2026",
    rating: 5,
    title: "A wonderful investment",
    text: "Elegant design, beautiful texture and excellent comfort. I am very happy with this bedding set.",
    images: [
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/837674841.jpg?k=843ff59febb42bdb5b033d963fa6a81109f890aaf88d7e3a0d29b75f12dbdc81&o=",
      "https://www.home-interior.at/media/og_share/2025_naturhotel_forsthofgut_family-174.jpg?ts=1754474841",
    ],
    verified: true,
    helpful: 12,
  },
];

const StarRating = ({ rating }: { rating: number }) => (
  <div className="cr-stars" aria-label={`${rating} out of 5 stars`}>
    {"★★★★★".split("").map((star, index) => (
      <span key={index} className={index < rating ? "filled" : ""}>
        {star}
      </span>
    ))}
  </div>
);

export default function CustomerReviews() {
  const [isOpen, setIsOpen] = useState(false);
  const [country, setCountry] = useState("All");
  const [sort, setSort] = useState("newest");
  const [filterRating, setFilterRating] = useState("all");
  const [helpful, setHelpful] = useState<number[]>([]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  const filteredReviews = reviews
    .filter((review) => country === "All" || review.country === country)
    .filter(
      (review) =>
        filterRating === "all" || review.rating === Number(filterRating),
    )
    .sort((a, b) => (sort === "newest" ? b.id - a.id : a.id - b.id));

  const toggleHelpful = (id: number) => {
    setHelpful((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <section className="cr-section" id="customer-reviews">
      <h2 className="cr-heading">What Our Customers Say</h2>

      <div className="cr-summary">
        <div className="cr-average">
          <span className="cr-big-number">4.8/5</span>
          <StarRating rating={5} />
          <p>Based on 91 reviews</p>
        </div>

        <div className="cr-preview-list">
          {reviews.map((review) => (
            <article className="cr-preview-card" key={review.id}>
              <h3>{review.title}</h3>
              <StarRating rating={review.rating} />
              <p>{review.text}</p>

              <div className="cr-preview-images">
                {review.images.slice(0, 1).map((image) => (
                  <img
                    key={image}
                    src={image}
                    alt={`Bedding photo accompanying review by ${review.name}`}
                    loading="lazy"
                  />
                ))}
              </div>

              <span className="cr-author">
                {review.name}, {review.country}
              </span>
            </article>
          ))}
        </div>
      </div>

      <button
        className="cr-show-all"
        type="button"
        onClick={() => setIsOpen(true)}
      >
        Reviews — Show all reviews
      </button>

      {isOpen && (
        <div
          className="cr-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsOpen(false);
            }
          }}
        >
          <div
            className="cr-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cr-modal-title"
          >
            <button
              className="cr-close"
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close reviews"
            >
              <X size={25} />
            </button>

            <aside className="cr-modal-sidebar">
              <span className="cr-big-number">4.8</span>
              <StarRating rating={5} />
              <p>Based on 91 reviews</p>

              <div className="cr-rating-bars">
                {[5, 4, 3, 2, 1].map((number) => (
                  <div key={number} className="cr-rating-row">
                    <span>{number} ★</span>
                    <div className="cr-rating-track">
                      <span
                        style={{
                          width: `${number === 5 ? 82 : number === 4 ? 12 : 3}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <p className="cr-verified-stat">
                <ShieldCheck size={17} />
                98% Verified reviews
              </p>
            </aside>

            <main className="cr-modal-main">
              <h2 id="cr-modal-title">Customer reviews</h2>

              <div className="cr-controls">
                <label>
                  <SlidersHorizontal size={16} />
                  Rating
                  <select
                    value={filterRating}
                    onChange={(e) => setFilterRating(e.target.value)}
                  >
                    <option value="all">All ratings</option>
                    <option value="5">5 stars</option>
                    <option value="4">4 stars</option>
                    <option value="3">3 stars</option>
                  </select>
                </label>

                <label>
                  <ArrowDownWideNarrow size={16} />
                  Sort by
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                  >
                    <option value="newest">Newest</option>
                    <option value="oldest">Oldest</option>
                  </select>
                </label>
              </div>

              <div className="cr-country-tabs">
                {["All", "Norway", "United Kingdom", "Germany"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={country === item ? "active" : ""}
                    onClick={() => setCountry(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="cr-full-reviews">
                {filteredReviews.length === 0 ? (
                  <p>No reviews found.</p>
                ) : (
                  filteredReviews.map((review) => (
                    <article className="cr-full-card" key={review.id}>
                      <div className="cr-review-top">
                        <StarRating rating={review.rating} />
                        <span>
                          {review.date} · {review.country}
                        </span>
                      </div>

                      <h3>{review.title}</h3>
                      <p>{review.text}</p>

                      {review.verified && (
                        <span className="cr-verified">
                          <ShieldCheck size={15} />
                          Verified purchase
                        </span>
                      )}

                      <strong className="cr-reviewer">{review.name}</strong>

                      <h4>Customer photos</h4>

                      <div className="cr-photo-gallery">
                        {review.images.map((image, index) => (
                          <img
                            key={image}
                            src={image}
                            alt={`Review photo ${index + 1} by ${review.name}`}
                            loading="lazy"
                          />
                        ))}
                      </div>

                      <div className="cr-helpful">
                        <strong>Is this review helpful?</strong>

                        <div>
                          <button
                            type="button"
                            className={
                              helpful.includes(review.id) ? "selected" : ""
                            }
                            onClick={() => toggleHelpful(review.id)}
                          >
                            <ThumbsUp size={16} />
                            Yes (
                            {review.helpful +
                              (helpful.includes(review.id) ? 1 : 0)}
                            )
                          </button>

                          <button type="button">
                            <ThumbsDown size={16} />
                            No (0)
                          </button>
                        </div>
                      </div>

                      <button className="cr-report" type="button">
                        Report review
                      </button>
                    </article>
                  ))
                )}
              </div>
            </main>
          </div>
        </div>
      )}
    </section>
  );
}
