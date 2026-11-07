import { useEffect, useState } from "react";
import { profile, sceneOrder } from "../../data/portfolio-content";

/** HUD corners, live scene code, coordinates and the persistent 01–06 scene nav. */
export default function SceneHud() {
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".portfolio--director");
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      root?.style.setProperty("--realm-progress", max > 0 ? String(Math.min(1, Math.max(0, window.scrollY / max))) : "0");
      let current = "home";
      for (const scene of sceneOrder) {
        const element = document.getElementById(scene.id);
        if (element && element.getBoundingClientRect().top <= window.innerHeight * 0.45) current = scene.id;
      }
      setActive((previous) => (previous === current ? previous : current));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const code = sceneOrder.find((scene) => scene.id === active)?.code ?? sceneOrder[0].code;

  return (
    <>
      <div className="realm-hud" aria-hidden="true">
        <span className="realm-hud__corner realm-hud__corner--tl" />
        <span className="realm-hud__corner realm-hud__corner--tr" />
        <span className="realm-hud__corner realm-hud__corner--bl" />
        <span className="realm-hud__corner realm-hud__corner--br" />
        <div className="realm-hud__brand">AI WORLD REALM<small>{profile.name} / DIRECTOR’S SYSTEM</small></div>
        <div className="realm-hud__coords">INDIA GRID<br />20.59° N / 78.96° E</div>
        <div className="realm-hud__scene"><span className="realm-hud__pulse" />{code}</div>
        <div className="realm-hud__status"><strong>SIGNAL / STABLE</strong>GUIDED MODE / NO LIVE AI</div>
      </div>
      <nav className="realm-nav" aria-label="Scenes">
        <ol className="realm-nav__list">
          {sceneOrder.map((scene) => (
            <li key={scene.id}>
              <a
                className="realm-nav__link"
                href={`#${scene.id}`}
                aria-current={active === scene.id ? "true" : undefined}
              >
                <span className="realm-nav__label">{scene.label}</span>
                <span className="realm-nav__num">{scene.number}</span>
              </a>
            </li>
          ))}
        </ol>
        <div className="realm-nav__rail" aria-hidden="true"><span /></div>
      </nav>
    </>
  );
}
