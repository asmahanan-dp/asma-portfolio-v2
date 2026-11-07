import {
  AI_TOOL_GROUPS,
  CONTACT,
  PROFILE,
  SKILL_GROUPS,
  type AITool,
  type AIToolGroup,
  type SkillGroup,
} from "../data/portfolioData";
import {
  CONTACT_COPY,
  EXPLORING,
  INTRO,
  LOCATION,
  PHILOSOPHY,
  PILLARS,
  PROJECTS,
  ROLE,
  STATEMENT,
  TAGLINE,
} from "../data/realmContent";

export const GUIDE_PROMPTS = [
  "What does Asma build?",
  "List all 49 skills",
  "Which 35 AI tools?",
  "Tell me about AETHER",
  "How do I contact Asma?",
  "How was this site built?",
];

export const GUIDE_GREETING =
  "The realm is open. I am the Realm Guide — a local assistant built only from this portfolio's own content. I can walk you through Asma's background, all 49 skills, all 35 AI tools, each of the four projects, the philosophy behind the work, this site's build, and every published contact channel. No network request, no account, no invented facts.";

const TOTAL_SKILLS = SKILL_GROUPS.reduce(
  (count, group) => count + group.skills.length,
  0
);
const TOTAL_TOOLS = AI_TOOL_GROUPS.reduce(
  (count, group) => count + group.tools.length,
  0
);

type SkillEntry = { name: string; group: SkillGroup };
type ToolEntry = { tool: AITool; group: AIToolGroup };
type Project = (typeof PROJECTS)[number];

const ALL_SKILLS: SkillEntry[] = SKILL_GROUPS.flatMap((group) =>
  group.skills.map((name) => ({ name, group }))
);
const ALL_TOOLS: ToolEntry[] = AI_TOOL_GROUPS.flatMap((group) =>
  group.tools.map((tool) => ({ tool, group }))
);

const joinList = (items: readonly string[]) => {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
};

const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9+#.]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Whole-word match on the normalized query, so "hi" never matches "this". */
const queryHas = (query: string, phrase: string) => {
  const needle = normalize(phrase);
  if (!needle) return false;
  return new RegExp(`(^| )${escapeRegExp(needle)}( |$)`).test(query);
};

const hasAny = (query: string, phrases: readonly string[]) =>
  phrases.some((phrase) => queryHas(query, phrase));

/** Exact phrase scores highest, multi-word phrases beat single words. */
const keywordScore = (query: string, keyword: string) => {
  const needle = normalize(keyword);
  if (!needle) return 0;
  if (queryHas(query, needle)) return needle.includes(" ") ? 4 : 3;
  if (needle.length >= 4 && query.includes(needle)) return 1.25;
  return 0;
};

/* -------------------------------------------------------------------------- */
/* Specific lookups                                                            */
/* -------------------------------------------------------------------------- */

const SITE_PHRASES = [
  "this site",
  "this website",
  "this portfolio site",
  "how was this built",
  "how is this built",
  "how was this made",
  "how is this made",
  "how did you build this",
  "how did you build the site",
  "tech stack",
  "technology stack",
  "built with",
  "built in",
  "source code",
  "what powers this",
  "site built",
  "built this site",
  "made this site",
  "astro",
  "gsap",
  "scrolltrigger",
  "lenis",
  "three.js",
  "threejs",
];

const PROJECT_ALIASES: Record<string, string[]> = {
  "REDEYES MENSPOT": ["redeyes", "red eyes", "menspot", "men spot"],
  AETHER: ["aether"],
  DOMAINHOSTLY: ["domainhostly", "domain hostly"],
  "SENTRIVA FIELDGUARD": ["sentriva", "fieldguard", "field guard"],
};

const TOOL_ALIASES: Record<string, string[]> = {
  chatgpt: ["chat gpt", "openai"],
  claude: ["anthropic"],
  "google gemini": ["gemini"],
  "github copilot": ["copilot"],
  cursor: ["cursor editor"],
  opencode: ["open code"],
  "bolt.new": ["bolt"],
  "hugging face": ["huggingface", "hugging"],
  "google colab": ["colab"],
  "lm studio": ["lmstudio"],
  llamaindex: ["llama index"],
  "figma ai": ["figma"],
  openart: ["open art"],
  "adobe firefly": ["firefly"],
  "notebooklm": ["notebook lm"],
  elevenlabs: ["eleven labs"],
  "make": ["make.com"],
  "v0": ["v0.dev"],
};

