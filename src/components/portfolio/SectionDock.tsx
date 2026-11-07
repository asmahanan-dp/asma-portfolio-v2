import { useEffect, useState } from "react";
import { CINEMATIC_SCENES } from "../../data/cinematicScenes";
export default function SectionDock() {
  const [active, setActive] = useState("home");
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) setActive(entry.target.id === "ai-tools" ? "skills" : entry.target.id);
    }), { rootMargin: "-35% 0px -45% 0px" });
    [...CINEMATIC_SCENES.map(scene => scene.id), "ai-tools"].forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  useEffect(() => () => { delete document.documentElement.dataset.calm; }, []);
  const toggle = () => {
    const next = !paused; setPaused(next);
    if (next) document.documentElement.dataset.calm = "1"; else delete document.documentElement.dataset.calm;
    window.dispatchEvent(new CustomEvent("realm-calm", { detail: next }));
  };
  return <nav className="director-scene-dock" aria-label="Portfolio scenes"><span className="director-scene-progress" aria-hidden="true" /><ol>{CINEMATIC_SCENES.map(scene => <li key={scene.id}><a href={`#${scene.id}`} aria-label={`${scene.number}: ${scene.label}`} aria-current={active === scene.id ? "location" : undefined}><span>{scene.number}</span><span className="director-scene-label">{scene.label}</span></a></li>)}</ol><button type="button" onClick={toggle} aria-pressed={paused}>{paused ? "PLAY FILMS" : "PAUSE FILMS"}</button></nav>;
}
