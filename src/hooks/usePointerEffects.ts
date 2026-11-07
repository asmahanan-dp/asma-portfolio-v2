import { useLayoutEffect, type RefObject } from "react";
import { gsap } from "../lib/gsap";

export function usePointerEffects(scopeRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)", () => {
      const layers = Array.from(scope.querySelectorAll<HTMLElement>("[data-hero-depth]"));
      const movers = layers.map(el => ({ depth: Number(el.dataset.heroDepth), x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }), y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3.out" }) }));
      const move = (event: PointerEvent) => movers.forEach(layer => { layer.x((event.clientX / window.innerWidth - 0.5) * layer.depth); layer.y((event.clientY / window.innerHeight - 0.5) * layer.depth); });
      const reset = () => movers.forEach(layer => { layer.x(0); layer.y(0); });
      scope.addEventListener("pointermove", move); scope.addEventListener("pointerleave", reset);
      return () => { scope.removeEventListener("pointermove", move); scope.removeEventListener("pointerleave", reset); };
    }, scope);
    return () => mm.revert();
  }, [scopeRef]);
}