const AMBIGUOUS_TOOLS = new Set(["make", "continue"]);

const SKILL_ALIASES: Array<[string, string]> = [
  ["rag", "Retrieval-Augmented Generation (RAG)"],
  ["mcp", "Model Context Protocol (MCP)"],
  ["llm", "Large Language Models"],
  ["llms", "Large Language Models"],
  ["large language model", "Large Language Models"],
  ["ml", "Machine Learning"],
  ["machine learning", "Machine Learning"],
  ["deep learning", "Deep Learning"],
  ["generative ai", "Generative AI"],
  ["gen ai", "Generative AI"],
  ["prompting", "Prompt Engineering"],
  ["prompt engineering", "Prompt Engineering"],
  ["ai agents", "AI Agents"],
  ["agents", "AI Agents"],
  ["agentic", "AI Agents"],
  ["vector db", "Vector Databases"],
  ["vector database", "Vector Databases"],
  ["vector databases", "Vector Databases"],
  ["embeddings", "Embeddings"],
  ["fine tuning", "Fine-tuning"],
  ["context engineering", "Context Engineering"],
  ["ui ux", "UI/UX Design"],
  ["ui ux design", "UI/UX Design"],
  ["ui design", "UI/UX Design"],
  ["ux design", "UI/UX Design"],
  ["html", "HTML5"],
  ["css", "CSS3"],
  ["js", "JavaScript"],
  ["ts", "TypeScript"],
  ["node", "Node.js"],
  ["nodejs", "Node.js"],
  ["rest api", "REST APIs"],
  ["restful", "REST APIs"],
  ["threejs", "Three.js Fundamentals"],
  ["three js", "Three.js Fundamentals"],
  ["three.js", "Three.js Fundamentals"],
  ["cinematic web", "Cinematic Web Design"],
  ["cinematic web design", "Cinematic Web Design"],
  ["interactive", "Interactive Experiences"],
  ["interactive experiences", "Interactive Experiences"],
  ["responsive", "Responsive Design"],
  ["motion design", "Motion Design"],
];

const findProject = (query: string): Project | undefined =>
  PROJECTS.find((project) => {
    if (queryHas(query, project.title)) return true;
    const aliases = PROJECT_ALIASES[project.title] ?? [];
    return aliases.some(
      (alias) =>
        queryHas(query, alias) ||
        (alias.length >= 6 && query.includes(normalize(alias)))
    );
  });

const findTool = (query: string): ToolEntry | undefined =>
  ALL_TOOLS.find(({ tool }) => {
    const name = normalize(tool.name);
    const aliases = TOOL_ALIASES[name] ?? [];
    const matched = queryHas(query, name) || aliases.some((alias) => queryHas(query, alias));
    if (!matched) return false;
    if (!AMBIGUOUS_TOOLS.has(name)) return true;
    // "make" and "continue" are ordinary verbs too, so require tool context.
    return (
      /tool|platform|automation|what is|tell me about|use|make\.com|continue\.dev/.test(
        query
      ) === true
    );
  });

const findSkill = (query: string): SkillEntry | undefined => {
  const exact = ALL_SKILLS.find(({ name }) => {
    const normalized = normalize(name);
    if (normalized.length <= 1) return queryHas(query, normalized);
    return queryHas(query, normalized) || (normalized.length >= 5 && query.includes(normalized));
  });
  if (exact) return exact;

  for (const [alias, name] of SKILL_ALIASES) {
    if (!queryHas(query, alias)) continue;
    const found = ALL_SKILLS.find((entry) => entry.name === name);
    if (found) return found;
  }
  return undefined;
};

const SKILL_GROUP_PATTERNS: Array<{ keywords: string[]; index: number }> = [
  {
    index: 0,
    keywords: [
      "development",
      "programming",
      "software engineering",
      "frontend",
      "front end",
      "backend",
      "back end",
      "web development",
      "coding",
      "code",
      "language",
      "languages",
    ],
  },
  {
    index: 1,
    keywords: [
      "ai skills",
      "machine learning",
      "deep learning",
      "artificial intelligence",
      "generative ai",
      "llm",
      "llms",
      "ai engineering",
      "data science",
    ],
  },
  {
    index: 2,
    keywords: [
      "creative development",
      "creative coding",
      "design",
      "design skills",
      "creative skills",
      "motion design",
      "ui ux",
      "three.js",
      "gsap",
      "lenis",
    ],
  },
  {
    index: 3,
    keywords: [
      "tools and workflow",
      "workflow",
      "developer tools",
      "editors",
      "debugging",
      "testing",
      "database",
      "databases",
      "mysql",
      "vs code",
      "opencode",
      "cursor",
      "terminal",
    ],
  },
];

