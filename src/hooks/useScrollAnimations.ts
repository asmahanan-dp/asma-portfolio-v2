import { useLayoutEffect, type RefObject } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";

/** Scroll-driven animation for every section. Everything is reverted on cleanup. */
export function useScrollAnimations(scopeRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { motion } = context.conditions as { motion: boolean };

        // nav: solid after scrolling, hides when scrolling down
        const nav = scope.querySelector<HTMLElement>(".portfolio-nav");
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            if (!nav) return;
            const y = self.scroll();
            nav.classList.toggle("is-solid", y > 80);
            nav.classList.toggle("is-hidden", self.direction === 1 && y > 320);
          },
        });

        if (!motion) return;

        // progress bar
        gsap.set(".scroll-progress", { scaleX: 0, transformOrigin: "left center" });
        gsap.to(".scroll-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
        });

        // hero parallax
        const heroTrigger = { trigger: ".hero-section", start: "top top", scrub: true };

        gsap.to(".hero-content", {
          yPercent: -14,
          opacity: 0.15,
          ease: "none",
          scrollTrigger: { ...heroTrigger, end: "bottom 30%" },
        });
        gsap.to(".hero-portrait", {
          yPercent: -9,
          ease: "none",
          scrollTrigger: { ...heroTrigger, end: "bottom top" },
        });

        // the palace chamber letterbox slides in and out
        gsap.utils.toArray<HTMLElement>(".about-bar", scope).forEach((bar) => {
          gsap.fromTo(
            bar,
            { scaleY: 1 },
            {
              scaleY: 0,
              transformOrigin: bar.classList.contains("about-bar-top") ? "top center" : "bottom center",
              ease: "none",
              scrollTrigger: {
                trigger: bar.parentElement,
                start: bar.classList.contains("about-bar-top") ? "top 80%" : "bottom 20%",
                end: bar.classList.contains("about-bar-top") ? "top 35%" : "bottom 65%",
                scrub: true,
              },
            }
          );
        });

        // fade-up reveals
        gsap.utils.toArray<HTMLElement>(".reveal", scope).forEach((element) => {
          gsap.from(element, {
            y: 70,
            opacity: 0,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 88%" },
          });
        });

        // masked headlines
        gsap.utils.toArray<HTMLElement>(".split-heading", scope).forEach((heading) => {
          gsap.from(heading.querySelectorAll(".line-inner"), {
            yPercent: 115,
            rotate: 3,
            transformOrigin: "left bottom",
            duration: 1.25,
            stagger: 0.12,
            ease: "power4.out",
            scrollTrigger: { trigger: heading, start: "top 86%" },
          });
        });

        // project films: angular wipe reveal + inner video parallax
        gsap.utils.toArray<HTMLElement>(".project-card", scope).forEach((card) => {
          const media = card.querySelector(".project-media");
          const info = card.querySelector(".project-information");
          const video = card.querySelector(".project-video");
          if (!media) return;

          gsap
            .timeline({ scrollTrigger: { trigger: card, start: "top 86%" } })
            .fromTo(
              media,
              { clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)" },
              {
                clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                duration: 1.4,
                ease: "power3.inOut",
                clearProps: "clipPath",
              }
            )
            .from(info, { y: 26, opacity: 0, duration: 0.9, ease: "power3.out" }, "-=0.7");

          if (video) {
            gsap.fromTo(
              video,
              { yPercent: -7 },
              {
                yPercent: 7,
                ease: "none",
                scrollTrigger: { trigger: media, start: "top bottom", end: "bottom top", scrub: true },
              }
            );
          }
        });

        // about title cards settle in like film slates
        gsap.from(".about-card", {
          y: 36,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: ".about-copy", start: "top 86%" },
        });

        // about pillars
        gsap.from(".pillar", {
          y: 50,
          opacity: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: ".about-pillars", start: "top 88%" },
        });

        // marquee that speeds up while scrolling
        const marquee = gsap.to(".marquee-track", { xPercent: -50, duration: 32, ease: "none", repeat: -1 });
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const boost = Math.min(Math.abs(self.getVelocity()) / 180, 8);
            gsap.to(marquee, {
              timeScale: 1 + boost,
              duration: 0.3,
              overwrite: true,
              onComplete: () => {
                gsap.to(marquee, { timeScale: 1, duration: 1.4 });
              },
            });
          },
        });
      },
      scope
    );

    // re-measure once fonts and media have settled
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, [scopeRef]);
}