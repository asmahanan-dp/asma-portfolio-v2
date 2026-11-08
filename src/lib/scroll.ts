import type Lenis from "lenis";

let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function scrollToSection(id: string) {
  const section = document.getElementById(id.replace(/^#/, ""));
  if (!section) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (instance) {
    instance.scrollTo(section, { offset: -72, duration: 1.35 });
  } else {
    section.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
}

export function scrollToTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (instance) {
    instance.scrollTo(0, { duration: 1.5 });
  } else {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }
}

export function currentLenis() {
  return instance;
}
