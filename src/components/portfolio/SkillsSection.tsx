import DisciplineExplorer from "./DisciplineExplorer";
import "../../styles/cinematic/toolkit.css";
export default function SkillsSection() {
  return <section className="skills-section director-section" id="skills" aria-labelledby="skills-title" data-scene="04"><header className="director-toolkit-header" data-reveal><div><p className="director-kicker">04 / THE TOOLKIT</p><h2 className="director-heading" id="skills-title">The technical<br /><em>space.</em></h2></div><p className="director-intro">49 technologies and disciplines. Select a field to explore.</p></header><DisciplineExplorer /></section>;
}
