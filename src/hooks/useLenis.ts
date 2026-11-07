import { useLayoutEffect, type RefObject } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "../lib/gsap";

const easeOutExpo = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

/** The one and only Lenis instance. Also handles anchor links and "back to top". */
export function useLenis(scopeRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({ duration: 1.2, easing: easeOutExpo, smoothWheel: !reduced });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      if (target.closest("[data-scroll-top]")) {
        event.preventDefault();
        lenis.scrollTo(0, { duration: 2, easing: easeOutExpo });
        return;
      }

      const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]');
      const id = anchor?.getAttribute("href");
      if (!anchor || !id || id === "#") return;
      const section = document.querySelector<HTMLElement>(id);
      if (!section) return;

      event.preventDefault();
      lenis.scrollTo(section, { duration: 1.8, easing: easeOutExpo });
    };
    scope.addEventListener("click", onClick);

    return () => {
      scope.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    };
  }, [scopeRef]);
}