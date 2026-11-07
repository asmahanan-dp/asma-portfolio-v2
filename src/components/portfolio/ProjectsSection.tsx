import { Lines } from "./TextParts";
import { PROJECTS } from "../../data/realmContent";

/**
 * The screening room: four project films presented as rectangular cinema
 * screens in the palace. One reel plays at a time (useVideoPlayback picks the
 * most visible clip), and each film is labelled like a slate.
 */
export default function ProjectsSection() {
  return (
    <section className="projects-section screening-room" id="projects">
      <header className="projects-heading screening-head">
        <div>
          <p className="section-label reveal">04 / SELECTED PROJECTS</p>
          <p className="ap-tools-kicker reveal">PALACE / I · THE SCREENING ROOM</p>
          <h2 className="split-heading">
            <Lines lines={[{ text: "A FEW THINGS" }, { text: "IN MY WORLD.", accent: true }]} />
          </h2>
        </div>
        <p className="projects-intro reveal">
          Four projects. Four different visions. One creative journey.
        </p>
      </header>

      <div className="projects-grid screen-list">
        {PROJECTS.map((project, index) => (
          <article className="project-card screen-card" key={project.number}>
            <div className="project-media screen-frame" data-cursor="VIEW FILM">
              <video
                className="project-video"
                data-lazy
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={`${project.title} project film`}
              >
                <source src={project.video} type="video/mp4" />
              </video>

              <div className="project-media-overlay screen-mask" aria-hidden="true" />

              <div className="screen-chrome" aria-hidden="true">
                <span className="screen-slate">
                  REEL {project.number} / 04
                </span>
                <span className="screen-status">
                  <i className="screen-dot" /> NOW SCREENING
                </span>
              </div>

              <h3 className="project-film-title">{project.title}</h3>

              <span className="project-number" aria-hidden="true">
                {project.number}
              </span>
              <span className="project-view" aria-hidden="true">
                PROJECT FILM ↗
              </span>
            </div>

            <div className="project-information screen-meta">
              <div>
                <p className="project-category">{project.category}</p>
                <h4 className="screen-title">{project.title}</h4>
                <p className="project-description">{project.description}</p>
              </div>
              <span className="project-arrow" aria-hidden="true">
                {String(index + 1).padStart(2, "0")} ↗
              </span>
            </div>
          </article>
        ))}
      </div>

      <p className="screening-foot reveal">
        FOUR FILMS · ONE REEL · BUILT IN THE PALACE, SHOWN IN THE DARK
      </p>
    </section>
  );
}
