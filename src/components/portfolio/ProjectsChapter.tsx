import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CinematicVideo from "../media/CinematicVideo";
import { PROJECTS } from "../../data/portfolioData";
import type { Project } from "../../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

function ProjectCopy({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <div className={`project-copy ${large ? "is-large" : ""}`}>
      <p className="project-kicker">
        <span>{project.index}</span> / {project.year}
      </p>
      <h3>{project.title}</h3>
      <p className="project-category">{project.category}</p>
      <p className="project-description">{project.description}</p>
      <ul className="project-tags">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </div>
  );
}

function ProjectMobileList() {
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);
  const frameRef = useRef(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const update = () => {
      frameRef.current = 0;
      const centre = window.innerHeight / 2;
      let best = 0;
      let bestDistance = Number.POSITIVE_INFINITY;

      itemRefs.current.forEach((item, index) => {
        if (!item) return;
        const rect = item.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const distance = Math.abs(rect.top + rect.height / 2 - centre);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = index;
        }
      });
      setActive(best);
    };

    const schedule = () => {
      if (frameRef.current) return;
      frameRef.current = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <div className="project-mobile" ref={listRef}>
      {PROJECTS.map((project, index) => (
        <article
          className="project-mobile-card"
          key={project.index}
          ref={(element) => {
            itemRefs.current[index] = element;
          }}
          aria-labelledby={`mobile-project-${project.index}`}
        >
          <CinematicVideo
            src={project.video}
            className="project-mobile-video"
            aspectRatio="4 / 3"
            active={active === index}
            centerOnly
            priority={2}
          />
          <div className="project-mobile-meta">
            <span className="project-index">{project.index}</span>
            <div>
              <h3 id={`mobile-project-${project.index}`}>{project.title}</h3>
              <p>{project.category}</p>
            </div>
            <span className="project-year">{project.year}</span>
          </div>
          <p className="project-mobile-desc">{project.description}</p>
        </article>
      ))}
    </div>
  );
}

export default function ProjectsChapter() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const activeProject = PROJECTS[active] ?? PROJECTS[0];

  const select = useCallback((index: number) => {
    setActive(((index % PROJECTS.length) + PROJECTS.length) % PROJECTS.length);
  }, []);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>(".mask-line > span", root).forEach((line, index) => {
          gsap.fromTo(
            line,
            { yPercent: 112 },
            {
              yPercent: 0,
              duration: 1.3,
              ease: "expo.out",
              delay: index * 0.08,
              scrollTrigger: { trigger: root, start: "top 74%", once: true },
            },
          );
        });

        gsap.fromTo(
          root.querySelector(".gallery-rail"),
          { x: 26, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1.3,
            ease: "expo.out",
            scrollTrigger: { trigger: root.querySelector(".gallery-rail"), start: "top 86%", once: true },
          },
        );
      }, root);

      return () => context.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="chapter projects-chapter" id="projects" ref={ref} aria-labelledby="projects-title">
      <div className="pf-shell">
        <header className="chapter-head">
          <p className="pf-label">
            <span>05</span> / THE GALLERY
          </p>
          <div className="chapter-head-split">
            <h2 className="pf-headline" id="projects-title">
              <span className="mask-line">
                <span>A FEW THINGS</span>
              </span>
              <span className="mask-line">
                <span>
                  IN MY <em>WORLD.</em>
                </span>
              </span>
            </h2>
            <p className="pf-lede">
              Four films, four different realities. Select a frame to bring it onto the stage.
            </p>
          </div>
        </header>

        {activeProject ? (
          <div className="gallery pf-grid">
            <div className="gallery-main">
              <div className="gallery-stage">
                <div className="gallery-stage-medias">
                  {PROJECTS.map((project, index) => (
                    <CinematicVideo
                      key={project.index}
                      src={project.video}
                      className={`stage-media ${index === active ? "is-active" : ""}`}
                      aspectRatio="16 / 9"
                      active={index === active}
                      priority={2}
                    />
                  ))}
                </div>
                <span className="gallery-corner gallery-corner-tl" aria-hidden="true" />
                <span className="gallery-corner gallery-corner-br" aria-hidden="true" />
                <div className="gallery-hud">
                  <span>FILM / {activeProject.index}</span>
                  <span>{activeProject.year}</span>
                </div>
              </div>

              <div className="gallery-copy" key={activeProject.index} aria-live="polite">
                <ProjectCopy project={activeProject} large />
              </div>
            </div>

            <div
              className="gallery-rail"
              role="group"
              aria-label="Choose a project for the stage"
              onKeyDown={(event) => {
                if (event.key === "ArrowDown" || event.key === "ArrowRight") {
                  event.preventDefault();
                  select(active + 1);
                }
                if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
                  event.preventDefault();
                  select(active - 1);
                }
              }}
            >
              <div className="gallery-rail-head">
                <span>INDEX</span>
                <span>0{PROJECTS.length}</span>
              </div>

              {PROJECTS.map((project, index) => {
                if (index === active) return null;
                return (
                  <button
                    type="button"
                    key={project.index}
                    className="gallery-tile"
                    onClick={() => select(index)}
                    aria-label={`Show ${project.title} on the stage`}
                  >
                    <CinematicVideo
                      src={project.video}
                      className="gallery-tile-video"
                      aspectRatio="16 / 9"
                      active={false}
                      priority={3}
                    />
                    <span className="gallery-tile-meta">
                      <span>{project.index}</span>
                      <span>{project.title}</span>
                      <span aria-hidden="true">↗</span>
                    </span>
                  </button>
                );
              })}

              <p className="gallery-rail-hint">CLICK / ENTER / ARROWS</p>
            </div>
          </div>
        ) : null}

        <ProjectMobileList />
      </div>
    </section>
  );
}
