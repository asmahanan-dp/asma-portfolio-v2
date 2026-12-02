// Data-driven content. Contact details, project copy, tool names and skill
// names are editable here.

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

// Real contact details. LinkedIn points to the official public profile.
export const CONTACT: Contact = {
  github: "https://github.com/asmahanan-dp",
  githubLabel: "github.com/asmahanan-dp",
  email: "asmahanan2007@gmail.com",
  phone: "+91 9944566360",
  phoneHref: "tel:+919944566360",
  linkedin: "https://www.linkedin.com/in/asma-hanan-1104a9453",
  linkedinLabel: "linkedin.com/in/asma-hanan-1104a9453",
  linkedinIsPlaceholder: false,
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
  "Python Programming",
  "Java Programming",
  "C++ Programming",
  "JavaScript Programming",
  "TypeScript Programming",
  "SQL",
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "Database Management Systems",
  "Operating Systems",
  "Frontend Development",
  "React Development",
  "Next.js Development",
  "Responsive Web Development",
  "UI Component Architecture",
  "Backend Development",
  "Full-Stack Development",
  "Django Development",
  "REST API Development",
  "Spring Boot Development",
  "Database Design",
  "Database Query Optimization",
  "Software Architecture",
  "System Design",
  "Microservices Architecture",
  "Distributed Systems",
  "Artificial Intelligence",
  "Machine Learning",
  "Deep Learning",
  "Generative AI",
  "Large Language Models",
  "Agentic AI Development",
  "Multi-Agent Systems",
  "Retrieval-Augmented Generation",
  "AI Model Integration",
  "Prompt Engineering",
  "Vector Embeddings",
  "AI Model Evaluation",
  "AI Workflow Automation",
  "Model Fine-Tuning",
  "Cloud Computing",
  "DevOps Engineering",
  "CI/CD Pipeline Development",
  "Containerization",
  "GPU Computing",
  "Software Testing",
  "Debugging & Troubleshooting",
  "Performance Optimization",
  "Secure Software Development",
  "Mobile Application Development",
];

export interface SkillGroup {
  title: string;
  code: string;
  skills: string[];
}

/**
 * Engineering capability areas for the skills display. Each entry describes a
 * capability or area of interest, not an employment claim or years of experience.
 */
export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Programming & Computer Science",
    code: "01",
    skills: [
      "Python Programming",
      "Java Programming",
      "C++ Programming",
      "JavaScript Programming",
      "TypeScript Programming",
      "SQL",
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
    ],
  },
  {
    title: "Frontend Engineering",
    code: "02",
    skills: [
      "Frontend Development",
      "React Development",
      "Next.js Development",
      "Responsive Web Development",
      "UI Component Architecture",
    ],
  },
  {
    title: "Backend Engineering",
    code: "03",
    skills: [
      "Backend Development",
      "Full-Stack Development",
      "Django Development",
      "REST API Development",
      "Spring Boot Development",
    ],
  },
  {
    title: "Database & Architecture",
    code: "04",
    skills: [
      "Database Design",
      "Database Query Optimization",
      "Software Architecture",
      "System Design",
      "Microservices Architecture",
      "Distributed Systems",
    ],
  },
  {
    title: "AI & Agentic AI",
    code: "05",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
      "Large Language Models",
      "Agentic AI Development",
      "Multi-Agent Systems",
      "Retrieval-Augmented Generation",
      "AI Model Integration",
      "Prompt Engineering",
      "Vector Embeddings",
      "AI Model Evaluation",
      "AI Workflow Automation",
      "Model Fine-Tuning",
    ],
  },
  {
    title: "Engineering & Infrastructure",
    code: "06",
    skills: [
      "Cloud Computing",
      "DevOps Engineering",
      "CI/CD Pipeline Development",
      "Containerization",
      "GPU Computing",
      "Software Testing",
      "Debugging & Troubleshooting",
      "Performance Optimization",
      "Secure Software Development",
      "Mobile Application Development",
    ],
  },
];