const TOOL_GROUP_PATTERNS: Array<{ keywords: string[]; index: number }> = [
  {
    index: 0,
    keywords: [
      "ai assistants",
      "assistants",
      "chat assistants",
      "chatbots",
      "assistant tools",
    ],
  },
  {
    index: 1,
    keywords: [
      "ai coding",
      "coding tools",
      "development tools",
      "code tools",
      "coding assistants",
      "coding assistant",
      "ai ide",
      "ide tools",
    ],
  },
  {
    index: 2,
    keywords: [
      "ml tools",
      "machine learning tools",
      "ai ml tools",
      "model tools",
      "data science tools",
      "local models",
    ],
  },
  {
    index: 3,
    keywords: [
      "design tools",
      "creative tools",
      "research tools",
      "image tools",
      "video tools",
      "voice tools",
      "automation tools",
      "productivity tools",
    ],
  },
];

const findSkillGroup = (query: string): SkillGroup | undefined => {
  const match = SKILL_GROUP_PATTERNS.find(({ keywords }) =>
    keywords.some((keyword) => queryHas(query, keyword))
  );
  return match ? SKILL_GROUPS[match.index] : undefined;
};

const findToolGroup = (query: string): AIToolGroup | undefined => {
  const match = TOOL_GROUP_PATTERNS.find(({ keywords }) =>
    keywords.some((keyword) => queryHas(query, keyword))
  );
  return match ? AI_TOOL_GROUPS[match.index] : undefined;
};

/* -------------------------------------------------------------------------- */
/* Answers                                                                     */
/* -------------------------------------------------------------------------- */

const aboutAnswer = () =>
  `${PROFILE.name} is a ${ROLE.toLowerCase()}, based in ${LOCATION}.\n\n${INTRO.join(
    " "
  )}\n\nTagline: ${TAGLINE}`;

const projectsAnswer = () =>
  `Four projects are screening in the realm:\n\n${PROJECTS.map(
    (project) =>
      `${project.number}. ${project.title} — ${project.category}\n${project.description}`
  ).join("\n\n")}\n\nEach one has its own short film in the Projects screening room.`;

const skillsAnswer = () =>
  `The skill field holds ${TOTAL_SKILLS} plates across four clusters: ${joinList(
    SKILL_GROUPS.map((group) => `${group.title.toLowerCase()} (${group.skills.length})`)
  )}.\n\nThere are no percentages or rankings on this site — just the technologies and disciplines Asma is exploring and working with. Ask “list all 49 skills” for the complete roster, or name a skill such as React, Python, RAG or Three.js.`;

const toolsAnswer = () =>
  `The AI Tools section lists ${TOTAL_TOOLS} tools across four strips: ${joinList(
    AI_TOOL_GROUPS.map((group) => `${group.title.toLowerCase()} (${group.tools.length})`)
  )}.\n\nEvery tool card links to its official site. Ask “list all 35 tools” for the complete roster, or name one such as ChatGPT, Claude, Midjourney, Runway or Ollama.`;

const contactAnswer = () =>
  `${CONTACT_COPY[0]} ${CONTACT_COPY[2]}\n\nEmail: ${CONTACT.email}\nGitHub: ${CONTACT.githubLabel}\nPhone: ${CONTACT.phone}\nLocation: ${LOCATION}\n\nThe contact section has a copy button for each channel.`;

const locationAnswer = () => `The portfolio lists the location as ${LOCATION}.`;

const educationAnswer = () =>
  `Asma is a Computer Science undergraduate. The site describes her study focus as the intersection of technology, creativity and intelligent systems, with interests spanning artificial intelligence, creative development, cinematic web experiences and intelligent automation.`;

const experienceAnswer = () =>
  `This portfolio does not publish an employment history, internships, employers or a downloadable CV, and I will not invent them.\n\nWhat it does show: the Computer Science study background, ${TOTAL_SKILLS} skills, ${TOTAL_TOOLS} AI tools and four project films. For anything beyond that, email ${CONTACT.email}.`;

