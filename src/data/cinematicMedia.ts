export interface CinematicSources { mp4: string; webm?: string }
export interface CinematicMedia {
  id: string;
  title: string;
  status: "temporary-prototype" | "existing-promotional";
  original: string;
  sources: CinematicSources;
  poster: string;
  aspectRatio: string;
  mobile?: { sources: CinematicSources; poster: string; aspectRatio: string };
}

const BASE = "/media/cinematic";

// TODO(V-HERO): TEMPORARY PROTOTYPE ONLY. Replace this entry's sources/posters
// with hero-desktop.{mp4,webm}, hero-mobile.{mp4,webm}, hero-poster.webp and
// hero-mobile-poster.webp after Asma supplies and approves subject-free footage.
// Do not describe asma-walk.mp4 as final or as documentary footage of Asma.
export const HERO_PROTOTYPE: CinematicMedia = {
  id: "hero-prototype",
  title: "Temporary prototype footage — replacement hero film pending",
  status: "temporary-prototype",
  original: "/videos/asma-walk.mp4",
  sources: { mp4: `${BASE}/hero-prototype-desktop.mp4`, webm: `${BASE}/hero-prototype-desktop.webm` },
  poster: `${BASE}/hero-prototype-poster.webp`,
  aspectRatio: "16 / 9",
  mobile: {
    sources: { mp4: `${BASE}/hero-prototype-mobile.mp4`, webm: `${BASE}/hero-prototype-mobile.webm` },
    poster: `${BASE}/hero-prototype-mobile-poster.webp`,
    aspectRatio: "404 / 720",
  },
};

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

// The orb-containing asma-cinematic.mp4 is intentionally absent from new scenes.
export const PENDING_CINEMATIC_ASSETS = {
  heroSource: "public/media/cinematic/incoming/hero-source.mp4",
  portraitCutout: "public/media/cinematic/asma-cutout.png",
} as const;
