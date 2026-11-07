import { SKILL_GROUPS } from "../../data/portfolioData";
export default function SkillsSection() {
  return <section className="skills-section director-section" id="skills" aria-labelledby="skills-title"><p className="director-kicker">04 / THE TOOLKIT</p><h2 className="director-heading" id="skills-title">The technical <em>space.</em></h2><p className="director-intro">Technologies and disciplines I am exploring and working with.</p><div className="director-skill-baseline">{SKILL_GROUPS.map(group => <div key={group.title}><h3>{group.title}</h3><ul>{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></div>)}</div></section>;
}
