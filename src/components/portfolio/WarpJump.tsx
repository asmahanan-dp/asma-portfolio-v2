import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { gsap } from "../../lib/gsap";

const WARP_LINES = 16;

/**
 * The scrubbed jump from the palace world into the universe.
 * Straight light rails and a vertical slit only — no circular tunnel.
 * The whole sequence is driven by scroll progress and is skipped for
 * reduced-motion visitors.
 */
export default function WarpJump() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = rootRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 88%",
          end: "bottom 12%",
          scrub: 0.65,
        },
      });

      timeline
        .fromTo(
          ".warp-line",
          { xPercent: -42, scaleX: 0.32, opacity: 0.08 },
          {
            xPercent: 42,
            scaleX: 1,
            opacity: 0.72,
            ease: "none",
            stagger: { each: 0.012, from: "random" },
          },
          0
        )
        .fromTo(
          ".warp-slit",
          { scaleY: 0.08, opacity: 0.25 },
          { scaleY: 1, opacity: 0.9, ease: "none" },
          0
        )
        .fromTo(
          ".warp-title",
          { letterSpacing: "0.26em", opacity: 0.18, yPercent: 8 },
          { letterSpacing: "0.02em", opacity: 1, yPercent: 0, ease: "none" },
          0
        )
        .fromTo(
          ".warp-word",
          { yPercent: 120, opacity: 0 },
          { yPercent: 0, opacity: 1, stagger: 0.1, duration: 0.55, ease: "power2.out" },
          0.1
        )
        .fromTo(
          ".warp-meter i",
          { scaleX: 0 },
          { scaleX: 1, ease: "none" },
          0
        );

      return () => {
        timeline.scrollTrigger?.kill();
        timeline.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="warp-jump" id="warp" aria-labelledby="warp-title" ref={rootRef}>
      <div className="warp-lines" aria-hidden="true">
        {Array.from({ length: WARP_LINES }).map((_, index) => (
          <span
            className="warp-line"
            key={index}
            style={{ "--wi": index } as CSSProperties}
          />
        ))}
      </div>

      <span className="warp-slit" aria-hidden="true" />

      <div className="warp-content">
        <p className="warp-coord">PALACE / I — UNIVERSE / II</p>
        <h2 className="warp-title" id="warp-title">
          <span className="warp-word">THE WARP</span>{" "}
          <span className="warp-word warp-word-accent">JUMP.</span>
        </h2>
        <p className="warp-copy">
          The palace ends at the edge of the known. Beyond it: a universe of
          skills, tools and ideas, held in one field.
        </p>
        <span className="warp-meter" aria-hidden="true">
          <i />
        </span>
      </div>

      <span className="warp-bottom" aria-hidden="true">
        SCROLL TO JUMP · HOLD THE LINE
      </span>
    </section>
  );
}