const availabilityAnswer = () =>
  `The site does not state availability, rates or booking status, so I cannot confirm either way. The honest route is to ask Asma directly: ${CONTACT.email} or ${CONTACT.phone}.`;

const philosophyAnswer = () =>
  `${PHILOSOPHY[0]} ${PHILOSOPHY[1]}\n\nThe three pillars:\n${PILLARS.map(
    (pillar) => `${pillar.number} ${pillar.title} — ${pillar.text}`
  ).join("\n")}\n\nTagline: ${TAGLINE}\nStatement: ${STATEMENT}`;

const exploringAnswer = () =>
  `Currently exploring: ${joinList(EXPLORING)}.\n\nThe through-line is the intersection of technology, creativity and intelligent systems.`;

const aiAnswer = () =>
  `The AI side of the realm has two halves.\n\nSkills: ${joinList(
    SKILL_GROUPS[1].skills
  )}.\n\nTools: ${joinList(AI_TOOL_GROUPS[1].tools.map((tool) => tool.name))} and ${joinList(
    AI_TOOL_GROUPS[2].tools.map((tool) => tool.name)
  )}, plus the assistants and creative platforms in the other strips. Ask about any tool by name for its purpose and official link.`;

const siteAnswer = () =>
  `The realm is a React + Astro site written in TypeScript. GSAP and ScrollTrigger handle the scroll choreography, Lenis provides smooth scrolling, and Three.js draws the palace / universe depth field over the video stage. It uses hand-written CSS, a single Lenis instance, and a background stage that plays at most two clips at a time.`;

const accessibilityAnswer = () =>
  `Reduced-motion visitors skip the opening automatically. The Three.js depth field and background videos are hidden for reduced motion, and the stage falls back to CSS gradients. The main controls expose keyboard focus, the guide is a labelled live region, and ESC closes it.`;

const performanceAnswer = () =>
  `The stage keeps only the active scene plus the next one loaded, plays at most two clips, and pauses and unloads clips that leave the viewport. Reduced motion, narrow screens, Save-Data and low-memory devices get the CSS world instead of video. The Three.js field is desktop-only and pauses when the tab is hidden or calm mode is on.`;

const privacyAnswer = () =>
  `Everything here runs in your browser. The guide matches your question against portfolio data bundled with the site, so there is no chat API, no account, no network request, and no message storage beyond this tab.`;

const navigationAnswer = () =>
  `Six sections: Realm (hero), About, Skills, AI Tools, Projects and Contact. The bottom dock jumps between them, the top bar links to contact, and the Realm Guide sits at the bottom right. The calm switch pauses background effects.`;

const introAnswer = () =>
  `The opening is the frozen CinematicIntro film, asma-cinematic.mp4, scored by /audio/eternal-realm.mp3. The entry layer adds a gold palace grade. Reduced-motion visitors go straight to the portfolio. The palace gates then open into the realm.`;

const socialsAnswer = () =>
  `The site publishes email, GitHub and phone only: ${CONTACT.email}, ${CONTACT.githubLabel}, ${CONTACT.phone}. No LinkedIn, Instagram, X or Facebook profile is listed here, so I will not invent one.`;

const personalAnswer = () =>
  `Age, birthday and other personal details are not published in this portfolio, and I will not guess. The published profile covers study, interests, skills, tools, projects and contact.`;

const pricingAnswer = () =>
  `No rates, salary or pricing are published here. For a real conversation about work, email ${CONTACT.email} or call ${CONTACT.phone}.`;

const guideAnswer = () =>
  `I am a small local guide. I match your question against this portfolio's own copy — About, Skills, AI Tools, Projects and Contact — and answer without a network request. Try one of the suggested prompts below, or ask about a specific skill, tool or project.`;

const greetingAnswer = () =>
  `Hello. I am the Realm Guide for ${PROFILE.name}. Ask me about the background, all ${TOTAL_SKILLS} skills, all ${TOTAL_TOOLS} AI tools, the four projects, the philosophy, this site's build, or contact details.`;

const thanksAnswer = () =>
  `Glad to help. If the next step is a real conversation, ${CONTACT.email} is the door.`;

const farewellAnswer = () => `Until next time. The realm stays open.`;

const fullSkillsAnswer = () =>
  `${TOTAL_SKILLS} skills in four clusters:\n\n${SKILL_GROUPS.map(
    (group) => `${group.title} (${group.skills.length})\n${group.skills.join(" · ")}`
  ).join("\n\n")}`;

