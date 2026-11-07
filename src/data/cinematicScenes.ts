import { HERO_MEDIA } from "./cinematicMedia.ts";

/** Mounted scene registry; independent hero footage is optional. */
export const CINEMATIC_SCENES = [
  { id: "home", number: "01", label: "Opening", mediaId: HERO_MEDIA?.id ?? null },
  { id: "about", number: "02", label: "About", mediaId: null },
  { id: "projects", number: "03", label: "Projects", mediaId: null },
  { id: "skills", number: "04", label: "Skills & AI Tools", mediaId: null },
  { id: "personal", number: "05", label: "Personal", mediaId: null },
  { id: "contact", number: "06", label: "Contact", mediaId: HERO_MEDIA?.id ?? null },
] as const;

export type CinematicSceneId = typeof CINEMATIC_SCENES[number]["id"];

/** Keep the existing AI Tools anchor, without creating a seventh main scene. */
export const CINEMATIC_SCENE_ALIASES = { "ai-tools": "skills" } as const;

/** Hide links to not-yet-built sections. Existing Lenis still handles anchor clicks. */
export function getMountedCinematicScenes(root: ParentNode) {
  return CINEMATIC_SCENES.filter((scene) => root.querySelector(`#${scene.id}`));
}