export const PROBLEM_SOLVING = [
  "Analytical Thinking",
  "Complex Problem Solving",
  "Critical Thinking",
  "Logical Reasoning",
  "Debugging & Root Cause Analysis",
  "Engineering Research",
  "Technical Investigation",
  "System Thinking",
  "Architecture Evaluation",
  "Technical Decision Making",
  "Innovation & Experimentation",
  "Algorithmic Thinking",
  "Performance Analysis",
  "Independent Learning",
  "Research-Driven Development",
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
    title: "AI Coding & Software Development",
    tools: [
      { name: "OpenCode", mark: "OC", description: "Terminal-native agentic coding across multi-file projects." },
      { name: "Claude Code", mark: "CC", description: "Agentic coding in the terminal with long-context reasoning." },
      { name: "Cursor", mark: "CU", description: "AI-first editor for refactoring, review and multi-file edits." },
      { name: "GitHub Copilot", mark: "GH", description: "In-editor completion and pair-programming assistance." },
      { name: "Gemini Code Assist", mark: "GC", description: "Context-aware code generation and explanation." },
      { name: "Cline", mark: "CN", description: "Autonomous coding agent for VS Code tasks." },
      { name: "OpenHands", mark: "OH", description: "Open agent platform for software engineering workflows." },
      { name: "Visual Studio Code", mark: "VS", description: "Primary editor for full-stack development and debugging." },
      { name: "IntelliJ IDEA", mark: "IJ", description: "JVM-focused IDE for Java, Spring and backend work." },
      { name: "Git", mark: "GT", description: "Version control, branching and collaborative history." },
    ],
  },
  {
    title: "Software Engineering & DevOps",
    tools: [
      { name: "GitHub", mark: "GH", description: "Repository hosting, review and collaboration." },
      { name: "Docker", mark: "DK", description: "Container images and reproducible local environments." },
      { name: "Kubernetes", mark: "K8", description: "Container orchestration and deployment operations." },
      { name: "Terraform", mark: "TF", description: "Declarative infrastructure provisioning." },
      { name: "GitHub Actions", mark: "GA", description: "CI/CD workflows tied to repository events." },
      { name: "Jenkins", mark: "JK", description: "Pipeline automation for build and release." },
      { name: "Postman", mark: "PM", description: "API requests, collections and contract checks." },
      { name: "Playwright", mark: "PW", description: "End-to-end browser testing and automation." },
      { name: "PyTest", mark: "PT", description: "Python test suites, fixtures and coverage." },
      { name: "SonarQube", mark: "SQ", description: "Static analysis for quality and security signals." },
    ],
  },
  {
    title: "Frontend Engineering",
    tools: [
      { name: "React.js", mark: "RE", description: "Component-driven interfaces and stateful UI." },
      { name: "Next.js", mark: "NX", description: "Server rendering, routing and production React apps." },
      { name: "TypeScript", mark: "TS", description: "Typed JavaScript for safer application code." },
      { name: "Tailwind CSS", mark: "TW", description: "Utility-first styling and responsive layout." },
    ],
  },
  {
    title: "Backend Engineering",
    tools: [
      { name: "Django", mark: "DJ", description: "Batteries-included Python web framework." },
      { name: "Django REST Framework", mark: "DR", description: "Structured REST APIs on Django." },
      { name: "FastAPI", mark: "FA", description: "Typed Python APIs with async support." },
      { name: "Spring Boot", mark: "SB", description: "Production Java services and APIs." },
      { name: "Node.js", mark: "ND", description: "JavaScript runtime for server-side applications." },
      { name: "NestJS", mark: "NS", description: "Modular, TypeScript-first Node framework." },
    ],
  },
  {
    title: "Mobile Development",
    tools: [
      { name: "Flutter", mark: "FL", description: "Cross-platform mobile UI from one codebase." },
      { name: "Android Studio", mark: "AS", description: "Native Android development and tooling." },
    ],
  },
  {
    title: "Database Engineering",
    tools: [
      { name: "PostgreSQL", mark: "PG", description: "Relational data, indexing and advanced queries." },
      { name: "MongoDB", mark: "MG", description: "Document storage for flexible application data." },
      { name: "Redis", mark: "RD", description: "Caching, queues and low-latency state." },
      { name: "MySQL", mark: "MY", description: "Relational storage for transactional workloads." },
    ],
  },
  {
    title: "AI & Machine Learning",
    tools: [
      { name: "Hugging Face", mark: "HF", description: "Open models, datasets and inference tooling." },
      { name: "PyTorch", mark: "PT", description: "Deep learning models and research workflows." },
      { name: "TensorFlow", mark: "TF", description: "Production ML pipelines and model training." },
      { name: "JAX", mark: "JX", description: "Accelerated numerical computing and research." },
      { name: "LangChain", mark: "LC", description: "LLM application orchestration and tooling." },
      { name: "LlamaIndex", mark: "LI", description: "Data indexing and retrieval for LLM applications." },
      { name: "Ollama", mark: "OL", description: "Local model serving for development." },
      { name: "vLLM", mark: "VL", description: "High-throughput LLM inference serving." },
      { name: "MLflow", mark: "ML", description: "Experiment tracking and model lifecycle." },
    ],
  },
  {
    title: "NVIDIA Advanced Computing",
    tools: [
      { name: "NVIDIA CUDA", mark: "CU", description: "Parallel GPU computing and kernel development." },
      { name: "NVIDIA TensorRT", mark: "TR", description: "GPU inference optimization and deployment." },
      { name: "NVIDIA Triton Inference Server", mark: "TI", description: "Multi-framework model serving at scale." },
      { name: "NVIDIA NeMo", mark: "NM", description: "Speech and language model tooling." },
      { name: "NVIDIA Nsight Systems", mark: "NS", description: "GPU and application performance profiling." },
    ],
  },
];

export const AGENTIC_AI = [
  "AI Agent Development",
  "Autonomous Coding Agents",
  "Multi-Agent Systems",
  "Agent Orchestration",
  "Tool Calling",
  "AI Workflow Automation",
  "LLM Integration",
  "RAG Architecture",
  "Context Management",
  "AI Model Evaluation",
];
