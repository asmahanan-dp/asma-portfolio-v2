import { PROFILE, CONTACT, SKILL_GROUPS, AI_TOOL_GROUPS } from "./portfolioData.ts";
import { INTRO, EXPLORING, PHILOSOPHY, PROJECTS, TAGLINE } from "./realmContent.ts";

/** Only existing published content. Do not treat missing details as creative blanks. */
export const ASSISTANT_KNOWLEDGE = {
  profile: { name: PROFILE.name, role: PROFILE.role, location: PROFILE.location, education: "Computer Science undergraduate", tagline: TAGLINE },
  biography: INTRO,
  interests: EXPLORING,
  philosophy: PHILOSOPHY,
  skills: SKILL_GROUPS,
  tools: AI_TOOL_GROUPS,
  projects: PROJECTS,
  contact: CONTACT,
  siteStack: ["Astro", "React", "TypeScript", "GSAP", "Lenis", "CSS", "HTML video"],
  // TODO(owner): provide these only if you want to publish them. Never infer them.
  missingFacts: ["institution", "graduation date", "employment history", "achievements", "project-specific live links", "project repositories", "project roles and technology lists", "resume", "pricing", "additional personal hobbies"],
} as const;

export const ASSISTANT_SECTIONS = ["home", "about", "projects", "skills", "ai-tools", "personal", "contact"] as const;
export type AssistantSection = typeof ASSISTANT_SECTIONS[number];
export function isAssistantSection(value: unknown): value is AssistantSection {
  return typeof value === "string" && ASSISTANT_SECTIONS.some(section => section === value);
}
