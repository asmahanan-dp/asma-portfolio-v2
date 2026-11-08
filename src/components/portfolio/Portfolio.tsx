import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import TechBackground from "./TechBackground";
import FloatingSkillsScene from "./FloatingSkillsScene";
import AIToolCategory from "./AIToolCategory";
import {
  AI_TOOLS_SUBTITLE,
  AI_TOOL_GROUPS,
  CONTACT,
  MARQUEE_WORDS,
  PILLARS,
  PROFILE,
  PROJECTS,
} from "../../data/portfolioData";
import type { Project } from "../../data/portfolioData";
import "./portfolio.css";

gsap.registerPlugin(ScrollTrigger);

const pad = (value: number) => String(value).padStart(2, "0");

function SectionLabel({ number, children }: { number: string; children: string }) {
  return (
    <p className="section-label reveal">
      <span>{number}</span> / {children}
    </p>
  );
}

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

          <p className="hero-desc">
            Building immersive digital experiences where creativity meets technology.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#work" data-scroll data-magnetic data-cursor="VIEW">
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
    <div className="marquee" aria-label="Dream, develop, design, creative technologist, cinematic web, immersive experiences">
      <div className="marquee-track" ref={trackRef}>
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const video = videoRef.current;
    if (!card || !video) return;

    video.pause();

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.24 },
    );

    const onVisibilityChange = () => {
      if (document.hidden) {
        video.pause();
        return;
      }
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        video.play().catch(() => undefined);
      }
    };

    observer.observe(card);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      video.pause();
    };
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    const media = mediaRef.current;
    const video = videoRef.current;
    if (!card || !media || !video) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.set(media, { clipPath: "circle(0% at 50% 50%)" });
        gsap.to(media, {
          clipPath: "circle(150% at 50% 50%)",
          duration: 1.45,
          ease: "power3.inOut",
          scrollTrigger: { trigger: card, start: "top 82%", once: true },
        });

        gsap.fromTo(
          video,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
          },
        );

        const copyItems = card.querySelectorAll<HTMLElement>(".project-copy-main > *");
        gsap.fromTo(
          copyItems,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: { trigger: card, start: "top 78%", once: true },
          },
        );
      }, card);

      return () => context.revert();
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    const media = mediaRef.current;
    const tilt = tiltRef.current;
    if (!card || !media || !tilt) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
      const rotateX = gsap.quickTo(tilt, "rotationX", { duration: 0.75, ease: "power3" });
      const rotateY = gsap.quickTo(tilt, "rotationY", { duration: 0.75, ease: "power3" });

      const onPointerMove = (event: PointerEvent) => {
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        rotateX((py - 0.5) * -6);
        rotateY((px - 0.5) * 8);
        media.style.setProperty("--glare-x", `${(px * 100).toFixed(2)}%`);
        media.style.setProperty("--glare-y", `${(py * 100).toFixed(2)}%`);
        media.style.setProperty("--glare-opacity", "1");
      };

      const onPointerLeave = () => {
        rotateX(0);
        rotateY(0);
        media.style.setProperty("--glare-opacity", "0");
      };

      card.addEventListener("pointermove", onPointerMove);
      card.addEventListener("pointerleave", onPointerLeave);

      return () => {
        card.removeEventListener("pointermove", onPointerMove);
        card.removeEventListener("pointerleave", onPointerLeave);
        gsap.killTweensOf(tilt);
        gsap.set(tilt, { clearProps: "transform" });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <article className="project-card" ref={cardRef}>
      <div className="project-tilt" ref={tiltRef}>
        <div className="project-media" ref={mediaRef} data-cursor="VIEW">
          <video
            className="project-video"
            ref={videoRef}
            muted
            loop
            playsInline
            preload="metadata"
            disablePictureInPicture
            aria-hidden="true"
          >
            <source src={project.video} type="video/mp4" />
            {project.videoWebm ? <source src={project.videoWebm} type="video/webm" /> : null}
          </video>
          <span className="project-scrim" aria-hidden="true" />
          <span className="project-glare" aria-hidden="true" />
          <div className="project-media-hud">
            <span>FILM / {project.index}</span>
            <span>{project.year}</span>
          </div>
          <div className="project-live" aria-hidden="true">
            <i /> LOOP
          </div>
        </div>

        <div className="project-copy">
          <div className="project-copy-main">
            <span className="project-index">{project.index}</span>
            <h3>{project.title}</h3>
            <p className="project-category">{project.category}</p>
            <p className="project-desc">{project.description}</p>
            <ul className="project-tags">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>

          <a
            className="project-arrow"
            href={project.video}
            target="_blank"
            rel="noreferrer"
            aria-label={`View the ${project.title} film`}
            data-cursor="VIEW"
            data-magnetic
          >
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}

