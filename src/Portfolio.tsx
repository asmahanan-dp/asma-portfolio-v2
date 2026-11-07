import { useEffect, useRef } from "react";
import "./App.css";
import "./portfolio.css";
import "./realm.css";
import "./cinema-hero.css";
import { PAGE_TITLE, MARQUEE_WORDS } from "./data/realmContent";
import { useLenis } from "./hooks/useLenis";
import { useHeroOpening } from "./hooks/useHeroOpening";
import { useScrollAnimations } from "./hooks/useScrollAnimations";
import { usePointerEffects } from "./hooks/usePointerEffects";
import { useVideoPlayback } from "./hooks/useVideoPlayback";
import HeroSection from "./components/portfolio/HeroSection";
import AboutSection from "./components/portfolio/AboutSection";
import SkillsSection from "./components/portfolio/SkillsSection";
import AIToolsSection from "./components/portfolio/AIToolsSection";
import ProjectsSection from "./components/portfolio/ProjectsSection";
import ContactSection from "./components/portfolio/ContactSection";
import SectionDock from "./components/portfolio/SectionDock";
import DataStream from "./components/portfolio/DataStream";
import RealmStage from "./components/portfolio/RealmStage";
import PalaceGates from "./components/portfolio/PalaceGates";
import WarpJump from "./components/portfolio/WarpJump";
import RealmGuide from "./components/portfolio/RealmGuide";

/** The AI realm that opens after the cinematic intro. The intro files are never touched. */
export default function Portfolio() {
  const root = useRef<HTMLElement>(null);

  useLenis(root);
  useHeroOpening(root);
  useScrollAnimations(root);
  usePointerEffects(root);
  useVideoPlayback(root);

  useEffect(() => {
    document.title = PAGE_TITLE;
  }, []);

  return (
    <main ref={root} className="portfolio">
      {/* quiet midnight backdrop; no persistent particle or Three.js field */}
      <RealmStage />

      {/* the palace gates open from the intro's final black frame */}
      <PalaceGates />

      {/* scroll progress */}
      <div className="scroll-progress" aria-hidden="true" />

      {/* crosshair reticle cursor (mouse devices only) */}
      <div className="reticle" aria-hidden="true">
        <span className="reticle-line reticle-line-x" />
        <span className="reticle-line reticle-line-y" />
        <span className="reticle-core" />
        <span className="reticle-label" />
      </div>

      {/* top bar */}
      <nav className="portfolio-nav">
        <a href="#home" className="nav-logo">
          ASMA HANAN
        </a>
        <span className="nav-label">CREATIVE TECHNOLOGIST</span>
        <a href="#contact" className="nav-contact magnetic">
          LET&apos;S CONNECT ↗
        </a>
      </nav>

      <HeroSection />

      <section className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div className="marquee-group" key={copy}>
              {MARQUEE_WORDS.map((word) => (
                <span key={`${copy}-${word}`}>
                  {word}
                  <i>✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      <AboutSection />
      <WarpJump />
      <SkillsSection />
      <DataStream />
      <AIToolsSection />
      <DataStream />
      <ProjectsSection />
      <DataStream />
      <ContactSection />

      <RealmGuide />
      <SectionDock />
    </main>
  );
}