const fullToolsAnswer = () =>
  `${TOTAL_TOOLS} AI tools in four strips:\n\n${AI_TOOL_GROUPS.map(
    (group) => `${group.title} (${group.tools.length})\n${group.tools
      .map((tool) => `${tool.n}. ${tool.name}`)
      .join(" · ")}`
  ).join("\n\n")}\n\nEvery card links to its official site. Ask about any tool by name for its purpose and link.`;

const statsAnswer = () =>
  `The realm carries ${TOTAL_SKILLS} skills, ${TOTAL_TOOLS} AI tools and 4 projects, plus one local guide (me). There are no invented statistics, rankings or percentages.`;

const projectAnswer = (project: Project) =>
  `${project.number}. ${project.title} — ${project.category}\n\n${project.description}\n\nIts short film is ${project.video.split("/").pop()} and plays in the Projects screening room.`;

const toolAnswer = ({ tool, group }: ToolEntry) =>
  `${tool.name} is #${tool.n} of ${TOTAL_TOOLS}, filed under ${group.title}.\n\n${tool.purpose}\n\nOfficial site: ${tool.url}`;

const skillAnswer = ({ name, group }: SkillEntry) => {
  const others = group.skills.filter((skill) => skill !== name);
  return `${name} is one of the ${TOTAL_SKILLS} skills, filed under ${group.title}.\n\nThat cluster also lists: ${joinList(
    others
  )}.`;
};

const toolGroupAnswer = (group: AIToolGroup) =>
  `${group.title} — ${group.tools.length} of ${TOTAL_TOOLS} tools.\n\n${group.tools
    .map((tool) => `${tool.n}. ${tool.name} — ${tool.purpose} ${tool.url}`)
    .join("\n\n")}`;

const skillGroupAnswer = (group: SkillGroup) =>
  `${group.title} — ${group.skills.length} skills.\n\n${group.skills.join(
    " · "
  )}\n\nNo percentages or rankings are attached to any of them.`;

const everythingAnswer = () =>
  `${PROFILE.name} — ${ROLE}, based in ${LOCATION}. Tagline: ${TAGLINE}.\n\nWork: ${PROJECTS.map(
    (project) => `${project.title} (${project.category})`
  ).join(", ")}.\n\nSkills: ${TOTAL_SKILLS} across development, AI/ML, creative development, and tools/workflow.\n\nAI tools: ${TOTAL_TOOLS} across assistants, coding, machine learning, and design/research.\n\nContact: ${CONTACT.email} · ${CONTACT.githubLabel} · ${CONTACT.phone}.\n\nThe site is built with React, Astro, TypeScript, GSAP, Lenis and Three.js, and this guide answers from bundled data with no network request.`;

/* -------------------------------------------------------------------------- */
/* Topic routing                                                               */
/* -------------------------------------------------------------------------- */

type Topic = {
  id: string;
  keywords: string[];
  answer: () => string;
};

