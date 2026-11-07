
export const PROFILE = {
  name: "ASMA HANAN",
  pageTitle: "ASMA HANAN — A CINEMATIC DIGITAL EXPERIENCE",
  role: "Creative Technologist · AI Explorer · Computer Science Student",
  location: "India",
  portrait: "/images/asma-portrait.png",

  about: [
    "I'm a Computer Science undergraduate fascinated by the intersection of technology, creativity, and intelligent systems.",
    "Driven by curiosity and a passion for experimentation, I explore emerging technologies, modern development tools, and the art of transforming ideas into immersive digital experiences.",
    "My interests span artificial intelligence, creative development, cinematic web experiences, and intelligent automation.",
    "I enjoy discovering how thoughtful engineering and creative vision can transform technology into something expressive, interactive, and meaningful.",
    "For me, every project is an opportunity to learn, experiment, and push the boundaries of what a digital experience can become.",
  ],

  exploring: [
    "AI Development",
    "Creative Coding",
    "Web Technologies",
    "Automation",
    "Cinematic Web Experiences",
    "Interactive Digital Experiences",
    "Emerging AI Technologies",
  ],
};

export const CONTACT = {
  github: "https://github.com/asmahanan-dp",
  githubLabel: "github.com/asmahanan-dp",
  email: "asmahanan2007@gmail.com",
  phone: "+91 9944566360",
  phoneHref: "tel:+919944566360",
};

export interface SkillGroup {
  title: string;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "DEVELOPMENT & PROGRAMMING",
    skills: [
      "React",
      "Astro",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Python",
      "Java",
      "C",
      "C++",
      "Git",
      "GitHub",
      "REST APIs",
      "JSON",
      "Node.js",
      "Vite",
    ],
  },
  {
    title: "AI & MACHINE LEARNING",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
      "Large Language Models",
      "Prompt Engineering",
      "Retrieval-Augmented Generation (RAG)",
      "AI Agents",
      "Embeddings",
      "Vector Databases",
      "Fine-tuning",
      "Model Context Protocol (MCP)",
      "AI Automation",
      "Context Engineering",
    ],
  },
  {
    title: "CREATIVE DEVELOPMENT",
    skills: [
      "GSAP",
      "Lenis",
      "Figma",
      "UI/UX Design",
      "Motion Design",
      "Responsive Design",
      "Cinematic Web Design",
      "Interactive Experiences",
      "Three.js Fundamentals",
    ],
  },
  {
    title: "TOOLS & WORKFLOW",
    skills: [
      "VS Code",
      "Terminal",
      "OpenCode",
      "Cursor",
      "Debugging",
      "Testing",
      "Refactoring",
      "Workflow Automation",
      "Database Fundamentals",
      "MySQL",
    ],
  },
];

export interface AITool {
  n: number;
  name: string;
  purpose: string;
  url: string;
}

export interface AIToolGroup {
  title: string;
  tools: AITool[];
}

export const AI_TOOLS_TITLE =
  "35 TOOLS. INFINITE POSSIBILITIES.";

export const AI_TOOLS_SUBTITLE =
  "Exploring the evolving world of AI through intelligent development tools, creative platforms, and automation.";

