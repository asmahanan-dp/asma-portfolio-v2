// Replace with your real details.
// Contact details, project copy, tool names and skill names are intentionally editable placeholders.

export interface Profile {
  pageTitle: string;
  role: string;
  location: string;
  about: string[];
  exploring: string[];
}

export const PROFILE: Profile = {
  pageTitle: "Asma Hanan - Creative Technologist",
  role: "Creative Technologist",
  location: "Remote · Worldwide",
  about: [
    "I build digital experiences that sit at the intersection of design, code and story — work that is felt before it is understood.",
    "My approach is simple: technology should feel less like a tool and more like a place. A room with atmosphere. A screen with a pulse.",
    "From cinematic interfaces to intelligent systems, I care about the details that make an experience feel alive — the timing of a transition, the weight of a word, the silence between two ideas.",
    "Every project begins with a question, moves through experimentation, and ends with something that invites people in rather than asking them to figure it out.",
  ],
  exploring: [
    "Creative coding",
    "AI-native interfaces",
    "Motion systems",
    "Generative visuals",
    "Spatial web",
    "Human-centred AI",
  ],
};

export interface Contact {
  github: string;
  githubLabel: string;
  email: string;
  phone: string;
  phoneHref: string;
  linkedin: string;
  linkedinLabel: string;
  linkedinIsPlaceholder: boolean;
}

// Restored from the project's earlier content file. LinkedIn was never supplied,
// so it stays a clearly labelled, editable placeholder.
export const CONTACT: Contact = {
  github: "https://github.com/asmahanan-dp",
  githubLabel: "github.com/asmahanan-dp",
  email: "asmahanan2007@gmail.com",
  phone: "+91 9944566360",
  phoneHref: "tel:+919944566360",
  linkedin: "https://www.linkedin.com/in/your-profile",
  linkedinLabel: "linkedin.com/in/your-profile",
  linkedinIsPlaceholder: true,
};

export interface Project {
  index: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  video: string;
  videoWebm?: string;
}

export const PROJECTS: Project[] = [
  {
    index: "01",
    title: "REDEYES MENSPOT",
    category: "Fashion E-commerce",
    year: "2026",
    description:
      "A shadow-lit commerce experience for a modern menswear label. Editorial pacing, tactile product storytelling and a checkout that never breaks the mood.",
    tags: ["E-commerce", "Art Direction", "Front-end"],
    video: "/videos/redeyes-menspot.mp4",
    videoWebm: "/media/cinematic/projects/redeyes.webm",
  },
  {
    index: "02",
    title: "AETHER",
    category: "Digital Experience",
    year: "2026",
    description:
      "An atmospheric digital world built around movement, light and sound. A brand experience designed to be explored rather than scrolled.",
    tags: ["Immersive", "Motion", "Creative Development"],
    video: "/videos/aether.mp4",
    videoWebm: "/media/cinematic/projects/aether.webm",
  },
  {
    index: "03",
    title: "DOMAINHOSTLY",
    category: "Hosting & Domain Platform",
    year: "2025",
    description:
      "A hosting platform reimagined as a calm, confident product. Complex infrastructure translated into a clear visual language and a frictionless flow.",
    tags: ["Product", "UI/UX", "Platform"],
    video: "/videos/domainhostly.mp4",
    videoWebm: "/media/cinematic/projects/domainhostly.webm",
  },
  {
    index: "04",
    title: "SENTRIVA FIELDGUARD",
    category: "Public Safety Technology",
    year: "2025",
    description:
      "A field-ready safety interface built for high-pressure moments. Fast recognition, legible data and an interaction model that stays out of the way.",
    tags: ["Safety Tech", "Interface", "Systems"],
    video: "/videos/sentriva-fieldguard.mp4",
    videoWebm: "/media/cinematic/projects/sentriva.webm",
  },
];

export interface Pillar {
  index: string;
  title: string;
  description: string;
}

export const PILLARS: Pillar[] = [
  {
    index: "01",
    title: "DREAM",
    description: "Start with the feeling. The image nobody has built yet. The reason the work should exist.",
  },
  {
    index: "02",
    title: "DEVELOP",
    description: "Turn the feeling into structure. Systems, code and motion that hold up under real use.",
  },
  {
    index: "03",
    title: "DESIGN",
    description: "Shape the last ten percent. The details people cannot name but always remember.",
  },
];

export const MARQUEE_WORDS = [
  "DREAM",
  "DEVELOP",
  "DESIGN",
  "CREATIVE TECHNOLOGIST",
  "CINEMATIC WEB",
  "IMMERSIVE EXPERIENCES",
];

export const SKILLS = [
  "React",
  "TypeScript",
  "JavaScript",
  "HTML",
  "CSS",
  "GSAP",
  "Lenis",
  "Vite",
  "Node.js",
  "Python",
  "Java",
  "C++",
  "Git",
  "Figma",
  "UI/UX",
  "Motion Design",
  "WebGL",
  "Creative Coding",
  "AI",
  "Prompting",
  "RAG",
  "Agents",
  "Automation",
  "Accessibility",
];

