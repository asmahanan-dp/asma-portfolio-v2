import { useLayoutEffect, type RefObject } from "react";
import { gsap } from "../lib/gsap";

/**
 * The palace-gate opening after the frozen intro.
 * It lasts under 3 seconds and is completely skipped for visitors who
 * prefer reduced motion.
 */
export function useHeroOpening(scopeRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const gates = scope.querySelector<HTMLElement>(".palace-gates");
    const mm = gsap.matchMedia();

    const finish = () => {
      if (gates) {
        gsap.set(gates, { display: "none" });
        gates.setAttribute("aria-hidden", "true");
      }
    };

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        if (gates) {
          gsap.set(gates, { display: "block", opacity: 1 });
          gsap.set(".gate-door-left", { xPercent: 0 });
          gsap.set(".gate-door-right", { xPercent: 0 });
          gsap.set(".gate-beam", { opacity: 0 });
          gsap.set(".gate-flash", { opacity: 0 });
        }

        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          onComplete: finish,
        });

        tl.to(".gate-beam", { opacity: 1, duration: 0.3, ease: "power2.in" }, 0.05)
          .to(".gate-door-left", { xPercent: -100, duration: 1.85, ease: "power3.inOut" }, 0.25)
          .to(".gate-door-right", { xPercent: 100, duration: 1.85, ease: "power3.inOut" }, 0.25)
          .fromTo(
            ".gate-flash",
            { opacity: 0 },
            { opacity: 0.8, duration: 0.16, yoyo: true, repeat: 1 },
            0.9
          )
          .to(".gate-beam", { opacity: 0, duration: 0.65 }, 1.35)
          .to(gates, { opacity: 0, duration: 0.4, pointerEvents: "none" }, 2.08)

          // the hero arrives while the doors are still parting
          .from(".portfolio-nav", { y: -24, opacity: 0, duration: 0.8 }, 0.55)
          .from(".hero-eyebrow", { y: 18, opacity: 0, duration: 0.7 }, 0.7)
          .from(
            ".hero-title .char",
            {
              yPercent: 130,
              rotate: 6,
              transformOrigin: "left bottom",
              duration: 1,
              stagger: 0.055,
              ease: "power4.out",
            },
            0.85
          )
          .from(".hero-role", { y: 12, opacity: 0, duration: 0.6, stagger: 0.08 }, 1.25)
          .from(".hero-tagline", { opacity: 0, duration: 0.7 }, 1.45)
          .from(".hero-description", { y: 20, opacity: 0, duration: 0.8 }, 1.55)
          .from(".hero-cta-wrap", { y: 18, opacity: 0, duration: 0.7 }, 1.7)
          .from(".hero-portrait", { y: 30, opacity: 0, duration: 1.1 }, 0.75)
          .from(".cinema-portrait-light", { opacity: 0, duration: 1.4, ease: "power2.out" }, 0.85)
          .from(".hero-backdrop-name", { opacity: 0, y: 18, duration: 1.6 }, 0.9)
          .from(".hero-bottom", { opacity: 0, duration: 0.8 }, 1.9);

      },
      scope
    );

    // reduced motion: no gate animation, the palace is simply already open
    mm.add(
      "(prefers-reduced-motion: reduce)",
      () => {
        if (gates) gsap.set(gates, { display: "none" });
      },
      scope
    );

    return () => {
      mm.revert();
    };
  }, [scopeRef]);
}
