import "./hospitality-cards.css";

const collections = [
  {
    id: "hotel",
    label: "HOTEL",
    title: ["Premium collections", "for a higher standard", "of hospitality."],
    description:
      "Thoughtfully crafted bedding that combines exceptional comfort, durable quality and a refined guest experience.",
    image: "/images/hero/hotel-bedding.jpg",
    alt: "White bedding in a Scandinavian hotel room",
    href: "/hotel",
    link: "Explore the hotel collection",
  },
  {
    id: "hytter",
    label: "HYTTER",
    title: ["Natural materials", "for comfort in", "nature."],
    description:
      "Natural materials, thoughtful details and timeless design bring exceptional comfort to cabins and private retreats.",
    image: "/images/hero/hytter-bedding.jpg",
    alt: "White bedding in a Norwegian cabin overlooking a fjord",
    href: "/hytter",
    link: "Explore the Hytter collection",
  },
] as const;

export default function HospitalityCards() {
  return (
    <section
      className="collections-section"
      aria-label="Hospitality collections"
    >
      <div className="collections-grid">
        {collections.map((collection) => (
          <article
            key={collection.id}
            className={`collection-card collection-card--${collection.id}`}
            aria-labelledby={`collection-title-${collection.id}`}
          >
            {/* Background photograph */}

            <img
              className="collection-image"
              src={collection.image}
              alt={collection.alt}
              loading="lazy"
              decoding="async"
            />

            {/* Gradient */}

            <div className="collection-overlay" aria-hidden="true" />

            {/* Content */}

            <div className="collection-content">
              <span className="collection-label">{collection.label}</span>

              <h2 id={`collection-title-${collection.id}`}>
                {collection.title.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h2>

              <p>{collection.description}</p>

              <a href={collection.href} className="collection-link">
                {collection.link}

                <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