const TOPICS: Topic[] = [
  {
    id: "projects",
    keywords: [
      "project",
      "projects",
      "portfolio",
      "work",
      "works",
      "case study",
      "case studies",
      "film",
      "films",
      "screening",
      "showreel",
      "showcase",
      "built",
      "build",
      "made",
      "make",
    ],
    answer: projectsAnswer,
  },
  {
    id: "about",
    keywords: [
      "about",
      "bio",
      "biography",
      "background",
      "story",
      "introduce",
      "introduction",
      "profile",
      "who is",
      "who s",
      "yourself",
      "what do you do",
      "what is this",
      "creative technologist",
    ],
    answer: aboutAnswer,
  },
  {
    id: "skills",
    keywords: [
      "skill",
      "skills",
      "stack",
      "technology",
      "technologies",
      "technical",
      "framework",
      "frameworks",
      "toolkit",
      "capabilities",
      "good at",
      "strengths",
      "know how",
    ],
    answer: skillsAnswer,
  },
  {
    id: "tools",
    keywords: [
      "ai",
      "ai tool",
      "ai tools",
      "tool",
      "tools",
      "chatgpt",
      "claude",
      "gemini",
      "copilot",
      "midjourney",
      "runway",
      "hugging",
      "automation",
    ],
    answer: toolsAnswer,
  },
  {
    id: "contact",
    keywords: [
      "contact",
      "email",
      "mail",
      "reach",
      "connect",
      "get in touch",
      "message",
      "phone",
      "github",
      "linkedin",
      "social",
      "contact details",
    ],
    answer: contactAnswer,
  },
  {
    id: "location",
    keywords: [
      "where is",
      "where does",
      "where are you",
      "based",
      "location",
      "which country",
      "which city",
      "live",
      "from india",
    ],
    answer: locationAnswer,
  },
  {
    id: "education",
    keywords: [
      "education",
      "study",
      "studying",
      "student",
      "undergraduate",
      "university",
      "college",
      "degree",
      "computer science",
      "course",
      "major",
    ],
    answer: educationAnswer,
  },
  {
    id: "experience",
    keywords: [
      "experience",
      "job",
      "jobs",
      "employment",
      "internship",
      "company",
      "companies",
      "resume",
      "cv",
      "work history",
      "work experience",
      "worked at",
      "career",
    ],
    answer: experienceAnswer,
  },
  {
    id: "availability",
    keywords: [
      "available",
      "availability",
      "hire",
      "hiring",
      "freelance",
      "booking",
      "book",
      "collaborate",
      "collaboration",
      "opportunity",
      "opportunities",
      "commission",
      "open to work",
      "work with you",
    ],
    answer: availabilityAnswer,
  },
  {
    id: "philosophy",
    keywords: [
      "philosophy",
      "believe",
      "belief",
      "values",
      "approach",
      "mindset",
      "vision",
      "why do you",
      "what drives",
      "tagline",
      "dream develop design",
      "pillars",
      "statement",
      "quote",
    ],
    answer: philosophyAnswer,
  },
  {
    id: "exploring",
    keywords: [
      "exploring",
      "explore",
      "interested",
      "interests",
      "curious",
      "learning",
      "focus",
      "passion",
      "currently",
    ],
    answer: exploringAnswer,
  },
  {
    id: "ai",
    keywords: ["ai work", "ai skills", "ai projects", "intelligent systems", "ai development"],
    answer: aiAnswer,
  },
  {
    id: "accessibility",
    keywords: [
      "accessibility",
      "reduced motion",
      "keyboard",
      "screen reader",
      "a11y",
      "skip opening",
      "motion sensitivity",
    ],
    answer: accessibilityAnswer,
  },
  {
    id: "performance",
    keywords: [
      "performance",
      "fast",
      "speed",
      "load",
      "loading",
      "lag",
      "optimized",
      "optimization",
      "battery",
      "video budget",
    ],
    answer: performanceAnswer,
  },
  {
    id: "privacy",
    keywords: [
      "privacy",
      "data",
      "cookies",
      "tracking",
      "offline",
      "network",
      "local",
      "store my",
      "chat api",
    ],
    answer: privacyAnswer,
  },
  {
    id: "navigation",
    keywords: [
      "navigate",
      "navigation",
      "sections",
      "site map",
      "menu",
      "dock",
      "how to use",
      "what can i do here",
      "what sections",
      "find the",
    ],
    answer: navigationAnswer,
  },
  {
    id: "intro",
    keywords: [
      "intro",
      "opening",
      "cinematic",
      "skip",
      "intro video",
      "sound",
      "audio",
      "theme song",
    ],
    answer: introAnswer,
  },
  {
    id: "socials",
    keywords: ["socials", "social media", "linkedin", "instagram", "twitter", "facebook", "x profile"],
    answer: socialsAnswer,
  },
  {
    id: "personal",
    keywords: ["age", "birthday", "born", "personal", "relationship", "family"],
    answer: personalAnswer,
  },
  {
    id: "pricing",
    keywords: ["rate", "rates", "salary", "pricing", "price", "cost", "budget", "charge"],
    answer: pricingAnswer,
  },
  {
    id: "guide",
    keywords: ["realm guide", "guide", "help", "chatbot", "assistant"],
    answer: guideAnswer,
  },
  {
    id: "thanks",
    keywords: ["thank", "thanks", "cheers", "appreciate"],
    answer: thanksAnswer,
  },
  {
    id: "farewell",
    keywords: ["bye", "goodbye", "see you", "later", "good night"],
    answer: farewellAnswer,
  },
];

const FULL_SKILL_PHRASES = [
  "list all skills",
  "list every skill",
  "list all 49 skills",
  "all 49 skills",
  "all skills",
  "every skill",
  "full skill list",
  "complete skill list",
  "skill list",
];

