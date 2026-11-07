export interface CinematicSources { mp4: string; webm?: string }
export interface CinematicMedia {
  id: string;
  title: string;
  status: "existing-promotional" | "final-environment";
  original: string;
  sources: CinematicSources;
  poster: string;
  aspectRatio: string;
  mobile?: { sources: CinematicSources; poster: string; aspectRatio: string };
}

const BASE = "/media/cinematic";

// Intro media and its derivatives are never portfolio fallbacks.
export const PROJECT_FILMS: readonly CinematicMedia[] = [
  { id: "redeyes", title: "Redeyes Menspot", original: "/videos/redeyes-menspot.mp4" },
  { id: "aether", title: "Aether", original: "/videos/aether.mp4" },
  { id: "domainhostly", title: "Domainhostly", original: "/videos/domainhostly.mp4" },
  { id: "sentriva", title: "Sentriva Fieldguard", original: "/videos/sentriva-fieldguard.mp4" },
].map((film) => ({
  ...film,
  status: "existing-promotional",
  sources: { mp4: `${BASE}/projects/${film.id}.mp4`, webm: `${BASE}/projects/${film.id}.webm` },
  poster: `${BASE}/projects/${film.id}-poster.webp`,
  aspectRatio: "16 / 9",
}));

export const PENDING_CINEMATIC_ASSETS = {
  heroSource: "public/media/cinematic/incoming/hero-source.mp4",
  portraitCutout: "public/media/cinematic/asma-cutout.png",
} as const;

export const FINAL_HERO: CinematicMedia = {
  id: "hero-final", title: "Cinematic environment", status: "final-environment",
  original: "/media/cinematic/incoming/hero-source.mp4",
  sources: { mp4: BASE + "/hero-desktop.mp4", webm: BASE + "/hero-desktop.webm" },
  poster: BASE + "/hero-poster.webp", aspectRatio: "16 / 9",
  mobile: { sources: { mp4: BASE + "/hero-mobile.mp4", webm: BASE + "/hero-mobile.webm" }, poster: BASE + "/hero-mobile-poster.webp", aspectRatio: "404 / 720" },
};

// One-line asset swaps. The adoption script changes these only when files exist.
// One-line swap after encoding the owner-supplied independent source: use FINAL_HERO.
export const HERO_MEDIA: CinematicMedia | null = null;
export const ORIGINAL_PORTRAIT = { src: "/images/asma-portrait.png", cutout: false };
export const CUTOUT_PORTRAIT = { src: BASE + "/asma-cutout.png", cutout: true };
export const PORTRAIT_MEDIA = ORIGINAL_PORTRAIT;
