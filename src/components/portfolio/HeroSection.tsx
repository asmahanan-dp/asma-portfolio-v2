import { Chars } from "./TextParts";
import {
  LOCATION,
  PORTRAIT_SRC,
  ROLE,
  ROLE_LINES,
  STATEMENT,
  TAGLINE,
} from "../../data/realmContent";

/** Portrait-led opening to the portfolio, after the unchanged cinematic intro. */
export default function HeroSection() {
  return (
    <section className="hero-section cinema-hero" id="home" aria-labelledby="hero-name">
      <div className="cinema-hero-set" aria-hidden="true">
        <span className="cinema-set-plane" />
        <span className="cinema-set-rule" />
      </div>
      <p className="hero-backdrop-name" aria-hidden="true">ASMA HANAN</p>
      <span className="cinema-edition" aria-hidden="true">PORTFOLIO / 01</span>

      <div className="hero-content">
        <p className="hero-eyebrow">A CREATIVE MIND. AN EXPLORING SPIRIT.</p>

        <h1 className="hero-title" id="hero-name" aria-label="Asma Hanan.">
          <span className="hero-line"><Chars text="Asma" /></span>
          <span className="hero-line cinema-name-accent"><Chars text="Hanan." /></span>
        </h1>

        <p className="hero-tagline">{TAGLINE}</p>
        <p className="hero-description">{STATEMENT}</p>

        <div className="hero-role-stack" aria-label={ROLE}>
          {ROLE_LINES.map((line) => (
            <span className="hero-role" key={line}>{line}</span>
          ))}
        </div>

        <div className="hero-cta-wrap">
          <a href="#projects" className="hero-cta magnetic">
            EXPLORE MY WORK <span aria-hidden="true">↗</span>
          </a>
          <a href="#contact" className="hero-cta-secondary magnetic">SAY HELLO ↗</a>
        </div>
      </div>

      <figure className="hero-portrait cinema-portrait">
        <div className="cinema-portrait-light" aria-hidden="true" />
        <div className="cinema-portrait-offset" aria-hidden="true" />
        <div className="portrait-frame" data-depth="-6">
          <img
            className="portrait-image"
            src={PORTRAIT_SRC}
            alt="Asma Hanan, wearing black, with her arms folded"
            width="1122"
            height="1402"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <figcaption className="cinema-portrait-caption">
          <span>ASMA HANAN</span>
          <span>{LOCATION.toUpperCase()} / CREATIVE TECHNOLOGIST</span>
        </figcaption>
        <span className="cinema-portrait-note" aria-hidden="true">CODE × CREATIVITY</span>
      </figure>

      <div className="hero-bottom">
        <span>TECHNOLOGY. WITH A CREATIVE POINT OF VIEW.</span>
        <a className="scroll-hint" href="#about">SCROLL TO DISCOVER <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}