export const AI_TOOL_GROUPS: AIToolGroup[] = [
  {
    title: "AI ASSISTANTS",
    tools: [
      {
        n: 1,
        name: "ChatGPT",
        purpose: "Conversational AI assistant from OpenAI.",
        url: "https://chatgpt.com",
      },
      {
        n: 2,
        name: "Claude",
        purpose: "AI assistant from Anthropic for writing, analysis and code.",
        url: "https://claude.ai",
      },
      {
        n: 3,
        name: "Google Gemini",
        purpose: "Google's multimodal AI assistant.",
        url: "https://gemini.google.com",
      },
      {
        n: 4,
        name: "GitHub Copilot",
        purpose: "AI pair programmer inside the editor.",
        url: "https://github.com/features/copilot",
      },
      {
        n: 5,
        name: "Cursor",
        purpose: "AI-first code editor.",
        url: "https://cursor.com",
      },
    ],
  },

  {
    title: "AI CODING & DEVELOPMENT",
    tools: [
      {
        n: 6,
        name: "OpenCode",
        purpose: "Open-source AI coding agent for the terminal.",
        url: "https://opencode.ai",
      },
      {
        n: 7,
        name: "Windsurf",
        purpose: "AI-powered IDE with agentic coding.",
        url: "https://windsurf.com",
      },
      {
        n: 8,
        name: "Replit",
        purpose: "Browser-based coding platform with an AI agent.",
        url: "https://replit.com",
      },
      {
        n: 9,
        name: "Bolt.new",
        purpose: "Prompt-to-app builder that runs in the browser.",
        url: "https://bolt.new",
      },
      {
        n: 10,
        name: "Lovable",
        purpose: "Builds web apps from natural-language prompts.",
        url: "https://lovable.dev",
      },
      {
        n: 11,
        name: "v0",
        purpose: "Generates UI components from prompts.",
        url: "https://v0.dev",
      },
      {
        n: 12,
        name: "Cline",
        purpose: "Autonomous coding agent for VS Code.",
        url: "https://cline.bot",
      },
      {
        n: 13,
        name: "Aider",
        purpose: "AI pair programming in your terminal.",
        url: "https://aider.chat",
      },
      {
        n: 14,
        name: "Continue",
        purpose: "Open-source AI code assistant for IDEs.",
        url: "https://continue.dev",
      },
      {
        n: 15,
        name: "Tabnine",
        purpose: "AI code completion and chat.",
        url: "https://www.tabnine.com",
      },
    ],
  },

  {
    title: "AI & MACHINE LEARNING",
    tools: [
      {
        n: 16,
        name: "Hugging Face",
        purpose: "Hub for models, datasets and demos.",
        url: "https://huggingface.co",
      },
      {
        n: 17,
        name: "Google Colab",
        purpose: "Hosted notebooks for Python and ML.",
        url: "https://colab.research.google.com",
      },
      {
        n: 18,
        name: "Kaggle",
        purpose: "Datasets, notebooks and ML competitions.",
        url: "https://www.kaggle.com",
      },
      {
        n: 19,
        name: "Ollama",
        purpose: "Run open language models locally.",
        url: "https://ollama.com",
      },
      {
        n: 20,
        name: "LM Studio",
        purpose: "Desktop app for running local models.",
        url: "https://lmstudio.ai",
      },
      {
        n: 21,
        name: "LangChain",
        purpose: "Framework for LLM apps and agents.",
        url: "https://www.langchain.com",
      },
      {
        n: 22,
        name: "LlamaIndex",
        purpose: "Data framework for RAG applications.",
        url: "https://www.llamaindex.ai",
      },
      {
        n: 23,
        name: "Chroma",
        purpose: "Open-source vector database.",
        url: "https://www.trychroma.com",
      },
      {
        n: 24,
        name: "Pinecone",
        purpose: "Managed vector database.",
        url: "https://www.pinecone.io",
      },
      {
        n: 25,
        name: "n8n",
        purpose: "Workflow automation with AI nodes.",
        url: "https://n8n.io",
      },
    ],
  },

  {
    title: "AI DESIGN, RESEARCH & CREATIVE TOOLS",
    tools: [
      {
        n: 26,
        name: "Figma AI",
        purpose: "AI features inside Figma for design work.",
        url: "https://www.figma.com/ai",
      },
      {
        n: 27,
        name: "OpenArt",
        purpose: "AI image generation and creative platform.",
        url: "https://openart.ai",
      },
      {
        n: 28,
        name: "Midjourney",
        purpose: "AI image generation.",
        url: "https://www.midjourney.com",
      },
      {
        n: 29,
        name: "Adobe Firefly",
        purpose: "Adobe's generative AI for images and effects.",
        url: "https://firefly.adobe.com",
      },
      {
        n: 30,
        name: "Runway",
        purpose: "AI video generation and editing.",
        url: "https://runwayml.com",
      },
      {
        n: 31,
        name: "Perplexity",
        purpose: "AI answer engine with cited sources.",
        url: "https://www.perplexity.ai",
      },
      {
        n: 32,
        name: "NotebookLM",
        purpose: "Google's AI research notebook.",
        url: "https://notebooklm.google",
      },
      {
        n: 33,
        name: "ElevenLabs",
        purpose: "AI voice and speech generation.",
        url: "https://elevenlabs.io",
      },
      {
        n: 34,
        name: "Zapier",
        purpose: "Connects apps with automated workflows.",
        url: "https://zapier.com",
      },
      {
        n: 35,
        name: "Make",
        purpose: "Visual automation platform.",
        url: "https://www.make.com",
      },
    ],
  },
];
