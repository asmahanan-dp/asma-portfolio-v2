import { useEffect, useRef } from "react";
import "./App.css";
import "./portfolio.css";
import "./realm.css";
import "./cinema-hero.css";
import "./styles/cinematic/site.css";
import { PAGE_TITLE } from "./data/realmContent";
import { useLenis } from "./hooks/useLenis";
import { useHeroOpening } from "./hooks/useHeroOpening";
import { useScrollAnimations } from "./hooks/useScrollAnimations";
import { usePointerEffects } from "./hooks/usePointerEffects";
import HeroSection from "./components/portfolio/HeroSection";
import AboutSection from "./components/portfolio/AboutSection";
import SkillsSection from "./components/portfolio/SkillsSection";
import AIToolsSection from "./components/portfolio/AIToolsSection";
import ProjectsSection from "./components/portfolio/ProjectsSection";
import PersonalSection from "./components/portfolio/PersonalSection";
import ContactSection from "./components/portfolio/ContactSection";
import SectionDock from "./components/portfolio/SectionDock";
import RealmGuide from "./components/portfolio/RealmGuide";
import CinematicAtmosphere from "./components/portfolio/CinematicAtmosphere";

/** The locked intro mounts this tree only after its existing onComplete. */
export default function Portfolio() {
  const root = useRef<HTMLElement>(null);
  useLenis(root);
  useHeroOpening(root);
  useScrollAnimations(root);
  usePointerEffects(root);
  useEffect(() => { document.title = PAGE_TITLE; }, []);
  return (
    <main ref={root} className="portfolio portfolio--director" id="portfolio-content" tabIndex={-1}>
      <a className="director-skip" href="#about">Skip to portfolio content</a>
      <CinematicAtmosphere />
      <nav className="portfolio-nav" aria-label="Main navigation"><a href="#home" className="nav-logo">ASMA HANAN<span>THE DIRECTOR’S CUT</span></a><span className="nav-label">CREATIVE TECHNOLOGIST / INDIA</span><a href="#contact" className="nav-contact">LET’S CONNECT ↗</a></nav>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <AIToolsSection />
      <PersonalSection />
      <ContactSection />
      <RealmGuide />
      <SectionDock />
    </main>
  );
}
