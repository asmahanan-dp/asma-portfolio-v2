import { useLayoutEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { gsap } from "../../lib/gsap";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { PROJECTS } from "../../data/realmContent";
import { PROJECT_FILMS } from "../../data/cinematicMedia";
import CinematicVideo from "./CinematicVideo";

export default function ProjectCarousel() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const screen = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const previous = (index + PROJECTS.length - 1) % PROJECTS.length;
  const next = (index + 1) % PROJECTS.length;
  const select = (value: number) => setIndex((value + PROJECTS.length) % PROJECTS.length);
  useLayoutEffect(() => {
    if (!screen.current || reduced) return;
    const context = gsap.context(() => {
      gsap.fromTo(".director-screen-wipe", { scaleX: 1 }, { scaleX: 0, transformOrigin: "right center", duration: 0.75, ease: "power3.inOut" });
      gsap.fromTo(".cinematic-video__surface", { scale: 1.025, opacity: 0.7 }, { scale: 1, opacity: 1, duration: 1, ease: "power3.out" });
    }, screen);
    return () => context.revert();
  }, [index, reduced]);
  const onKey = (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowRight") { event.preventDefault(); select(index + 1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); select(index - 1); }
  };
  const pointerDown = (event: PointerEvent) => {
    if (event.button === 0) start.current = { x: event.clientX, y: event.clientY };
  };
  const pointerUp = (event: PointerEvent) => {
    if (!start.current) return;
    const dx = event.clientX - start.current.x, dy = event.clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) select(index + (dx < 0 ? 1 : -1));
  };
  const project = PROJECTS[index];
  return (
    <div className="director-carousel" role="region" aria-roledescription="carousel" aria-label="Selected project films" onKeyDown={onKey}>
      <div className="director-carousel-stage" onPointerDown={pointerDown} onPointerUp={pointerUp} onPointerCancel={() => { start.current = null; }}>
        <button className="director-project-neighbor" type="button" onClick={() => select(previous)} aria-label={`Previous project: ${PROJECTS[previous].title}`}><img src={PROJECT_FILMS[previous].poster} alt="" width="1280" height="720" loading="lazy" /><span>{PROJECTS[previous].number} / PREVIOUS</span></button>
        <div ref={screen} className="director-project-screen" role="group" aria-roledescription="slide" aria-label={`${project.number} of 04: ${project.title}`}>
          <CinematicVideo key={project.number} media={PROJECT_FILMS[index]} decorative={false} />
          <span className="director-screen-wipe" aria-hidden="true" />
        </div>
        <button className="director-project-neighbor" type="button" onClick={() => select(next)} aria-label={`Next project: ${PROJECTS[next].title}`}><img src={PROJECT_FILMS[next].poster} alt="" width="1280" height="720" loading="lazy" /><span>{PROJECTS[next].number} / NEXT</span></button>
      </div>
      <div className="director-project-details"><div><p className="director-kicker">{project.number} / {project.category}</p><h3>{project.title}</h3></div><p className="director-project-description">{project.description}</p></div>
      <div className="director-carousel-controls"><div className="director-project-indices" aria-label="Choose project">{PROJECTS.map((p,i) => <button key={p.number} type="button" onClick={() => select(i)} aria-pressed={i === index} aria-label={`Show ${p.title}`}>{p.number}</button>)}</div><div className="director-project-arrows"><button type="button" onClick={() => select(index - 1)} aria-label="Previous project">←</button><button type="button" onClick={() => select(index + 1)} aria-label="Next project">→</button></div></div>
      <p className="director-carousel-announcement" role="status" aria-live="polite">{project.number} / 04 · {project.title} · promotional/concept film</p>
    </div>
  );
}
