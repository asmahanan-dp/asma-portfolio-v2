import { useEffect } from "react";
import type { RefObject } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";
import { useReducedMotion } from "../hooks/useReducedMotion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\<>[]{}+*#";

function decode(node: HTMLElement, final: string) {
  const start = performance.now();
  const duration = 720;
  let raf = 0;
  const tick = (now: number) => {
    const progress = Math.min(1, (now - start) / duration);
    const settled = Math.floor(progress * final.length);
    let output = "";
    for (let index = 0; index < final.length; index += 1) {
      output += index < settled || final[index] === " " ? final[index] : GLYPHS[(Math.random() * GLYPHS.length) | 0];
    }
    node.textContent = output;
    if (progress < 1) raf = requestAnimationFrame(tick);
    else node.textContent = final;
  };
  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}

/** One shared reveal system: masks, groups, decode headings. Reduced motion keeps content static. */
export function useRealmReveal(scope: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion();
  useEffect(() => {
    const root = scope.current;
    if (!root) return;
    const cancels = new Set<() => void>();
    const context = gsap.context(() => {
      if (reduced) return;
      gsap.utils.toArray<HTMLElement>("[data-reveal]", root).forEach((node) => {
        gsap.from(node, {
          opacity: 0,
          y: 26,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: node, start: "top 88%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal-group]", root).forEach((group) => {
        gsap.from(group.querySelectorAll("[data-reveal-item]"), {
          opacity: 0,
          y: 22,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: group, start: "top 86%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-split-reveal]", root).forEach((node) => {
        gsap.from(node.querySelectorAll(".realm-split__i"), {
          yPercent: 118,
          duration: 1,
          ease: "power3.out",
          stagger: 0.025,
          scrollTrigger: { trigger: node, start: "top 86%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-scramble]", root).forEach((node) => {
        const final = node.dataset.scramble || node.textContent || "";
        ScrollTrigger.create({
          trigger: node,
          start: "top 88%",
          once: true,
          onEnter: () => cancels.add(decode(node, final)),
        });
      });
    }, root);
    return () => {
      cancels.forEach((cancel) => cancel());
      context.revert();
    };
  }, [scope, reduced]);
}
