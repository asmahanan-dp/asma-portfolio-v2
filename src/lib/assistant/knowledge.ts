import {
  AI_TOOL_GROUPS,
  CONTACT,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  SKILLS,
} from "../../data/portfolioData";
import type { AssistantLink, AssistantReply } from "./types";

export const TOTAL_TOOLS = AI_TOOL_GROUPS.reduce(
  (total, group) => total + group.tools.length,
  0,
);

export const CONTACT_LINKS: AssistantLink[] = [
  {
    label: "Phone",
    value: CONTACT.phone,
    href: CONTACT.phoneHref,
  },
  {
    label: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
  },
  {
    label: "LinkedIn",
    value: CONTACT.linkedinLabel,
    href: CONTACT.linkedin,
    external: true,
    placeholder: CONTACT.linkedinIsPlaceholder,
  },
  {
    label: "GitHub",
    value: CONTACT.githubLabel,
    href: CONTACT.github,
    external: true,
  },
];

const normalise = (value: string) =>
  value
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const levenshtein = (a: string, b: string) => {
  if (a === b) return 0;
  const rows = Array.from({ length: a.length + 1 }, (_, index) => [index]);
  for (let column = 1; column <= b.length; column += 1) {
    const first = rows[0];
    if (first) first[column] = column;
  }
  for (let row = 1; row <= a.length; row += 1) {
    for (let column = 1; column <= b.length; column += 1) {
      const current = rows[row];
      const previous = rows[row - 1];
      if (!current || !previous) continue;
      const cost = a[row - 1] === b[column - 1] ? 0 : 1;
      current[column] = Math.min(
        (current[column - 1] ?? 0) + 1,
        (previous[column] ?? 0) + 1,
        (previous[column - 1] ?? 0) + cost,
      );
    }
  }
  return rows[a.length]?.[b.length] ?? Math.max(a.length, b.length);
};

const words = (value: string) => normalise(value).split(" ").filter(Boolean);

/** Keywords plus one-character typo tolerance for human typing. */
export const hasAny = (query: string, keywords: string[]) => {
  const queryWords = words(query);
  return keywords.some((keyword) => {
    const parts = keyword.split(" ");
    if (parts.length === 1) {
      return queryWords.some(
        (word) => word === keyword || (word.length > 4 && levenshtein(word, keyword) <= 1),
      );
    }
    return normalise(query).includes(keyword);
  });
};

const listNames = (names: string[], limit = 6) => {
  const shown = names.slice(0, limit).join(", ");
  return names.length > limit ? `${shown}…` : shown;
};

export const answers = {
  about: (): AssistantReply => ({
    text: `Asma Hanan is a ${PROFILE.role} based in ${PROFILE.location}. ${PROFILE.about[0]} Her current curiosity is centred on ${PROFILE.exploring
      .slice(0, 3)
      .join(", ")
      .toLowerCase()}.`,
    chips: ["Skills", "Projects", "Contact details"],
    scrollTo: "about",
  }),

  skills: (): AssistantReply => ({
    text: `Asma works across ${SKILL_GROUPS.length} connected areas. Development: ${listNames(
      SKILL_GROUPS[0]?.skills ?? [],
      7,
    )}. AI: ${listNames(
      SKILL_GROUPS[1]?.skills ?? [],
      5,
    )}. Creative technology: ${listNames(
      SKILL_GROUPS[2]?.skills ?? [],
      5,
    )}. The full craft index is on the Skills section.`,
    chips: ["AI tools", "Projects", "Request an appointment"],
    scrollTo: "skills",
  }),

  aiTools: (): AssistantReply => ({
    text: `Asma works with ${TOTAL_TOOLS} AI tools across ${AI_TOOL_GROUPS.length} groups: ${AI_TOOL_GROUPS.map(
      (group) => `${group.title.toLowerCase()} (${group.tools.length})`,
    ).join(", ")}. Examples include ${listNames(
      AI_TOOL_GROUPS.flatMap((group) => group.tools.map((tool) => tool.name)),
      8,
    )}. Letter marks are not official logos.`,
    chips: ["Skills", "Projects", "Contact details"],
    scrollTo: "ai-tools",
  }),

  projects: (): AssistantReply => ({
    text: `There are ${PROJECTS.length} selected films: ${PROJECTS.map(
      (project) => `${project.title} (${project.category})`,
    ).join("; ")}. The gallery lets you bring any frame onto the stage.`,
    chips: ["AI tools", "About Asma", "Request an appointment"],
    scrollTo: "projects",
  }),

  contact: (): AssistantReply => ({
    text: "Here are Asma's contact details. Phone, email and GitHub are real; the LinkedIn URL is still an editable placeholder. They open directly — no form in between.",
    links: CONTACT_LINKS,
    chips: ["Request an appointment", "Projects", "About Asma"],
    scrollTo: "contact",
  }),

  greeting: (): AssistantReply => ({
    text: "Hello. I'm ASMA AI. I can help you explore Asma's work, skills, AI tools and contact details — or prepare an appointment request.",
    chips: ["About Asma", "Projects", "Contact details"],
  }),

  thanks: (): AssistantReply => ({
    text: "You're welcome. I'm here if you want to explore another part of the portfolio.",
    chips: ["Projects", "Contact details", "Request an appointment"],
  }),

  help: (): AssistantReply => ({
    text: "I can answer questions about Asma's background, skills, AI tools and projects, show her real contact details, navigate the portfolio, or prepare an appointment request for her to review.",
    chips: ["About Asma", "Skills", "Contact details", "Request an appointment"],
  }),

  appointment: (): AssistantReply => ({
    text: "I can prepare an appointment request for Asma. You choose a purpose, leave your name, email, preferred date and time, then review everything before it is sent. Nothing is booked automatically.",
    action: "appointment",
    chips: ["Request an appointment", "Contact details", "Projects"],
  }),

  unknown: (): AssistantReply => ({
    text: "I don't have that information — Asma can answer directly. My answers come only from this portfolio, so I won't guess about experience, rates, availability or personal facts.",
    links: CONTACT_LINKS.slice(0, 2),
    chips: ["Contact details", "Request an appointment"],
    scrollTo: "contact",
  }),

  offTopic: (): AssistantReply => ({
    text: "That sits outside this portfolio, so I can't help with it. I can talk about Asma's work, skills, AI tools, projects and contact details, or help you request an appointment.",
    chips: ["About Asma", "Skills", "Contact details", "Request an appointment"],
  }),

  navigate: (topic: string, section: string): AssistantReply => ({
    text: `Taking you to ${topic}.`,
    scrollTo: section,
    chips: ["Projects", "Contact details", "Request an appointment"],
  }),
};

export const NAV_TARGETS: Array<{ keywords: string[]; section: string; topic: string }> = [
  { keywords: ["home", "top", "beginning", "hero"], section: "home", topic: "the opening" },
  { keywords: ["about", "mind", "bio"], section: "about", topic: "About" },
  { keywords: ["skill", "skills", "craft"], section: "skills", topic: "Skills" },
  { keywords: ["ai tool", "ai tools", "lab", "tools"], section: "ai-tools", topic: "AI Tools" },
  { keywords: ["project", "projects", "gallery", "work"], section: "projects", topic: "Projects" },
  { keywords: ["contact", "finale"], section: "contact", topic: "Contact" },
];

export const SKILL_COUNT = SKILLS.length;
