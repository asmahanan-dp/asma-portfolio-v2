import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { gsap } from "../../lib/gsap";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import type { CinematicMedia } from "../../data/cinematicMedia";
import { projects } from "../../data/portfolio-content";
import CinematicVideo from "../portfolio/CinematicVideo";
import SplitText from "./SplitText";
import "../../styles/realm/projects.css";

const glowStyle = { "--glow": "#4b2fa83d", "--glow-x": "78%" } as CSSProperties;

function toMedia(index: number): CinematicMedia {
  const project = projects[index] ?? projects[0];
  return {
    id: project.id,
    title: project.title,
    status: "existing-promotional",
    original: project.film.mp4,
    sources: project.film,
    poster: project.poster,
    aspectRatio: "16 / 9",
  };
}

export default function RealmProjects() {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const reduced = useReducedMotion();
  const current = projects[active] ?? projects[0];
  const previous = projects[(active - 1 + projects.length) % projects.length] ?? current;
  const next = projects[(active + 1) % projects.length] ?? current;

  const go = (direction: number) => setActive((index) => (index + direction + projects.length) % projects.length);

  useEffect(() => {
    if (!inView) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      event.preventDefault();
      go(event.key === "ArrowRight" ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inView]);

  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const firstWipe = useRef(true);
  useLayoutEffect(() => {
    if (firstWipe.current) {
      firstWipe.current = false;
      return;
    }
    if (reduced || !stage.current) return;
    const tween = gsap.fromTo(
      stage.current,
      { clipPath: "inset(0 0 0 100%)" },
      { clipPath: "inset(0 0 0 0%)", duration: 0.85, ease: "power3.inOut" },
    );
    return () => { tween.revert(); };
  }, [active, reduced]);

  return (
    <section className="realm-scene realm-projects" id="projects" aria-labelledby="realm-projects-title" style={glowStyle}>
      <div className="realm-scene__glow" />
      <header className="realm-projects__head" data-reveal>
        <p className="realm-kicker">SCENE 03 / PROJECTS</p>
        <h2 className="realm-h2" id="realm-projects-title" data-split-reveal>
          <SplitText text="Selected signals." mode="words" />
        </h2>
        <p className="realm-projects__intro realm-body">
          Four promotional and concept films. The active strip plays; the rest wait as stills.
        </p>
      </header>

      <div
        className="realm-projects__stage"
        ref={stage}
        role="region"
        aria-roledescription="carousel"
        aria-label="Project films"
        onPointerDown={(event) => { if (event.pointerType === "touch") touchX.current = event.clientX; }}
        onPointerUp={(event) => {
          if (touchX.current === null) return;
          const delta = event.clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(delta) > 42) go(delta < 0 ? 1 : -1);
        }}
      >
        <div className="realm-projects__media">
          <CinematicVideo key={current.id} media={toMedia(active)} className="realm-projects__film" />
          <div className="realm-projects__neighbors" aria-hidden="true">
            <img src={previous.poster} alt="" loading="lazy" decoding="async" />
            <img src={next.poster} alt="" loading="lazy" decoding="async" />
          </div>
          <span className="realm-projects__code realm-mono" aria-hidden="true">FILM / {current.number}</span>
        </div>

        <aside className="realm-projects__info">
          <p className="realm-mono realm-projects__index">{current.number} / 04</p>
          <h3 className="realm-h3">{current.title}</h3>
          <p className="realm-projects__category realm-mono">{current.category}</p>
          <p className="realm-body">{current.description}</p>
          <p className="realm-mono realm-projects__label">PROMOTIONAL / CONCEPT FILM</p>
          <div className="realm-projects__controls">
            <button type="button" onClick={() => go(-1)} aria-label="Previous project">←</button>
            <button type="button" onClick={() => go(1)} aria-label="Next project">→</button>
            <span className="realm-mono">SWIPE / ← →</span>
          </div>
          <p className="realm-sr" aria-live="polite">
            {`Project ${active + 1} of ${projects.length}: ${current.title}. ${current.category}.`}
          </p>
        </aside>
      </div>

      <ol className="realm-projects__thumbs">
        {projects.map((project, index) => (
          <li key={project.id}>
            <button
              type="button"
              className={index === active ? "is-active" : ""}
              aria-current={index === active ? "true" : undefined}
              aria-label={`Show ${project.title}`}
              onClick={() => setActive(index)}
            >
              <img src={project.poster} alt="" loading="lazy" decoding="async" />
              <span className="realm-mono">{project.number}</span>
              <strong>{project.title}</strong>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
