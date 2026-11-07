import { useLayoutEffect, type RefObject } from "react";
import { gsap } from "../lib/gsap";

/** Starts only when Portfolio mounts after the locked intro's onComplete. */
export function useHeroOpening(scopeRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // The poster is already visible: no black gate or delayed start.
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(".director-hero-film", { opacity: 0.55, duration: 1.4 }, 0)
        .from(".hero-backdrop-name", { y: 28, opacity: 0, duration: 1.4 }, 0)
        .from(".hero-title .char", { yPercent: 110, duration: 1.05, stagger: 0.045 }, 0.08)
        .from(".director-portrait-inner", { scale: 1.06, duration: 1.8 }, 0)
        .fromTo(".director-portrait-sweep", { xPercent: -110, opacity: 0.5 }, { xPercent: 110, opacity: 0, duration: 1.8 }, 0.1)
        .from(".hero-eyebrow, .hero-description, .hero-role-stack, .hero-cta-wrap", { y: 18, opacity: 0, stagger: 0.12, duration: 0.9 }, 0.22)
        .from(".hero-bottom, .director-hero-topline", { opacity: 0, duration: 1 }, 0.4);
    }, scope);
    return () => mm.revert();
  }, [scopeRef]);
}
