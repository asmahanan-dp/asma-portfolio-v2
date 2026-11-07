import { useLayoutEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { gsap } from "../../lib/gsap";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { FINAL_HERO } from "../../data/cinematicMedia";
import { profile } from "../../data/portfolio-content";
import SplitText from "./SplitText";
import CinematicVideo from "../portfolio/CinematicVideo";
import "../../styles/realm/hero.css";

const glowStyle = { "--glow": "#3b2f8a3d", "--glow-x": "68%" } as CSSProperties;

export default function RealmHero() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const scope = root.current;
    if (!scope || reduced) return;
    const context = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-hero-atmo]", { opacity: 0.35, duration: 1.2 }, 0)
        .from("[data-hero-line] .realm-split__i", { yPercent: 118, duration: 1, stagger: 0.032 }, 0.05)
        .from("[data-hero-fade]", { opacity: 0, y: 18, duration: 0.9, stagger: 0.09 }, 0.22)
        .from(".realm-hero__portrait-inner img", { scale: 1.06, duration: 1.6 }, 0)
        .fromTo(
          ".realm-hero__sweep",
          { xPercent: -120, opacity: 0.55 },
          { xPercent: 120, opacity: 0, duration: 1.6 },
          0.1,
        );
    }, scope);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)", () => {
      const movers = Array.from(scope.querySelectorAll<HTMLElement>("[data-depth]")).map((element) => ({
        depth: Number(element.dataset.depth || 6),
        x: gsap.quickTo(element, "x", { duration: 1, ease: "power3.out" }),
        y: gsap.quickTo(element, "y", { duration: 1, ease: "power3.out" }),
      }));
      const move = (event: PointerEvent) => {
        movers.forEach((mover) => {
          mover.x((event.clientX / window.innerWidth - 0.5) * mover.depth);
          mover.y((event.clientY / window.innerHeight - 0.5) * mover.depth);
        });
      };
      scope.addEventListener("pointermove", move, { passive: true });
      return () => scope.removeEventListener("pointermove", move);
    });
    return () => {
      mm.revert();
      context.revert();
    };
  }, [reduced]);

  return (
    <section className="realm-scene realm-hero" id="home" aria-labelledby="realm-hero-name" style={glowStyle}>
      <div className="realm-scene__glow" />
      <div className="realm-hero__atmo" data-hero-atmo aria-hidden="true">
        <span className="realm-hero__haze realm-hero__haze--one" />
        <span className="realm-hero__haze realm-hero__haze--two" />
        {__HERO_FILM_AVAILABLE__ ? <CinematicVideo media={FINAL_HERO} priority className="realm-hero__video" /> : null}
      </div>
      <div className="realm-hero__bg" aria-hidden="true">
        <span data-depth="14">ASMA</span>
        <span data-depth="7">HANAN</span>
      </div>

      <div className="realm-hero__inner">
        <div className="realm-hero__copy">
          <p className="realm-kicker" data-hero-fade>SCENE 01 / OPENING · {profile.location.toUpperCase()}</p>
          <h1 className="realm-hero__name" id="realm-hero-name" data-hero-line>
            <SplitText text={profile.name} mode="chars" />
          </h1>
          <p className="realm-hero__role" data-hero-fade>{profile.role}</p>
          <p className="realm-hero__statement" data-hero-fade>{profile.statement}</p>
          <div className="realm-hero__actions" data-hero-fade>
            <a className="realm-btn" href="#projects">ENTER THE WORK <span aria-hidden="true">↗</span></a>
            <a className="realm-btn realm-btn--ghost" href="#contact">OPEN A CHANNEL <span aria-hidden="true">↗</span></a>
          </div>
          <ul className="realm-hero__meta" data-hero-fade>
            <li><span>ROLE</span>{profile.roleLines[0]}</li>
            <li><span>FOCUS</span>{profile.roleLines[1]}</li>
            <li><span>STUDY</span>{profile.education.toUpperCase()}</li>
          </ul>
        </div>

        <figure className="realm-hero__portrait realm-corner-frame" data-depth="6">
          <div className="realm-hero__portrait-glow" aria-hidden="true" />
          <div className="realm-hero__portrait-inner">
            <img
              src={profile.portrait}
              alt={profile.portraitAlt}
              width={profile.portraitWidth}
              height={profile.portraitHeight}
              fetchPriority="high"
              decoding="async"
            />
            <span className="realm-hero__sweep" aria-hidden="true" />
          </div>
          <figcaption className="realm-mono">{profile.location} / PORTRAIT 01 / {profile.education.toUpperCase()}</figcaption>
        </figure>
      </div>

      <div className="realm-hero__foot" data-hero-fade>
        <span className="realm-mono">SCROLL TO DECODE</span>
        <span className="realm-hero__cue" aria-hidden="true">↓</span>
        <span className="realm-mono">HUD / {profile.roleLines.join(" · ")}</span>
      </div>
    </section>
  );
}