const FULL_TOOL_PHRASES = [
  "list all tools",
  "list every tool",
  "list all 35 tools",
  "all 35 tools",
  "all tools",
  "every tool",
  "full tool list",
  "complete tool list",
  "tool list",
];

const STATS_PHRASES = [
  "how many skills",
  "how many tools",
  "how many projects",
  "number of skills",
  "number of tools",
  "number of projects",
  "skill count",
  "tool count",
  "project count",
  "49 skills",
  "35 tools",
];

const FALLBACK = `I only know what this realm contains, so I do not have a confident answer for that. Try asking about Asma's background, skills, the ${TOTAL_TOOLS} AI tools, the four projects, the philosophy, this site, or contact details. For anything else, email ${CONTACT.email}.`;

/** Deterministic, local answer. No network, no generated facts. */
export function answerRealmGuide(input: string): string {
  const query = normalize(input);
  if (!query) return FALLBACK;

  // 1. Identity and site questions are answered before generic keyword routing.
  const isShortIdentity =
    query === "who are you" ||
    query === "what are you" ||
    query === "are you ai" ||
    query === "are you an ai" ||
    query === "are you a bot" ||
    query === "are you an assistant" ||
    query === "are you real" ||
    query === "are you human" ||
    query.startsWith("what can you do") ||
    query.startsWith("how do you work") ||
    query === "your name";
  if (
    isShortIdentity ||
    hasAny(query, [
      "what is realm guide",
      "what is the realm guide",
      "who is realm guide",
      "who is the realm guide",
    ])
  ) {
    return guideAnswer();
  }

  if (hasAny(query, SITE_PHRASES)) return siteAnswer();

  // 2. Named projects, contact channels, tools and skills.
  const project = findProject(query);
  if (project) return projectAnswer(project);

  const wantsSkillContext = query.includes("skill");
  if (!wantsSkillContext && hasAny(query, ["github", "git hub"])) {
    return `GitHub: ${CONTACT.githubLabel}\n\n${CONTACT.github} is the published profile. GitHub is also listed as a workflow skill in the skill field.`;
  }
  if (!wantsSkillContext && hasAny(query, ["email", "e mail", "mail"])) {
    return `Email: ${CONTACT.email}\n\nThe contact section has a copy button for it.`;
  }
  if (!wantsSkillContext && hasAny(query, ["phone", "mobile", "whatsapp", "call"])) {
    return `Phone: ${CONTACT.phone}\n\nThe contact section has a copy button for it.`;
  }

  const tool = findTool(query);
  if (tool) return toolAnswer(tool);

  const skill = findSkill(query);
  if (skill) return skillAnswer(skill);

  const toolGroup = findToolGroup(query);
  if (toolGroup) return toolGroupAnswer(toolGroup);

  const skillGroup = findSkillGroup(query);
  if (skillGroup) return skillGroupAnswer(skillGroup);

  // 3. Complete roster and count requests.
  if (hasAny(query, FULL_SKILL_PHRASES)) return fullSkillsAnswer();
  if (hasAny(query, FULL_TOOL_PHRASES)) return fullToolsAnswer();
  if (hasAny(query, STATS_PHRASES)) return statsAnswer();

  // 4. Greetings only when the message is short, so "hello, tell me about
  //    the projects" still routes to the projects answer.
  const greeting = hasAny(query, [
    "hello",
    "hi",
    "hey",
    "yo",
    "good morning",
    "good afternoon",
    "good evening",
    "namaste",
  ]);
  if (greeting && query.split(" ").length <= 3) return greetingAnswer();

  // 5. Broad overview request.
  if (
    hasAny(query, [
      "everything",
      "full overview",
      "complete overview",
      "summarize",
      "summary",
      "overview",
      "all about",
      "tell me everything",
      "what is this portfolio",
      "what does asma do",
      "what does she do",
      "introduce asma",
    ])
  ) {
    return everythingAnswer();
  }

  // 6. Keyword-scored topics.
  let best: { topic: Topic; score: number } | null = null;
  TOPICS.forEach((topic) => {
    const score = topic.keywords.reduce(
      (sum, keyword) => sum + keywordScore(query, keyword),
      0
    );
    if (score > 0 && (!best || score > best.score)) {
      best = { topic, score };
    }
  });

  if (!best) return FALLBACK;
  return (best as { topic: Topic; score: number }).topic.answer();
}
