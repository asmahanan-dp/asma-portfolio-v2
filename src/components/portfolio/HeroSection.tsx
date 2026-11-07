import { Chars } from "./TextParts";
import CinematicVideo from "./CinematicVideo";
import ArchitecturalAtmosphere from "./ArchitecturalAtmosphere";
import { HERO_MEDIA, PORTRAIT_MEDIA } from "../../data/cinematicMedia";
import { LOCATION, ROLE_LINES, STATEMENT, TAGLINE } from "../../data/realmContent";

export default function HeroSection() {
  return (
    <section className="hero-section director-hero" id="home" aria-labelledby="hero-name" data-scene="01">
      <div className="director-hero-film">{HERO_MEDIA ? <CinematicVideo media={HERO_MEDIA} priority className="hero-film" /> : <ArchitecturalAtmosphere />}</div>
      <div className="director-film-grade" aria-hidden="true" />
      <div className="hero-backdrop-name" aria-hidden="true"><span>ASMA</span><span>HANAN</span></div>
      <div className="director-hero-topline"><span>01 / THE OPENING</span><span>{LOCATION.toUpperCase()} · CREATIVE TECHNOLOGIST</span></div>
      <figure className={`hero-portrait director-portrait ${PORTRAIT_MEDIA.cutout ? "is-cutout" : "is-photograph"}`}>
        <div className="director-portrait-inner" data-hero-depth="10"><img src={PORTRAIT_MEDIA.src} alt="Asma Hanan, wearing black, with her arms folded" width="1122" height="1402" fetchPriority="high" decoding="async" /><span className="director-portrait-sweep" aria-hidden="true" /></div>
        <figcaption>ASMA HANAN / PORTRAIT</figcaption>
      </figure>
      <div className="hero-content">
        <p className="hero-eyebrow director-kicker">{TAGLINE}</p>
        <h1 className="hero-title" id="hero-name" aria-label="Asma Hanan."><span className="hero-line"><Chars text="Asma" /></span><span className="hero-line hero-name-italic"><Chars text="Hanan." /></span></h1>
        <p className="hero-description">{STATEMENT}</p>
        <div className="hero-role-stack">{ROLE_LINES.map(role => <span className="hero-role" key={role}>{role}</span>)}</div>
        <div className="hero-cta-wrap"><a className="director-action" href="#projects">EXPLORE THE WORK <span aria-hidden="true">↗</span></a><a className="director-text-link" href="#contact">SAY HELLO ↗</a></div>
      </div>
      <div className="hero-bottom"><span>CODE × CREATIVITY</span><a href="#about">SCROLL TO DISCOVER ↓</a></div>
    </section>
  );
}
