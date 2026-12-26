import { ArrowUpRight, Star } from "lucide-react";

import "./testimonials.css";
function Instagram({
  size = 24,
  strokeWidth = 1.5,
}: {
  size?: number;
  strokeWidth?: number;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* =========================================
   TYPES
========================================= */

type InstagramReview = {
  name: string;
  avatar: string;
  date: string;
  rating: number;
  text: string;
};

type InstagramPost = {
  id: number;
  image: string;
  alt: string;
  url?: string;
  review?: InstagramReview;
};

/* =========================================
   INSTAGRAM SETTINGS
========================================= */

// Replace with the official AURA Instagram URL.
const INSTAGRAM_URL = "https://www.instagram.com/";

/* =========================================
   DEMO INSTAGRAM POSTS
========================================= */

const posts: InstagramPost[] = [
  {
    id: 1,
    image: "/images/instagram/bedding-1.jpg",
    alt: "White cotton bedding in a cosy bedroom",
    review: {
      name: "Ingrid H.",
      avatar: "/images/instagram/avatar-1.jpg",
      date: "2 weeks ago",
      rating: 5,
      text: "Still feels incredibly soft after several washes. Really happy with the quality!",
    },
  },
  {
    id: 2,
    image: "/images/instagram/hammock-1.jpg",
    alt: "Relaxing in a cotton hammock",
  },
  {
    id: 3,
    image: "/images/instagram/curtains-1.jpg",
    alt: "Natural linen curtains in morning sunlight",
  },
  {
    id: 4,
    image: "/images/instagram/macrame-1.jpg",
    alt: "Handmade macrame wall decoration",
  },
  {
    id: 5,
    image: "/images/instagram/bedding-2.jpg",
    alt: "Botanical blue bedding in a Scandinavian home",
    review: {
      name: "Maria S.",
      avatar: "/images/instagram/avatar-2.jpg",
      date: "5 days ago",
      rating: 5,
      text: "Love the blue botanical print. It makes our bedroom feel so calm and cosy.",
    },
  },
  {
    id: 6,
    image: "/images/instagram/bedding-3.jpg",
    alt: "Arranging cotton pillows on a bed",
  },
  {
    id: 7,
    image: "/images/instagram/hammock-2.jpg",
    alt: "Cotton hammock overlooking a Norwegian fjord",
  },
  {
    id: 8,
    image: "/images/instagram/towels-1.jpg",
    alt: "Soft white cotton towels",
    review: {
      name: "Thomas L.",
      avatar: "/images/instagram/avatar-3.jpg",
      date: "1 week ago",
      rating: 5,
      text: "Lovely thick cotton and a beautiful finish. Exactly what we wanted for our cabin.",
    },
  },
  {
    id: 9,
    image: "/images/instagram/macrame-2.jpg",
    alt: "Macrame decoration in a Nordic interior",
  },
  {
    id: 10,
    image: "/images/instagram/bedding-4.jpg",
    alt: "A peaceful breakfast in bed",
  },
];

/* =========================================
   INSTAGRAM POST CARD
========================================= */

function InstagramPostCard({ post }: { post: InstagramPost }) {
  const content = (
    <>
      <img
        className="aura-instagram-image"
        src={post.image}
        alt={post.alt}
        loading="lazy"
        decoding="async"
        width={600}
        height={560}
      />

      <div className="aura-instagram-icon">
        <Instagram size={19} strokeWidth={1.5} />
      </div>

      {post.review && (
        <div className="aura-instagram-review">
          <div className="aura-instagram-review-header">
            <img
              className="aura-instagram-avatar"
              src={post.review.avatar}
              alt=""
              loading="lazy"
              width={36}
              height={36}
            />

            <div className="aura-instagram-user">
              <div className="aura-instagram-user-info">
                <span className="aura-instagram-name">{post.review.name}</span>

                <span className="aura-instagram-date">
                  · {post.review.date}
                </span>
              </div>

              <div
                className="aura-instagram-stars"
                aria-label={`${post.review.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    size={13}
                    strokeWidth={1}
                    fill={index < post.review!.rating ? "currentColor" : "none"}
                  />
                ))}
              </div>
            </div>
          </div>

          <p className="aura-instagram-review-text">{post.review.text}</p>
        </div>
      )}

      {post.url && (
        <div className="aura-instagram-hover">
          <Instagram size={27} strokeWidth={1.4} />

          <span>
            View on Instagram
            <ArrowUpRight size={14} />
          </span>
        </div>
      )}
    </>
  );

  if (post.url) {
    return (
      <a
        href={post.url}
        target="_blank"
        rel="noopener noreferrer"
        className="aura-instagram-post"
        aria-label={`View Instagram post: ${post.alt}`}
      >
        {content}
      </a>
    );
  }

  return <article className="aura-instagram-post">{content}</article>;
}

/* =========================================
   MAIN TESTIMONIALS COMPONENT
========================================= */

export default function Testimonials() {
  return (
    <section className="aura-instagram" aria-labelledby="aura-instagram-title">
      <div className="aura-instagram-container">
        {/* SECTION HEADER */}

        <header className="aura-instagram-header">
          <h2 id="aura-instagram-title">AURA on Instagram</h2>

          <div className="aura-instagram-subtitle">
            <Instagram size={20} strokeWidth={1.5} />

            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              @aura
            </a>

            <span className="aura-instagram-dot">·</span>

            <span>
              Share your moments with <strong>#AURAinYourHome</strong>
            </span>
          </div>
        </header>

        {/* INSTAGRAM GRID */}

        <div className="aura-instagram-grid">
          {posts.map((post) => (
            <InstagramPostCard key={post.id} post={post} />
          ))}
        </div>

        {/* INSTAGRAM BUTTON */}

        <div className="aura-instagram-footer">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="aura-instagram-button"
          >
            Explore on Instagram
            <ArrowUpRight size={17} strokeWidth={1.5} />
          </a>

          <span className="aura-instagram-hashtag">#AURAinYourHome</span>

          <small className="aura-instagram-demo">
            Illustrative feed · Sample reviews
          </small>
        </div>
      </div>
    </section>
  );
}
