import { useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { gsap } from "../../lib/gsap";
import { SKILL_GROUPS } from "../../data/portfolioData";
import { PROJECT_FILMS } from "../../data/cinematicMedia";
import { useReducedMotion } from "../../hooks/useReducedMotion";
const LABELS = ["Development", "AI & ML", "Creative", "Workflow"];

export default function DisciplineExplorer() {
  const [active, setActive] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    if (!panel.current || reduced) return;
    const context = gsap.context(() => {
      gsap.fromTo(".director-discipline-image", { opacity: .25, scale: 1.035 }, { opacity: .8, scale: 1, duration: .9, ease: "power3.out" });
      gsap.fromTo(".director-discipline-skills", { opacity: .3, y: 12 }, { opacity: 1, y: 0, duration: .65, ease: "power3.out" });
    }, panel);
    return () => context.revert();
  }, [active, reduced]);
  const group = SKILL_GROUPS[active];
  return <div className="director-discipline-grid"><div className="director-discipline-choices" aria-label="Choose a discipline">{SKILL_GROUPS.map((item,index) => <button type="button" key={item.title} id={`discipline-${index}`} aria-label={item.title} aria-expanded={active === index} aria-controls="discipline-panel" onPointerEnter={event => { if (event.pointerType === "mouse") setActive(index); }} onFocus={() => setActive(index)} onClick={() => setActive(index)}><span className="director-discipline-num">0{index + 1}</span><span>{LABELS[index]}</span><span className="director-discipline-count">{item.skills.length} ↗</span></button>)}</div><div ref={panel} className="director-discipline-panel" id="discipline-panel" role="region" aria-labelledby={`discipline-${active}`}><div className="director-discipline-plate" style={{ "--plate-position": `${35 + active * 10}%` } as CSSProperties}><img className="director-discipline-image" key={active} src={PROJECT_FILMS[active].poster} alt="" width="1280" height="720" loading="lazy" /><span aria-hidden="true">0{active + 1}</span></div><p className="director-kicker">{group.title}</p><p className="director-discipline-note">Technologies and disciplines I am exploring and working with.</p><ul className="director-discipline-skills">{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul><a className="director-text-link" href="#ai-tools">EXPLORE THE AI TOOLS ↓</a></div></div>;
}
