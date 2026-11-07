import ProjectCarousel from "./ProjectCarousel";
import "../../styles/cinematic/projects.css";
export default function ProjectsSection() {
  return <section className="projects-section director-section" id="projects" aria-labelledby="projects-title" data-scene="03"><header className="director-project-heading" data-reveal><div><p className="director-kicker">03 / SELECTED WORK</p><h2 className="director-heading" id="projects-title">A few things<br /><em>in my world.</em></h2></div><p className="director-intro">Four projects. Four different visions. One creative journey.</p></header><ProjectCarousel /></section>;
}
