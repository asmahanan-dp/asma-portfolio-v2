import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MARQUEE_WORDS, PROFILE } from "../../data/portfolioData";

const pad = (value: number) => String(value).padStart(2, "0");

function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const start = Date.now();
    const updateClock = () => {
      const total = Math.floor((Date.now() - start) / 1000);
      const hours = pad(Math.floor(total / 3600));
      const minutes = pad(Math.floor((total % 3600) / 60));
      const seconds = pad(total % 60);
      if (clockRef.current) clockRef.current.textContent = `${hours}:${minutes}:${seconds}`;
    };
    updateClock();
    const interval = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const letters = hero.querySelectorAll<HTMLSpanElement>(".hero-letter");
      const eyebrow = hero.querySelector<HTMLElement>(".hero-eyebrow");
      const desc = hero.querySelector<HTMLElement>(".hero-desc");
      const actions = hero.querySelector<HTMLElement>(".hero-actions");
      const meta = hero.querySelector<HTMLElement>(".hero-meta");
      const visual = hero.querySelector<HTMLElement>(".hero-visual");
      const targets = [eyebrow, desc, actions, meta, visual].filter(
        (element): element is HTMLElement => element !== null,
      );

      gsap.set(letters, {
        opacity: 0,
        y: 92,
        rotationX: -76,
        filter: "blur(14px)",
        transformPerspective: 900,
      });
      gsap.set(targets, { opacity: 0, y: 28 });

      const timeline = gsap.timeline({ delay: 1.05 });
      timeline
        .to(
          letters,
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            filter: "blur(0px)",
            duration: 1.45,
            ease: "power4.out",
            stagger: 0.065,
          },
          0,
        )
        .to(eyebrow, { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, 0.1)
        .to(visual, { opacity: 1, y: 0, duration: 1.6, ease: "power3.out" }, 0.2)
        .to(desc, { opacity: 1, y: 0, duration: 1.05, ease: "power2.out" }, 0.72)
        .to(actions, { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, 0.9)
        .to(meta, { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, 1.05);

      return () => {
        timeline.kill();
      };
    });

    mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
      const scene = sceneRef.current;
      const halo = haloRef.current;
      const orbit = orbitRef.current;
      if (!scene || !halo || !orbit) return;

      const sceneX = gsap.quickTo(scene, "x", { duration: 0.9, ease: "power3" });
      const sceneY = gsap.quickTo(scene, "y", { duration: 0.9, ease: "power3" });
      const haloX = gsap.quickTo(halo, "x", { duration: 1.15, ease: "power3" });
      const haloY = gsap.quickTo(halo, "y", { duration: 1.15, ease: "power3" });
      const orbitX = gsap.quickTo(orbit, "x", { duration: 1.25, ease: "power3" });
      const orbitY = gsap.quickTo(orbit, "y", { duration: 1.25, ease: "power3" });

      const onPointerMove = (event: PointerEvent) => {
        const rect = hero.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        sceneX((px - 0.5) * 15);
        sceneY((py - 0.5) * 15);
        haloX((px - 0.5) * -28);
        haloY((py - 0.5) * -24);
        orbitX((px - 0.5) * 34);
        orbitY((py - 0.5) * 28);
        hero.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
        hero.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
      };

      const onPointerLeave = () => {
        sceneX(0);
        sceneY(0);
        haloX(0);
        haloY(0);
        orbitX(0);
        orbitY(0);
        hero.style.setProperty("--spot-x", "50%");
        hero.style.setProperty("--spot-y", "38%");
      };

      hero.addEventListener("pointermove", onPointerMove);
      hero.addEventListener("pointerleave", onPointerLeave);

      return () => {
        hero.removeEventListener("pointermove", onPointerMove);
        hero.removeEventListener("pointerleave", onPointerLeave);
        gsap.killTweensOf([scene, halo, orbit]);
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef} aria-labelledby="hero-title">
      <div className="hero-spotlight" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            THE WORLD OF A CREATIVE TECHNOLOGIST
          </p>

          <h1 className="hero-title" id="hero-title" aria-label="Asma Hanan">
            <span className="hero-name-line">
              {"ASMA".split("").map((letter, index) => (
                <span className="hero-letter" aria-hidden="true" key={`asma-${letter}-${index}`}>
                  {letter}
                </span>
              ))}
            </span>
            <span className="hero-name-line">
              {"HANAN".split("").map((letter, index) => (
                <span className="hero-letter" aria-hidden="true" key={`hanan-${letter}-${index}`}>
                  {letter}
                </span>
              ))}
              <span className="hero-letter hero-dot" aria-hidden="true">
                .
              </span>
            </span>
          </h1>

          <div className="hero-signature" aria-hidden="true">
            <i />
            <span>CREATIVE TECHNOLOGIST / 2026</span>
          </div>

          <p className="hero-desc">
            Building immersive digital experiences where creativity meets technology.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects" data-scroll data-magnetic data-cursor="VIEW">
              <span>EXPLORE MY WORK</span>
              <span className="btn-arrow" aria-hidden="true">
                ↓
              </span>
            </a>
            <a className="hero-link" href="#contact" data-scroll>
              START A CONVERSATION <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="hero-meta">
            <span>PORTFOLIO / 2026</span>
            <span>SCROLL TO ENTER</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait-scene" ref={sceneRef} data-cursor="VIEW">
            <div className="portrait-halo" ref={haloRef} aria-hidden="true" />

            <div className="portrait-orbits" ref={orbitRef} aria-hidden="true">
              <span className="orbit orbit-one">
                <i className="orbit-dot" />
              </span>
              <span className="orbit orbit-two">
                <i className="orbit-dot" />
              </span>
              <span className="orbit orbit-three">
                <i className="orbit-dot" />
              </span>
            </div>

            <div className="portrait-frame">
              <div className="portrait-frame-inner">
                <img src="/images/asma-portrait.png" alt="Portrait of Asma Hanan" />
                <span className="portrait-light" aria-hidden="true" />
                <span className="portrait-fade" aria-hidden="true" />
              </div>
            </div>

            <span className="portrait-corner corner-tl" aria-hidden="true" />
            <span className="portrait-corner corner-tr" aria-hidden="true" />
            <span className="portrait-corner corner-bl" aria-hidden="true" />
            <span className="portrait-corner corner-br" aria-hidden="true" />

            <div className="portrait-hud hud-top">
              <span>PORTAL / 001</span>
              <span className="status">
                <i aria-hidden="true" /> ONLINE
              </span>
            </div>
            <div className="portrait-hud hud-bottom">
              <span>ASMA HANAN</span>
              <span>{PROFILE.location}</span>
            </div>
            <div className="portrait-clock">
              <span className="clock-label">SESSION</span> T+<span ref={clockRef}>00:00:00</span>
            </div>
          </div>

          <div className="hero-visual-caption" aria-hidden="true">
            <span>FIG. 01</span>
            <span>THE PORTAL</span>
          </div>
        </div>
      </div>

      <div className="hero-side-label" aria-hidden="true">
        SCROLL / EXPLORE
      </div>
    </section>
  );
}

function MarqueeSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let progress = 0;
    let boost = 0;
    let lastScroll = window.scrollY;

    const tick = (_time: number, deltaTime: number) => {
      const dt = Math.min(deltaTime, 50) / 1000;
      progress = (progress + (1.25 + boost) * dt) % 50;
      gsap.set(track, { xPercent: -progress });
      boost *= Math.pow(0.9, dt * 60);
    };

    const onScroll = () => {
      const y = window.scrollY;
      boost = Math.min(9, boost + Math.abs(y - lastScroll) * 0.06);
      lastScroll = y;
    };

    gsap.ticker.add(tick);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const renderGroup = (hidden: boolean) => (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {MARQUEE_WORDS.map((word, index) => (
        <span className="marquee-unit" key={`${word}-${index}`}>
          <span className={`marquee-item ${index % 2 === 0 ? "is-outline" : "is-solid"}`}>
            {word}
          </span>
          <span className="marquee-diamond" aria-hidden="true" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      className="marquee"
      aria-label="Dream, develop, design, creative technologist, cinematic web, immersive experiences"
    >
      <div className="marquee-track" ref={trackRef}>
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}

export default function HomeChapter() {
  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <div className="home-seam" aria-hidden="true" />
    </>
  );
}