export interface SkillGroup {
  title: string;
  code: string;
  skills: string[];
}

/**
 * The same existing skill names, re-grouped typographically. Nothing new is
 * claimed; the workflow column is restored from the project's earlier data.
 */
export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Development",
    code: "01",
    skills: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Node.js", "Python", "Java", "C++", "Git", "Vite"],
  },
  {
    title: "AI & Machine Learning",
    code: "02",
    skills: ["AI", "Prompting", "RAG", "Agents", "Automation"],
  },
  {
    title: "Creative Technology",
    code: "03",
    skills: ["GSAP", "Lenis", "WebGL", "Creative Coding", "Motion Design", "UI/UX", "Figma", "Accessibility"],
  },
  {
    title: "Tools & Workflow",
    code: "04",
    skills: ["VS Code", "Terminal", "OpenCode", "Cursor", "Testing", "Refactoring", "Workflow Automation", "MySQL"],
  },
];

export interface AITool {
  name: string;
  mark?: string;
  description: string;
}

export interface AIToolGroup {
  title: string;
  tools: AITool[];
}

export const AI_TOOLS_SUBTITLE =
  "A working constellation of intelligent tools — for thinking, building, generating and shaping the next version of an idea.";

export const AI_TOOL_GROUPS: AIToolGroup[] = [
  {
    title: "CHAT & REASONING",
    tools: [
      { name: "ChatGPT", mark: "GPT", description: "Conversational reasoning, drafting and rapid exploration." },
      { name: "Claude", mark: "CL", description: "Long-context analysis, writing and careful thinking." },
      { name: "Gemini", mark: "GM", description: "Multimodal assistance across text, image and code." },
      { name: "Perplexity", mark: "PX", description: "Answer engine with sources attached to every claim." },
      { name: "DeepSeek", mark: "DS", description: "Open reasoning models for code and structured problems." },
      { name: "Mistral Le Chat", mark: "M", description: "Fast, concise assistance from open-weight models." },
    ],
  },
  {
    title: "CODING",
    tools: [
      { name: "GitHub Copilot", mark: "GH", description: "In-editor pair programming and completion." },
      { name: "Cursor", mark: "CU", description: "An editor built around AI-first workflows." },
      { name: "OpenCode", mark: "OC", description: "Terminal-native agentic coding and refactoring." },
      { name: "Windsurf", mark: "WS", description: "Agentic IDE for multi-file product work." },
      { name: "Cline", mark: "CN", description: "Autonomous coding agent inside VS Code." },
      { name: "v0", mark: "V0", description: "Prompt-to-interface generation for web products." },
    ],
  },
  {
    title: "IMAGE",
    tools: [
      { name: "Midjourney", mark: "MJ", description: "Atmospheric concept imagery and art direction." },
      { name: "DALL·E", mark: "DE", description: "Prompt-driven image generation and editing." },
      { name: "Adobe Firefly", mark: "FF", description: "Generative imagery with a commercial-safe focus." },
      { name: "Stable Diffusion", mark: "SD", description: "Local, controllable image pipelines." },
      { name: "Ideogram", mark: "ID", description: "Image generation with unusually strong typography." },
      { name: "Leonardo AI", mark: "LA", description: "Game-ready assets and consistent visual systems." },
    ],
  },
  {
    title: "VIDEO",
    tools: [
      { name: "Runway", mark: "RW", description: "Generative video, editing and visual effects." },
      { name: "Sora", mark: "SO", description: "Text-to-video scenes with cinematic continuity." },
      { name: "Pika", mark: "PK", description: "Playful motion generation for short-form ideas." },
      { name: "Luma Dream Machine", mark: "LU", description: "Image-to-motion with a filmic feel." },
      { name: "Kling", mark: "KL", description: "Expressive character and camera movement." },
    ],
  },
  {
    title: "AUDIO & VOICE",
    tools: [
      { name: "ElevenLabs", mark: "EL", description: "Natural speech synthesis and voice design." },
      { name: "Suno", mark: "SU", description: "Full songs from a text prompt." },
      { name: "Udio", mark: "UD", description: "Generative music with detailed direction." },
      { name: "Murf", mark: "MU", description: "Voiceover production for product and film." },
      { name: "Descript", mark: "DS", description: "Text-based audio and video editing." },
      { name: "Adobe Podcast", mark: "AP", description: "Studio-grade speech cleanup in the browser." },
    ],
  },
  {
    title: "DESIGN & PRODUCTIVITY",
    tools: [
      { name: "Figma AI", mark: "FG", description: "Design acceleration inside a shared canvas." },
      { name: "Framer AI", mark: "FR", description: "Prompt-assisted site design and publishing." },
      { name: "Notion AI", mark: "NT", description: "Knowledge capture, summarising and planning." },
      { name: "Gamma", mark: "GA", description: "Fast, elegant decks from rough notes." },
      { name: "Canva Magic Studio", mark: "CV", description: "Everyday visual production with AI assists." },
      { name: "Zapier", mark: "ZP", description: "Automation between the tools already in use." },
    ],
  },
];
