import { ArrowRight } from "lucide-react";
import "./aura-beliefs.css";

export default function AuraBeliefs() {
  return (
    <section className="aura-beliefs" aria-labelledby="aura-beliefs-title">
      {/* BACKGROUND IMAGE */}

      <div className="aura-beliefs-background" aria-hidden="true" />

      {/* CINEMATIC GRADIENT */}

      <div className="aura-beliefs-overlay" aria-hidden="true" />

      {/* CONTENT */}

      <div className="aura-beliefs-container">
        <div className="aura-beliefs-content">
          <div className="aura-beliefs-eyebrow">
            <span>OUR BELIEFS</span>
            <span className="aura-beliefs-line" />
          </div>

          <h2 id="aura-beliefs-title" className="aura-beliefs-title">
            Luxury that
            <br />
            cares for tomorrow.
          </h2>

          <div className="aura-beliefs-description">
            <p>
              We believe that true comfort should not come at the expense of
              nature. For AURA, luxury is natural materials, a conscious choice,
              lasting quality, and respect for the world we live in.
            </p>

            <p>
              We choose materials, value craftsmanship, and create textiles that
              are meant to be kept for years. Because things made with care
              should be beautiful and meaningful — beyond bedtime.
            </p>
          </div>

          <a href="/our-values" className="aura-beliefs-button">
            <span>Learn more about our values</span>

            <ArrowRight size={18} strokeWidth={1.4} />
          </a>
        </div>
      </div>
    </section>
  );
}
