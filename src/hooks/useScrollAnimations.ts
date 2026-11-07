import { useLayoutEffect, type RefObject } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";

export function useScrollAnimations(scopeRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;
    let disposed = false;
    const mm = gsap.matchMedia();
    const nav = scope.querySelector<HTMLElement>(".portfolio-nav");
    const context = gsap.context(() => {
      ScrollTrigger.create({ start: 0, end: "max", onUpdate: self => {
        nav?.classList.toggle("is-solid", self.scroll() > 60);
        scope.style.setProperty("--scene-progress", String(self.progress));
      } });
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 1024px)" }, media => {
        const { motion, desktop } = media.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;
        gsap.utils.toArray<HTMLElement>("[data-reveal], .reveal", scope).forEach(el => {
          gsap.from(el, { opacity: 0, y: 28, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 94%", once: true } });
        });
        if (desktop) {
          const hero = scope.querySelector(".director-hero");
          if (!hero) return;
          const tl = gsap.timeline({ scrollTrigger: { trigger: hero, start: "top top", end: "+=220", pin: true, pinSpacing: true, scrub: 0.8, invalidateOnRefresh: true } });
          tl.to(".hero-backdrop-name", { yPercent: -8, ease: "none" }, 0)
            .to(".hero-portrait", { yPercent: -13, ease: "none" }, 0)
            .to(".hero-content", { y: -30, opacity: 0.35, ease: "none" }, 0);
        } else {
          gsap.to(".hero-backdrop-name", { y: -30, ease: "none", scrollTrigger: { trigger: ".director-hero", start: "top top", end: "bottom top", scrub: true } });
        }
      }, scope);
    }, scope);
    const refresh = () => { if (!disposed) ScrollTrigger.refresh(); };
    document.fonts.ready.then(refresh);
    scope.querySelectorAll("img").forEach(image => image.addEventListener("load", refresh));
    window.addEventListener("resize", refresh);
    return () => { disposed = true; scope.querySelectorAll("img").forEach(image => image.removeEventListener("load", refresh)); window.removeEventListener("resize", refresh); mm.revert(); context.revert(); };
  }, [scopeRef]);
}
