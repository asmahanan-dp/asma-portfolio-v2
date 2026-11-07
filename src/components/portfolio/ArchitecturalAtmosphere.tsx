import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import "../../styles/cinematic/architecture.css";

/** CSS-drawn fallback only: no media URL, person, particles or audio. */
export default function ArchitecturalAtmosphere({ className = "" }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const element = root.current;
    if (!element || reduced) return;
    const drift = gsap.to(element.querySelector(".director-still-light"), { xPercent: 5, yPercent: -3, rotation: 1.5, duration: 18, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true });
    let visible = false;
    const update = () => { if (visible && !document.hidden && document.documentElement.dataset.calm !== "1") drift.resume(); else drift.pause(); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    window.addEventListener("realm-calm", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); window.removeEventListener("realm-calm", update); drift.revert(); };
  }, [reduced]);
  return <div ref={root} className={`director-still-atmosphere ${className}`} aria-hidden="true"><span className="director-still-columns" /><span className="director-still-light" /><span className="director-still-floor" /><span className="director-still-shade" /></div>;
}
