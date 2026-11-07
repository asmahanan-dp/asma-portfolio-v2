import { useEffect, useState } from "react";
import { NAV_ITEMS } from "../../data/realmContent";

/** Small fixed navigation + the discreet "calm" motion switch. */
export default function SectionDock() {
  const [active, setActive] = useState("home");
  const [calm, setCalm] = useState(false);

  // highlight the section that is in the middle of the screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // calm mode: pauses background effects and floating motion
  const toggleCalm = () => {
    const next = !calm;
    setCalm(next);
    if (next) document.documentElement.dataset.calm = "1";
    else delete document.documentElement.dataset.calm;
    window.dispatchEvent(new CustomEvent("realm-calm", { detail: next }));
  };

  useEffect(
    () => () => {
      delete document.documentElement.dataset.calm;
    },
    []
  );

  return (
    <nav className="ap-dock" aria-label="Sections">
      <ul>
        {NAV_ITEMS.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={active === item.id ? "is-active" : undefined}
              aria-current={active === item.id ? "true" : undefined}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="ap-calm"
        aria-pressed={calm}
        onClick={toggleCalm}
        title="Pause background effects and floating motion"
      >
        {calm ? "CALM: ON" : "CALM: OFF"}
      </button>
    </nav>
  );
}