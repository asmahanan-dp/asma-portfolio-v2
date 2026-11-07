/**
 * The realm score.
 *
 * Every section is a chapter of the same film. There are no stock clips here:
 * the atmosphere is rendered live with Three.js and re-graded per chapter, so
 * the palace and the universe always feel like one continuous world.
 */
export type RealmTheme = "palace" | "universe";
export type RealmTransition = "slit" | "diagonal" | "streak" | "burn";

export interface RealmPalette {
  /** Deep background colour behind the three-dimensional field. */
  sky: string;
  /** Primary light: gold dust, palace arches, active UI accents. */
  glow: string;
  /** Counter light: cold cyan/silver for the universe chapters. */
  accent: string;
  /** Fog / distance colour. */
  haze: string;
}

export interface RealmScene {
  id: string;
  trigger: string;
  theme: RealmTheme;
  /** Human-readable chapter shown in the realm HUD. */
  label: string;
  palette: RealmPalette;
  /** 0–1.2 — how loud the light is in this chapter. */
  intensity: number;
  transition: RealmTransition;
}

export const REALM_SCENES: RealmScene[] = [
  {
    id: "hero",
    trigger: "home",
    theme: "palace",
    label: "THE THRONE HALL",
    palette: {
      sky: "#05050a",
      glow: "#e4c689",
      accent: "#8fd4e8",
      haze: "#241a16",
    },
    intensity: 1,
    transition: "slit",
  },
  {
    id: "about",
    trigger: "about",
    theme: "palace",
    label: "THE CHAMBER OF ORIGINS",
    palette: {
      sky: "#07060c",
      glow: "#d8ab5f",
      accent: "#b98a6a",
      haze: "#2a1c16",
    },
    intensity: 0.86,
    transition: "diagonal",
  },
  {
    id: "warp",
    trigger: "warp",
    theme: "universe",
    label: "THE WARP",
    palette: {
      sky: "#02030a",
      glow: "#7e93ff",
      accent: "#8fd4e8",
      haze: "#0b1230",
    },
    intensity: 1.12,
    transition: "streak",
  },
  {
    id: "skills",
    trigger: "skills",
    theme: "universe",
    label: "THE CONSTELLATION",
    palette: {
      sky: "#03040c",
      glow: "#8fd4e8",
      accent: "#dcd7ea",
      haze: "#0a1430",
    },
    intensity: 0.98,
    transition: "burn",
  },
  {
    id: "ai-tools",
    trigger: "ai-tools",
    theme: "universe",
    label: "THE TOOL FORGE",
    palette: {
      sky: "#04030c",
      glow: "#9b8bf5",
      accent: "#8fd4e8",
      haze: "#141033",
    },
    intensity: 1.04,
    transition: "diagonal",
  },
  {
    id: "projects",
    trigger: "projects",
    theme: "palace",
    label: "THE SCREENING ROOM",
    palette: {
      sky: "#060509",
      glow: "#e4c689",
      accent: "#ffb86b",
      haze: "#2a1d12",
    },
    intensity: 1.06,
    transition: "slit",
  },
  {
    id: "contact",
    trigger: "contact",
    theme: "palace",
    label: "THE GATE OF HELLO",
    palette: {
      sky: "#05040a",
      glow: "#f0d79c",
      accent: "#8fd4e8",
      haze: "#251a18",
    },
    intensity: 1,
    transition: "burn",
  },
];
