import { Layers, RectangleHorizontal } from "lucide-react";
import "./bedroom-showcase.css";

const products = [
  {
    id: "aura-bedroom-pillowcase-50x70",
    label: "Pillowcase",
    name: "AURA White Pillowcase",
    size: "50 × 70 cm",
    kind: "pillow",
    labelX: 25,
    labelY: 31,
    pointX: 30,
    pointY: 45,
  },
  {
    id: "aura-bedroom-pillowcase-70x100",
    label: "Pillowcase",
    name: "AURA White Pillowcase",
    size: "70 × 100 cm",
    kind: "pillow",
    labelX: 77,
    labelY: 29,
    pointX: 67,
    pointY: 40,
  },
  {
    id: "aura-bedroom-duvet-cover-200x220",
    label: "Duvet Cover",
    name: "AURA White Duvet Cover",
    size: "200 × 220 cm",
    kind: "duvet",
    labelX: 40,
    labelY: 59,
    pointX: 21,
    pointY: 69,
  },
] as const;

export default function BedroomShowcase() {
  return (
    <section
      className="aura-bedroom-showcase"
      aria-label="Shop the AURA bedroom"
    >
      <div className="aura-bedroom-scene">
        {/* BEDROOM IMAGE */}

        <img
          className="aura-bedroom-image"
          src="/images/brand/bedroom.jpg"
          alt="AURA white bedding in a warm wooden bedroom"
          loading="lazy"
          width={1024}
          height={1024}
        />

        {/* HOTSPOT CONNECTING LINES */}

        <svg
          className="aura-bedroom-connectors"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {products.map((product) => (
            <line
              key={product.id}
              x1={product.labelX}
              y1={product.labelY}
              x2={product.pointX}
              y2={product.pointY}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        {/* SHOPPABLE PRODUCT HOTSPOTS */}

        {products.map((product) => {
          const Icon = product.kind === "pillow" ? RectangleHorizontal : Layers;

          return (
            <a
              key={product.id}
              className="aura-bedroom-hotspot"
              href={`/products/1?view=${product.kind}`}
              style={{
                left: `${product.labelX}%`,
                top: `${product.labelY}%`,
              }}
              aria-label={`View ${product.name}, ${product.size}`}
            >
              <Icon className="aura-bedroom-hotspot-icon" aria-hidden="true" />

              <span className="aura-bedroom-hotspot-info">
                <strong>{product.label}</strong>
                <span>{product.size}</span>
              </span>

              <span className="aura-bedroom-hotspot-buy" aria-hidden="true">
                <span>BUY NOW</span> ›
              </span>
            </a>
          );
        })}

        {/* HOTSPOT POINTS */}

        {products.map((product) => (
          <span
            key={product.id}
            className="aura-bedroom-point"
            style={{
              left: `${product.pointX}%`,
              top: `${product.pointY}%`,
            }}
            aria-hidden="true"
          />
        ))}
      </div>
    </section>
  );
}
