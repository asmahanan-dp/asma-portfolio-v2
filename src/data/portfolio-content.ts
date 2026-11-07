/**
 * Single source of truth for the portfolio and the guided assistant.
 * Every value below mirrors already-published content. Nothing is inferred.
 */
export const profile = {
  name: "ASMA HANAN",
  pageTitle: "ASMA HANAN — THE CINEMATIC AI REALM",
  role: "Creative Technologist · AI Explorer · Computer Science Student",
  roleLines: ["CREATIVE TECHNOLOGIST", "AI EXPLORER", "COMPUTER SCIENCE STUDENT"],
  tagline: "DREAM. DEVELOP. DESIGN.",
  location: "India",
  education: "Computer Science undergraduate",
  statement:
    "I explore the space where code becomes creativity, artificial intelligence becomes possibility, and digital experiences become something extraordinary.",
  portrait: "/images/asma-portrait.png",
  portraitWidth: 1122,
  portraitHeight: 1402,
  portraitAlt: "Asma Hanan, wearing black, with her arms folded",
} as const;

export const about = {
  intro: [
    "I’m a Computer Science undergraduate fascinated by the intersection of technology, creativity, and intelligent systems.",
    "Driven by curiosity and a passion for experimentation, I explore emerging technologies, modern development tools, and the art of transforming ideas into immersive digital experiences.",
    "My interests span artificial intelligence, creative development, cinematic web experiences, and intelligent automation.",
    "I enjoy discovering how thoughtful engineering and creative vision can transform technology into something expressive, interactive, and meaningful.",
    "For me, every project is an opportunity to learn, experiment, and push the boundaries of what a digital experience can become.",
  ],
  philosophy: [
    "Technology is more than functionality. It is an experience.",
    "I believe the most memorable digital experiences emerge when thoughtful engineering meets creative imagination, intelligent interaction, and a strong sense of identity.",
  ],
  pillars: [
    { number: "01", title: "DREAM", text: "Every project begins with a vision worth chasing." },
    { number: "02", title: "DEVELOP", text: "Clean, fast, thoughtful code brings ideas to life." },
    { number: "03", title: "DESIGN", text: "Detail, rhythm and atmosphere shape the experience." },
  ],
} as const;

export const interests = [
  "Artificial Intelligence",
  "Creative Coding",
  "Frontend Development",
  "Cinematic Web Experiences",
  "Interactive Digital Experiences",
  "AI Development",
  "Automation",
  "Emerging Technologies",
] as const;

export const skillGroups = [
  {
    id: "development",
    label: "DEVELOPMENT",
    fullTitle: "DEVELOPMENT & PROGRAMMING",
    summary: "Technologies and disciplines I am exploring and working with.",
    tools: ["React", "Astro", "TypeScript", "JavaScript", "HTML5", "CSS3", "Python", "Java", "C", "C++", "Git", "GitHub", "REST APIs", "JSON", "Node.js", "Vite"],
  },
  {
    id: "ai",
    label: "AI & ML",
    fullTitle: "AI & MACHINE LEARNING",
    summary: "Technologies and disciplines I am exploring and working with.",
    tools: ["Artificial Intelligence", "Machine Learning", "Deep Learning", "Generative AI", "Large Language Models", "Prompt Engineering", "Retrieval-Augmented Generation (RAG)", "AI Agents", "Embeddings", "Vector Databases", "Fine-tuning", "Model Context Protocol (MCP)", "AI Automation", "Context Engineering"],
  },
  {
    id: "creative",
    label: "CREATIVE",
    fullTitle: "CREATIVE DEVELOPMENT",
    summary: "Technologies and disciplines I am exploring and working with.",
    tools: ["GSAP", "Lenis", "Figma", "UI/UX Design", "Motion Design", "Responsive Design", "Cinematic Web Design", "Interactive Experiences", "Three.js Fundamentals"],
  },
  {
    id: "workflow",
    label: "WORKFLOW",
    fullTitle: "TOOLS & WORKFLOW",
    summary: "Technologies and disciplines I am exploring and working with.",
    tools: ["VS Code", "Terminal", "OpenCode", "Cursor", "Debugging", "Testing", "Refactoring", "Workflow Automation", "Database Fundamentals", "MySQL"],
  },
] as const;

