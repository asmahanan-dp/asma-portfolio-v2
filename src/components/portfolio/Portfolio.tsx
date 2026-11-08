import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import GlobalBackground from "./GlobalBackground";
import HomeChapter from "./HomeChapter";
import AboutChapter from "./AboutChapter";
import SkillsChapter from "./SkillsChapter";
import AIToolsChapter from "./AIToolsChapter";
import ProjectsChapter from "./ProjectsChapter";
import ContactChapter from "./ContactChapter";
import SiteNav from "./SiteNav";
import AsmaAI from "../assistant/AsmaAI";
import { setLenis, scrollToSection } from "../../lib/scroll";
import "./portfolio.css";
import "../../styles/tokens.css";
import "../../styles/sections.css";

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ["home", "about", "skills", "ai-tools", "projects", "contact"];

export default function Portfolio() {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("home");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // One Lenis instance, shared with the nav, footer and ASMA AI.
  useEffect(() => {
    const progress = progressRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let lenisScrollHandler: (() => void) | null = null;
    let ticker: ((time: number) => void) | null = null;

    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress?.style.setProperty("--progress", String(max > 0 ? y / max : 0));

      let current = SECTION_IDS[0] ?? "home";
      for (const id of SECTION_IDS) {
        const section = document.getElementById(id);
        if (!section) continue;
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.42) current = id;
      }
      setActive((previous) => (previous === current ? previous : current));
    };

    if (!reduceMotion.matches) {
      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 1.1,
      });
      setLenis(lenis);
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
      if (!href?.startsWith("#")) return;
      event.preventDefault();
      scrollToSection(href);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
      if (lenis) {
        if (lenisScrollHandler) lenis.off("scroll", lenisScrollHandler);
        lenis.destroy();
        setLenis(null);
      }
      if (ticker) {
        gsap.ticker.remove(ticker);
        gsap.ticker.lagSmoothing(500, 33);
      }
    };
  }, []);

  // Refresh triggers only after the type and video metadata have settled.
  useEffect(() => {
    const timers: number[] = [];
    let disposed = false;

    const refresh = () => {
      if (!disposed) ScrollTrigger.refresh();
    };

    document.fonts?.ready.then(refresh).catch(() => undefined);
    timers.push(window.setTimeout(refresh, 600));
    timers.push(window.setTimeout(refresh, 1800));
    window.addEventListener("load", refresh);
    document.addEventListener("loadedmetadata", refresh, true);

    return () => {
      disposed = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("load", refresh);
      document.removeEventListener("loadedmetadata", refresh, true);
    };
  }, []);

  // Magnetic controls and the custom cursor live only where a real pointer exists.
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

    const mm = gsap.matchMedia();

    mm.add("(hover: hover) and (pointer: fine)", () => {
      document.documentElement.classList.add("has-custom-cursor");
      gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

      const dotX = gsap.quickTo(dot, "x", { duration: 0.06, ease: "none" });
      const dotY = gsap.quickTo(dot, "y", { duration: 0.06, ease: "none" });
      const ringX = gsap.quickTo(ring, "x", { duration: 0.42, ease: "power3" });
      const ringY = gsap.quickTo(ring, "y", { duration: 0.42, ease: "power3" });

      const show = () => {
        dot.classList.add("is-visible");
        ring.classList.add("is-visible");
      };
      const hide = () => {
        dot.classList.remove("is-visible");
        ring.classList.remove("is-visible");
      };

      const onPointerMove = (event: PointerEvent) => {
        show();
        dotX(event.clientX);
        dotY(event.clientY);
        ringX(event.clientX);
        ringY(event.clientY);
      };
      const onPointerDown = () => ring.classList.add("is-down");
      const onPointerUp = () => ring.classList.remove("is-down");

      const onPointerOver = (event: PointerEvent) => {
        const target =
          event.target instanceof Element
            ? event.target.closest<HTMLElement>("[data-cursor]")
            : null;
        if (!target) return;
        label.textContent = target.dataset.cursor ?? "VIEW";
        ring.classList.add("is-active");
      };
      const onPointerOut = (event: PointerEvent) => {
        const target =
          event.target instanceof Element
            ? event.target.closest<HTMLElement>("[data-cursor]")
            : null;
        if (!target) return;
        const related = event.relatedTarget instanceof Element ? event.relatedTarget : null;
        if (related && target.contains(related)) return;
        ring.classList.remove("is-active");
        label.textContent = "";
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointerup", onPointerUp);
      window.addEventListener("blur", hide);
      document.addEventListener("pointerover", onPointerOver);
      document.addEventListener("pointerout", onPointerOut);
      document.addEventListener("pointerleave", hide);
      document.addEventListener("pointerenter", show);

      return () => {
        document.documentElement.classList.remove("has-custom-cursor");
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("blur", hide);
        document.removeEventListener("pointerover", onPointerOver);
        document.removeEventListener("pointerout", onPointerOut);
        document.removeEventListener("pointerleave", hide);
        document.removeEventListener("pointerenter", show);
        gsap.set([dot, ring], { clearProps: "transform" });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <>
      <GlobalBackground />
      <div className="grain-overlay" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true">
        <span ref={progressRef} className="scroll-progress-bar" />
      </div>
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true">
        <span className="cursor-label" />
      </div>

      <div className="portfolio" ref={rootRef}>
        <SiteNav active={active} />
        <main id="main" className="pf-main">
          <HomeChapter />
          <AboutChapter />
          <SkillsChapter />
          <AIToolsChapter />
          <ProjectsChapter />
          <ContactChapter />
        </main>
      </div>

      <AsmaAI />
    </>
  );
}
