import { useLayoutEffect, type RefObject } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "../lib/gsap";

const easeOutExpo = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

/** The one and only Lenis instance. Also handles anchor links and "back to top". */
export function useLenis(scopeRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lenis = new Lenis({ duration: 1.2, easing: easeOutExpo, smoothWheel: !motionPreference.matches });
    const updateMotion = () => { lenis.options.smoothWheel = !motionPreference.matches; };
    motionPreference.addEventListener("change", updateMotion);

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      if (target.closest("[data-scroll-top]")) {
        event.preventDefault();
        lenis.scrollTo(0, { immediate: motionPreference.matches, duration: 2, easing: easeOutExpo });
        return;
      }

      const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]');
      const id = anchor?.getAttribute("href");
      if (!anchor || !id || id === "#") return;
      const section = document.querySelector<HTMLElement>(id);
      if (!section) return;

      event.preventDefault();
      lenis.scrollTo(section, { immediate: motionPreference.matches, duration: 1.8, easing: easeOutExpo, onComplete: () => {
        // Keyboard navigation must move focus as well as the visual playhead.
        if (!section.hasAttribute("tabindex")) section.tabIndex = -1;
        section.focus({ preventScroll: true });
      } });
    };
    scope.addEventListener("click", onClick);

    return () => {
      scope.removeEventListener("click", onClick);
      motionPreference.removeEventListener("change", updateMotion);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    };
  }, [scopeRef]);
}
