import { PROJECTS } from "../../data/realmContent";
import { PROJECT_FILMS } from "../../data/cinematicMedia";
import CinematicVideo from "./CinematicVideo";
export default function ProjectsSection() {
  return <section className="projects-section director-section" id="projects" aria-labelledby="projects-title"><p className="director-kicker">03 / SELECTED WORK</p><h2 className="director-heading" id="projects-title">A few things<br /><em>in my world.</em></h2><p className="director-intro">Four projects. Four different visions. One creative journey.</p><div className="director-film-list">{PROJECTS.map((project,index) => <article key={project.number}><CinematicVideo media={PROJECT_FILMS[index]} decorative={false} /><p className="director-kicker">{project.number} / {project.category}</p><h3>{project.title}</h3><p>{project.description}</p></article>)}</div></section>;
}
