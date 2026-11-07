import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { useReducedMotion } from "../../hooks/useReducedMotion";

/** Shared volumetric light, grid floor, scanline/grain/vignette and desktop spotlight. */
export default function RealmFx() {
  const shafts = useRef<HTMLDivElement>(null);
  const spotlight = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const drift = shafts.current
      ? gsap.to(shafts.current, { xPercent: 3, yPercent: -2, duration: 22, repeat: -1, yoyo: true, ease: "sine.inOut" })
      : null;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (hover: hover)", () => {
      const element = spotlight.current;
      if (!element) return;
      gsap.set(element, {
        xPercent: -50,
        yPercent: -50,
        x: window.innerWidth * 0.7,
        y: window.innerHeight * 0.3,
        opacity: 1,
      });
      const x = gsap.quickTo(element, "x", { duration: 0.9, ease: "power3.out" });
      const y = gsap.quickTo(element, "y", { duration: 0.9, ease: "power3.out" });
      const move = (event: PointerEvent) => {
        x(event.clientX);
        y(event.clientY);
      };
      window.addEventListener("pointermove", move, { passive: true });
      return () => window.removeEventListener("pointermove", move);
    });
    const visibility = () => {
      if (document.hidden) drift?.pause();
      else drift?.resume();
    };
    document.addEventListener("visibilitychange", visibility);
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      mm.revert();
      drift?.revert();
    };
  }, [reduced]);

  return (
    <>
      <div className="realm-fx" aria-hidden="true">
        <div className="realm-fx__shafts" ref={shafts}><span /><span /><span /></div>
        <div className="realm-fx__grid" />
        <div className="realm-fx__haze" />
        <div className="realm-fx__grain" />
        <div className="realm-fx__scan" />
        <div className="realm-fx__vignette" />
      </div>
      <div className="realm-spotlight" ref={spotlight} aria-hidden="true" />
    </>
  );
}
