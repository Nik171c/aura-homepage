import MobileHero from "../../mobile/sections/mobile-hero";

import { useMobile } from "../../mobile/hooks/use-mobile";

import "./hero-section.css";

export default function HeroSection() {
  const isMobile = useMobile();

  if (isMobile) {
    return <MobileHero />;
  }

  return (
    <section className="aura-hero">
      {/* DESKTOP BACKGROUND */}

      <img
        src="/images/hero/winter_3.jpg"
        alt="Snowy Norwegian mountains and luxury bedding"
        className="aura-hero-background"
      />

      <div className="aura-hero-overlay" />

      <div className="aura-hero-content">
        <p className="aura-hero-eyebrow">THE ART OF</p>

        <h1>
          EXCEPTIONAL
          <br />
          REST
        </h1>

        <div className="aura-hero-gold-line" />

        <p className="aura-hero-description">
          Premium bedding solutions
          <br />
          for boutique hotels and exclusive
          <br />
          hytter in Norway and beyond.
        </p>

        <a href="/about" className="aura-hero-cta">
          <span>DISCOVER AURA</span>

          <span className="aura-hero-arrow">→</span>
        </a>
      </div>
    </section>
  );
}
