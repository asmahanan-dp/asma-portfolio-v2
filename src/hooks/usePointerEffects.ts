import { useLayoutEffect, type RefObject } from "react";
import { gsap } from "../lib/gsap";

/**
 * Mouse-only polish: the diamond/crosshair reticle, portrait parallax,
 * magnetic buttons and small 3D tilts on rectangular plates.
 */
export function usePointerEffects(scopeRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const scope = scopeRef.current;
    const reticle = scope?.querySelector<HTMLElement>(".reticle");
    const label = scope?.querySelector<HTMLElement>(".reticle-label");
    if (!scope || !reticle || !label) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        fine: "(hover: hover) and (pointer: fine)",
      },
      (context) => {
        const { motion, fine } = context.conditions as { motion: boolean; fine: boolean };
        if (!fine) return;

        const cleanups: Array<() => void> = [];

        // ----- reticle cursor (crosshair + tiny square, no ring) -----
        scope.classList.add("has-reticle");
        gsap.set(reticle, { xPercent: -50, yPercent: -50 });
        const xTo = gsap.quickTo(reticle, "x", { duration: 0.16, ease: "power3" });
        const yTo = gsap.quickTo(reticle, "y", { duration: 0.16, ease: "power3" });
        const hero = scope.querySelector<HTMLElement>(".hero-section");

        const onMove = (event: PointerEvent) => {
          reticle.classList.add("is-visible");
          xTo(event.clientX);
          yTo(event.clientY);
          if (hero) {
            const rect = hero.getBoundingClientRect();
            hero.style.setProperty("--mx", `${event.clientX - rect.left}px`);
            hero.style.setProperty("--my", `${event.clientY - rect.top}px`);
          }
        };
        const onOver = (event: PointerEvent) => {
          const target = (event.target as HTMLElement).closest<HTMLElement>(
            "[data-cursor], a, button"
          );
          if (!target) return;
          reticle.classList.add("is-active");
          const text = target.dataset.cursor;
          if (text) {
            label.textContent = text;
            reticle.classList.add("has-label");
          }
        };
        const onOut = (event: PointerEvent) => {
          const target = (event.target as HTMLElement).closest<HTMLElement>(
            "[data-cursor], a, button"
          );
          if (!target) return;
          const next = event.relatedTarget as Node | null;
          if (next && target.contains(next)) return;
          reticle.classList.remove("is-active", "has-label");
        };
        const onDown = () => reticle.classList.add("is-pressed");
        const onUp = () => reticle.classList.remove("is-pressed");
        const onLeaveWindow = () => reticle.classList.remove("is-visible");

        window.addEventListener("pointermove", onMove);
        scope.addEventListener("pointerover", onOver);
        scope.addEventListener("pointerout", onOut);
        window.addEventListener("pointerdown", onDown);
        window.addEventListener("pointerup", onUp);
        document.documentElement.addEventListener("pointerleave", onLeaveWindow);
        cleanups.push(() => {
          scope.classList.remove("has-reticle");
          window.removeEventListener("pointermove", onMove);
          scope.removeEventListener("pointerover", onOver);
          scope.removeEventListener("pointerout", onOut);
          window.removeEventListener("pointerdown", onDown);
          window.removeEventListener("pointerup", onUp);
          document.documentElement.removeEventListener("pointerleave", onLeaveWindow);
        });

        if (motion) {
          // ----- portrait + palace depth parallax -----
          const parallaxRoots = [scope.querySelector<HTMLElement>(".hero-portrait"), scope.querySelector<HTMLElement>(".palace-layers")].filter(
            (el): el is HTMLElement => Boolean(el)
          );
          const layers = parallaxRoots.flatMap((root) => {
            const rootDepth = root.classList.contains("palace-layers") ? 0.45 : 1;
            return Array.from(root.querySelectorAll<HTMLElement>("[data-depth]")).map((el) => ({
              depth: parseFloat(el.dataset.depth || "0") * rootDepth,
              x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3" }),
              y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3" }),
            }));
          });
          if (layers.length) {
            const onParallax = (event: PointerEvent) => {
              const nx = event.clientX / window.innerWidth - 0.5;
              const ny = event.clientY / window.innerHeight - 0.5;
              layers.forEach((layer) => {
                layer.x(nx * layer.depth);
                layer.y(ny * layer.depth);
              });
            };
            window.addEventListener("pointermove", onParallax);
            cleanups.push(() => window.removeEventListener("pointermove", onParallax));
          }

          // ----- magnetic buttons -----
          scope.querySelectorAll<HTMLElement>(".magnetic").forEach((el) => {
            const xTo = gsap.quickTo(el, "x", { duration: 0.7, ease: "elastic.out(1, 0.4)" });
            const yTo = gsap.quickTo(el, "y", { duration: 0.7, ease: "elastic.out(1, 0.4)" });
            const move = (event: PointerEvent) => {
              const rect = el.getBoundingClientRect();
              xTo((event.clientX - (rect.left + rect.width / 2)) * 0.28);
              yTo((event.clientY - (rect.top + rect.height / 2)) * 0.28);
            };
            const leave = () => {
              xTo(0);
              yTo(0);
            };
            el.addEventListener("pointermove", move);
            el.addEventListener("pointerleave", leave);
            cleanups.push(() => {
              el.removeEventListener("pointermove", move);
              el.removeEventListener("pointerleave", leave);
            });
          });

          // ----- rectangular 3D plates: project films and AI tool monoliths -----
          scope.querySelectorAll<HTMLElement>(".project-media, .ap-tool").forEach((media) => {
            gsap.set(media, { transformPerspective: 1000 });
            const rotX = gsap.quickTo(media, "rotationX", { duration: 0.6, ease: "power3" });
            const rotY = gsap.quickTo(media, "rotationY", { duration: 0.6, ease: "power3" });
            const move = (event: PointerEvent) => {
              const rect = media.getBoundingClientRect();
              const px = (event.clientX - rect.left) / rect.width;
              const py = (event.clientY - rect.top) / rect.height;
              rotY((px - 0.5) * 8);
              rotX(-(py - 0.5) * 6);
              media.style.setProperty("--gx", `${px * 100}%`);
              media.style.setProperty("--gy", `${py * 100}%`);
            };
            const leave = () => {
              rotX(0);
              rotY(0);
            };
            media.addEventListener("pointermove", move);
            media.addEventListener("pointerleave", leave);
            cleanups.push(() => {
              media.removeEventListener("pointermove", move);
              media.removeEventListener("pointerleave", leave);
            });
          });
        }

        return () => cleanups.forEach((fn) => fn());
      },
      scope
    );

    return () => mm.revert();
  }, [scopeRef]);
}
