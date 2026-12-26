import { useEffect, useState } from "react";

import "./mobile-hero.css";

export default function MobileHero() {
  const [norwegian, setNorwegian] = useState(false);

  useEffect(() => {
    function changeLanguage(event: Event) {
      const languageEvent = event as CustomEvent<string>;

      setNorwegian(languageEvent.detail === "NO");
    }

    window.addEventListener("aura-language", changeLanguage);

    return () => {
      window.removeEventListener("aura-language", changeLanguage);
    };
  }, []);

  return (
    <section className="am-hero" lang={norwegian ? "nb" : "en"}>
      {/* BACKGROUND */}

      <img
        src="/images/mobile/aura-mobile.jpg"
        alt="Luxury white bedding in the Norwegian mountains"
        className="am-hero-background"
        fetchPriority="high"
      />

      {/* GRADIENT */}

      <div className="am-hero-overlay" />

      {/* CONTENT */}

      <div className="am-hero-content">
        <p className="am-hero-eyebrow">
          {norwegian ? "KUNSTEN Å" : "THE ART OF"}
        </p>

        <h1 className="am-hero-title">
          {norwegian ? (
            <>
              SOVE
              <br />
              GODT
            </>
          ) : (
            <>
              EXCEPTIONAL
              <br />
              REST
            </>
          )}
        </h1>

        <div className="am-hero-line" />

        <p className="am-hero-description">
          {norwegian ? (
            <>
              Eksklusivt sengetøy for
              <br />
              boutiquehoteller og hytter
              <br />i Norge og utlandet.
            </>
          ) : (
            <>
              Premium bedding for boutique
              <br />
              hotels and exclusive cabins
              <br />
              in Norway and beyond.
            </>
          )}
        </p>

        <a href="#beliefs" className="am-hero-button">
          <span>{norwegian ? "OPPDAG AURA" : "DISCOVER AURA"}</span>

          <span className="am-hero-arrow">→</span>
        </a>
      </div>
    </section>
  );
}