export const aiTools = {
  title: "35 TOOLS. INFINITE POSSIBILITIES.",
  subtitle: "Exploring the evolving world of AI through intelligent development tools, creative platforms, and automation.",
  groups: [
    { title: "AI ASSISTANTS", tools: ["ChatGPT", "Claude", "Google Gemini", "GitHub Copilot", "Cursor"] },
    { title: "AI CODING & DEVELOPMENT", tools: ["OpenCode", "Windsurf", "Replit", "Bolt.new", "Lovable", "v0", "Cline", "Aider", "Continue", "Tabnine"] },
    { title: "AI & MACHINE LEARNING", tools: ["Hugging Face", "Google Colab", "Kaggle", "Ollama", "LM Studio", "LangChain", "LlamaIndex", "Chroma", "Pinecone", "n8n"] },
    { title: "AI DESIGN, RESEARCH & CREATIVE TOOLS", tools: ["Figma AI", "OpenArt", "Midjourney", "Adobe Firefly", "Runway", "Perplexity", "NotebookLM", "ElevenLabs", "Zapier", "Make"] },
  ],
  purposes: {
    ChatGPT: "Conversational AI assistant from OpenAI.",
    Claude: "AI assistant from Anthropic for writing, analysis and code.",
    "Google Gemini": "Google's multimodal AI assistant.",
    "GitHub Copilot": "AI pair programmer inside the editor.",
    Cursor: "AI-first code editor.",
    OpenCode: "Open-source AI coding agent for the terminal.",
    Windsurf: "AI-powered IDE with agentic coding.",
    Replit: "Browser-based coding platform with an AI agent.",
    "Bolt.new": "Prompt-to-app builder that runs in the browser.",
    Lovable: "Builds web apps from natural-language prompts.",
    v0: "Generates UI components from prompts.",
    Cline: "Autonomous coding agent for VS Code.",
    Aider: "AI pair programming in your terminal.",
    Continue: "Open-source AI code assistant for IDEs.",
    Tabnine: "AI code completion and chat.",
    "Hugging Face": "Hub for models, datasets and demos.",
    "Google Colab": "Hosted notebooks for Python and ML.",
    Kaggle: "Datasets, notebooks and ML competitions.",
    Ollama: "Run open language models locally.",
    "LM Studio": "Desktop app for running local models.",
    LangChain: "Framework for LLM apps and agents.",
    LlamaIndex: "Data framework for RAG applications.",
    Chroma: "Open-source vector database.",
    Pinecone: "Managed vector database.",
    n8n: "Workflow automation with AI nodes.",
    "Figma AI": "AI features inside Figma for design work.",
    OpenArt: "AI image generation and creative platform.",
    Midjourney: "AI image generation.",
    "Adobe Firefly": "Adobe's generative AI for images and effects.",
    Runway: "AI video generation and editing.",
    Perplexity: "AI answer engine with cited sources.",
    NotebookLM: "Google's AI research notebook.",
    ElevenLabs: "AI voice and speech generation.",
    Zapier: "Connects apps with automated workflows.",
    Make: "Visual automation platform.",
  },
} as const;

export const projects = [
  {
    id: "redeyes",
    number: "01",
    title: "REDEYES MENSPOT",
    category: "FASHION E-COMMERCE",
    description: "A menswear-focused digital storefront concept exploring modern design, product presentation, and frontend development.",
    film: { mp4: "/media/cinematic/projects/redeyes.mp4", webm: "/media/cinematic/projects/redeyes.webm" },
    poster: "/media/cinematic/projects/redeyes-poster.webp",
  },
  {
    id: "aether",
    number: "02",
    title: "AETHER",
    category: "DIGITAL EXPERIENCE",
    description: "A creative digital project exploring immersive visual design and interactive experiences.",
    film: { mp4: "/media/cinematic/projects/aether.mp4", webm: "/media/cinematic/projects/aether.webm" },
    poster: "/media/cinematic/projects/aether-poster.webp",
  },
  {
    id: "domainhostly",
    number: "03",
    title: "DOMAINHOSTLY",
    category: "HOSTING AND DOMAIN PLATFORM",
    description: "A hosting platform concept focused on clarity, trust, and modern digital service presentation.",
    film: { mp4: "/media/cinematic/projects/domainhostly.mp4", webm: "/media/cinematic/projects/domainhostly.webm" },
    poster: "/media/cinematic/projects/domainhostly-poster.webp",
  },
  {
    id: "sentriva",
    number: "04",
    title: "SENTRIVA FIELDGUARD",
    category: "PUBLIC SAFETY TECHNOLOGY",
    description: "A public-safety technology concept exploring rescue information continuity and digital coordination during network disruption.",
    film: { mp4: "/media/cinematic/projects/sentriva.mp4", webm: "/media/cinematic/projects/sentriva.webm" },
    poster: "/media/cinematic/projects/sentriva-poster.webp",
  },
] as const;

export const contact = {
  email: "asmahanan2007@gmail.com",
  phone: "+91 9944566360",
  phoneHref: "tel:+919944566360",
  github: "https://github.com/asmahanan-dp",
  githubLabel: "github.com/asmahanan-dp",
} as const;

export const contactCopy = [
  "Have an idea, a creative challenge, or a project worth exploring?",
  "I’m always interested in connecting with people who believe in thoughtful design, emerging technology, and meaningful digital experiences.",
  "Let’s turn an idea into something extraordinary.",
] as const;

export const credits = {
  stack: "ASTRO · REACT · TYPESCRIPT · GSAP · LENIS",
  closing: "THANK YOU FOR WATCHING.",
  note: "MADE WITH INTENTION.",
} as const;

export const sceneOrder = [
  { id: "home", number: "01", label: "Opening", code: "SCENE 01 / OPENING" },
  { id: "about", number: "02", label: "About", code: "SCENE 02 / ABOUT" },
  { id: "projects", number: "03", label: "Projects", code: "SCENE 03 / PROJECTS" },
  { id: "skills", number: "04", label: "Skills & AI Tools", code: "SCENE 04 / SKILLS & AI TOOLS" },
  { id: "personal", number: "05", label: "Personal", code: "SCENE 05 / PERSONAL" },
  { id: "contact", number: "06", label: "Contact", code: "SCENE 06 / CONTACT" },
] as const;

export const assistantSections = ["home", "about", "projects", "skills", "ai-tools", "personal", "contact", "credits"] as const;

export const missingFacts = [
  "institution",
  "graduation date",
  "employment history",
  "achievements",
  "project-specific live links",
  "project repositories",
  "project roles and technology lists",
  "resume",
  "pricing",
  "additional personal hobbies",
  "social profiles",
] as const;