function AboutSection() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="section-inner">
        <header className="section-head">
          <SectionLabel number="01">ABOUT</SectionLabel>
          <h2 className="section-title reveal" id="about-title">
            BEYOND THE <span className="accent-flow">CODE.</span>
          </h2>
          <p className="section-sub reveal">CREATIVITY MEETS TECHNOLOGY.</p>
        </header>

        <div className="about-grid">
          <div className="about-copy">
            {PROFILE.about.map((paragraph, index) => (
              <p className={index === 0 ? "about-lead reveal" : "reveal"} key={paragraph}>
                {paragraph}
              </p>
            ))}

            <div className="about-exploring reveal">
              <h3>CURRENTLY EXPLORING</h3>
              <ul>
                {PROFILE.exploring.map((item) => (
                  <li key={item}>
                    <span aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="about-aside reveal">
            <div className="about-quote">
              <span className="quote-mark" aria-hidden="true">
                “
              </span>
              <p>Design is the space between what a thing does and what it makes you feel.</p>
              <span className="quote-rule" aria-hidden="true" />
              <small>WORKING PRINCIPLE / 01</small>
            </div>

            <div className="about-stat">
              <strong>24</strong>
              <span>DISCIPLINES IN ORBIT</span>
            </div>
          </aside>
        </div>

        <div className="pillars">
          {PILLARS.map((pillar) => (
            <article className="pillar reveal" key={pillar.title}>
              <span className="pillar-index">{pillar.index}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
              <span className="pillar-line" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section className="section projects" id="work" aria-labelledby="projects-title">
      <div className="section-inner">
        <header className="section-head">
          <SectionLabel number="02">SELECTED PROJECTS</SectionLabel>
          <h2 className="section-title reveal" id="projects-title">
            A FEW THINGS IN MY <span className="accent-flow">WORLD.</span>
          </h2>
          <p className="section-sub reveal">FOUR FILMS / FOUR DIFFERENT REALITIES</p>
        </header>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <div className="section-inner">
        <header className="section-head">
          <SectionLabel number="03">SKILLS</SectionLabel>
          <h2 className="section-title reveal" id="skills-title">
            THE TECHNICAL <span className="accent-flow">SPACE.</span>
          </h2>
          <p className="section-sub reveal">A CONSTELLATION OF DISCIPLINES</p>
        </header>

        <div className="skills-layout">
          <FloatingSkillsScene />

          <aside className="skills-side reveal">
            <p className="skills-side-kicker">THE ORBIT</p>
            <p className="skills-side-copy">
              A working set of languages, tools and instincts — held together by curiosity and a
              refusal to treat design and engineering as separate rooms.
            </p>

            <div className="skills-stats">
              <div>
                <strong>24</strong>
                <span>SKILLS</span>
              </div>
              <div>
                <strong>∞</strong>
                <span>CURIOSITY</span>
              </div>
            </div>

            <p className="skills-side-note">
              DRAG THE SPHERE IN ANY DIRECTION
              <br />
              RELEASE TO LET IT DRIFT
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

function AIToolsSection() {
  return (
    <section className="section ai-tools" id="ai-tools" aria-labelledby="ai-title">
      <div className="section-inner">
        <header className="section-head">
          <SectionLabel number="04">AI TOOLS</SectionLabel>
          <h2 className="section-title reveal" id="ai-title">
            35 TOOLS. <span className="accent-flow">INFINITE POSSIBILITIES.</span>
          </h2>
          <p className="section-sub reveal">{AI_TOOLS_SUBTITLE}</p>
        </header>

        <div className="ai-groups">
          {AI_TOOL_GROUPS.map((group) => (
            <AIToolCategory key={group.title} title={group.title} tools={group.tools} />
          ))}
        </div>

        <p className="ai-note">Letter marks are neutral identifiers, not official logos.</p>
      </div>
    </section>
  );
}

function ContactSection() {
  const year = new Date().getFullYear();

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="section-inner">
        <header className="section-head contact-head">
          <SectionLabel number="05">CONTACT</SectionLabel>
          <h2 className="section-title contact-title reveal" id="contact-title">
            LET&apos;S CREATE SOMETHING <span className="accent-flow">EXTRAORDINARY.</span>
          </h2>
        </header>

        <div className="contact-grid">
          <div className="contact-copy reveal">
            <p>
              Have a project, a strange idea, or a world that needs building? The portal is open.
            </p>
            <div className="contact-actions">
              <a
                className="btn btn-primary"
                href={`mailto:${CONTACT.email}`}
                data-magnetic
                data-cursor="VIEW"
              >
                <span>LET&apos;S CONNECT</span>
                <span className="btn-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
              <a className="btn btn-ghost" href="#home" data-scroll data-magnetic>
                <span>BACK TO TOP</span>
                <span className="btn-arrow" aria-hidden="true">
                  ↑
                </span>
              </a>
            </div>
          </div>

          <ul className="contact-list reveal">
            <li>
              <span className="contact-label">GITHUB</span>
              <a href={CONTACT.github} target="_blank" rel="noreferrer">
                {CONTACT.githubLabel}
              </a>
            </li>
            <li>
              <span className="contact-label">EMAIL</span>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            <li>
              <span className="contact-label">PHONE</span>
              <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            </li>
            <li>
              <span className="contact-label">LOCATION</span>
              <span>{PROFILE.location}</span>
            </li>
          </ul>
        </div>

        <footer className="site-footer">
          <span>ASMA HANAN © {year}</span>
          <span>MADE WITH INTENTION.</span>
        </footer>
      </div>
    </section>
  );
}

export default function Portfolio() {
  const rootRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    const progress = progressRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let lenisScrollHandler: (() => void) | null = null;
    let ticker: ((time: number, deltaTime: number) => void) | null = null;
    let lastScroll = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress?.style.setProperty("--progress", String(max > 0 ? y / max : 0));

      if (nav) {
        nav.classList.toggle("is-glass", y > 80);
        if (y > lastScroll + 8 && y > 320) nav.classList.add("is-hidden");
        else if (y < lastScroll - 8 || y < 120) nav.classList.remove("is-hidden");
      }
      lastScroll = y;
    };

    if (!reduceMotion.matches) {
      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 1.1,
      });
      lenisRef.current = lenis;
      lenisScrollHandler = () => ScrollTrigger.update();
      lenis.on("scroll", lenisScrollHandler);
      ticker = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(ticker);
      gsap.ticker.lagSmoothing(0);
    }

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>("a[data-scroll]");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      const section = document.querySelector<HTMLElement>(href);
      if (!section) return;

      event.preventDefault();
      if (lenis) {
        lenis.scrollTo(section, { offset: -64, duration: 1.35 });
      } else {
        section.scrollIntoView({
          behavior: reduceMotion.matches ? "auto" : "smooth",
          block: "start",
        });
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    onScroll();

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 350);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
      if (lenis) {
        if (lenisScrollHandler) lenis.off("scroll", lenisScrollHandler);
        lenis.destroy();
        lenisRef.current = null;
      }
      if (ticker) {
        gsap.ticker.remove(ticker);
        gsap.ticker.lagSmoothing(500, 33);
      }
    };
  }, []);

  useEffect(() => {
    const hero = document.getElementById("home");
    const portal = portalRef.current;
    if (!hero || !portal) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      portal.style.display = "none";
      hero.style.clipPath = "none";
      return;
    }

    const rings = portal.querySelectorAll<HTMLElement>(".portal-ring");
    gsap.set(portal, { display: "grid", opacity: 1 });
    gsap.set(hero, { clipPath: "circle(0% at 50% 48%)" });
    gsap.set(rings, { scale: 0.08, opacity: 0 });

    const timeline = gsap.timeline({
      onComplete: () => {
        gsap.set(portal, { display: "none" });
        gsap.set(hero, { clearProps: "clipPath" });
      },
    });

    timeline
      .to(hero, { clipPath: "circle(150% at 50% 48%)", duration: 2.3, ease: "power3.inOut" }, 0.15)
      .to(rings, { opacity: 1, scale: 1, duration: 1.05, ease: "power3.out", stagger: 0.12 }, 0)
      .to(rings, { scale: 9, opacity: 0, duration: 1.9, ease: "power3.in", stagger: 0.16 }, 0.9)
      .to(portal, { opacity: 0, duration: 0.5 }, 2.1);

    return () => {
      timeline.kill();
      gsap.set(portal, { clearProps: "display,opacity" });
      gsap.set(hero, { clearProps: "clipPath" });
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        const reveals = gsap.utils.toArray<HTMLElement>(".reveal", root);
        reveals.forEach((element) => {
          gsap.fromTo(
            element,
            { y: 32, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.1,
              ease: "power3.out",
              scrollTrigger: { trigger: element, start: "top 88%", once: true },
            },
          );
        });
      }, root);

      return () => context.revert();
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
      const elements = Array.from(root.querySelectorAll<HTMLElement>("[data-magnetic]"));
      const cleanups = elements.map((element) => {
        const xTo = gsap.quickTo(element, "x", { duration: 0.5, ease: "power3" });
        const yTo = gsap.quickTo(element, "y", { duration: 0.5, ease: "power3" });

        const onPointerMove = (event: PointerEvent) => {
          const rect = element.getBoundingClientRect();
          xTo((event.clientX - (rect.left + rect.width / 2)) * 0.18);
          yTo((event.clientY - (rect.top + rect.height / 2)) * 0.22);
        };

        const onPointerLeave = () => {
          xTo(0);
          yTo(0);
        };

        element.addEventListener("pointermove", onPointerMove);
        element.addEventListener("pointerleave", onPointerLeave);

        return () => {
          element.removeEventListener("pointermove", onPointerMove);
          element.removeEventListener("pointerleave", onPointerLeave);
          gsap.killTweensOf(element);
          gsap.set(element, { clearProps: "transform" });
        };
      });

      return () => cleanups.forEach((cleanup) => cleanup());
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const label = ring.querySelector<HTMLElement>(".cursor-label");
    if (!label) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mm = gsap.matchMedia();

    mm.add("(hover: hover) and (pointer: fine)", () => {
      document.documentElement.classList.add("has-custom-cursor");
      gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

      const dotDuration = reduceMotion.matches ? 0 : 0.06;
      const ringDuration = reduceMotion.matches ? 0 : 0.42;
      const dotX = gsap.quickTo(dot, "x", { duration: dotDuration, ease: "none" });
      const dotY = gsap.quickTo(dot, "y", { duration: dotDuration, ease: "none" });
      const ringX = gsap.quickTo(ring, "x", { duration: ringDuration, ease: "power3" });
      const ringY = gsap.quickTo(ring, "y", { duration: ringDuration, ease: "power3" });

      const showCursor = () => {
        dot.classList.add("is-visible");
        ring.classList.add("is-visible");
      };

      const hideCursor = () => {
        dot.classList.remove("is-visible");
        ring.classList.remove("is-visible");
      };

      const onPointerMove = (event: PointerEvent) => {
        showCursor();
        dotX(event.clientX);
        dotY(event.clientY);
        ringX(event.clientX);
        ringY(event.clientY);
      };

      const onPointerDown = () => ring.classList.add("is-down");
      const onPointerUp = () => ring.classList.remove("is-down");

      const onPointerOver = (event: PointerEvent) => {
        const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-cursor]") : null;
        if (!target) return;
        label.textContent = target.dataset.cursor ?? "VIEW";
        ring.classList.add("is-active");
      };

      const onPointerOut = (event: PointerEvent) => {
        const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-cursor]") : null;
        if (!target) return;
        const related = event.relatedTarget instanceof Element ? event.relatedTarget : null;
        if (related && target.contains(related)) return;
        ring.classList.remove("is-active");
        label.textContent = "";
      };

      const onBlur = () => hideCursor();

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointerup", onPointerUp);
      window.addEventListener("blur", onBlur);
      document.addEventListener("pointerover", onPointerOver);
      document.addEventListener("pointerout", onPointerOut);
      document.addEventListener("pointerleave", hideCursor);
      document.addEventListener("pointerenter", showCursor);

      return () => {
        document.documentElement.classList.remove("has-custom-cursor");
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("blur", onBlur);
        document.removeEventListener("pointerover", onPointerOver);
        document.removeEventListener("pointerout", onPointerOut);
        document.removeEventListener("pointerleave", hideCursor);
        document.removeEventListener("pointerenter", showCursor);
        gsap.set([dot, ring], { clearProps: "transform" });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <>
      <TechBackground />
      <div className="grain-overlay" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true">
        <span ref={progressRef} className="scroll-progress-bar" />
      </div>
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true">
        <span className="cursor-label" />
      </div>

      <div className="portfolio" ref={rootRef}>
        <div className="portal-opening" ref={portalRef} aria-hidden="true">
          <span className="portal-ring portal-ring-one" />
          <span className="portal-ring portal-ring-two" />
          <span className="portal-ring portal-ring-three" />
        </div>

        <header className="site-nav" ref={navRef}>
          <a className="nav-logo" href="#home" data-scroll data-cursor="VIEW">
            ASMA HANAN
          </a>
          <p className="nav-role">CREATIVE TECHNOLOGIST</p>
          <a className="nav-connect" href="#contact" data-scroll data-magnetic data-cursor="VIEW">
            <span>LET&apos;S CONNECT</span>
            <span className="nav-connect-dot" aria-hidden="true" />
          </a>
        </header>

        <main>
          <HeroSection />
          <MarqueeSection />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <AIToolsSection />
          <ContactSection />
        </main>
      </div>
    </>
  );
}
