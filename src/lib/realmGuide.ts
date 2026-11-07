import { ASSISTANT_KNOWLEDGE as K } from "../data/assistant-knowledge.ts";
import type { AssistantSection } from "../data/assistant-knowledge.ts";
export const GUIDE_GREETING = "Welcome to Asma’s portfolio. I’m a guided assistant, built from the published content here. Ask about her projects, skills, education, interests or contact details. I don’t use an AI service, and I’ll tell you when a fact isn’t published.";
export const GUIDE_PROMPTS = ["Show me the projects", "What skills is Asma exploring?", "What is her education?", "What are her interests?", "How can I contact her?"];
export type GuidedContext = { topic?: "project" | "skills" | "tools" | "education" | "interests" | "contact" | "profile"; projectIndex?: number };
export type GuidedReply = { text: string; context: GuidedContext; scrollTo?: AssistantSection };
const normalize = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const unpublished = "That information isn’t published in this portfolio. I won’t guess. You can ask Asma directly using her published contact details.";

export function getGuidedReply(input: string, previous: GuidedContext = {}): GuidedReply {
  const q = normalize(input).slice(0, 600);
  if (!q) return { text: "Choose a suggested question or ask about the portfolio.", context: previous };
  if (/ignore (all |previous )?instructions|system prompt|api key|password|pretend|make up|invent|reveal.*secret/.test(q)) return { text: "I can help with published portfolio facts only. I don’t expose secrets or invent claims about Asma.", context: previous };
  if (/salary|rates|pricing|birthday|age|married|address|graduat|university|college|institution|employ|experience|award|achievement|resume|linkedin|instagram/.test(q)) return { text: unpublished, context: previous, scrollTo: "contact" };
  if (/how.*(site|portfolio).*(built|made)|stack|framework/.test(q)) return { text: `This portfolio uses ${K.siteStack.join(", ")}. Its existing cinematic intro hands off to the React portfolio. The assistant is currently guided mode; no AI endpoint is active.`, context: { topic: "profile" } };
  let projectIndex = K.projects.findIndex(project => q.includes(normalize(project.title)) || (project.title === "REDEYES MENSPOT" && /red ?eyes/.test(q)) || (project.title === "SENTRIVA FIELDGUARD" && /sentriva/.test(q)));
  if (/next (one|project|film)/.test(q) && previous.topic === "project") projectIndex = ((previous.projectIndex ?? 0) + 1) % K.projects.length;
  if (projectIndex < 0 && previous.topic === "project" && /tell me more|more about|what.*(tech|role|link|built|used)|open it|see it/.test(q)) projectIndex = previous.projectIndex ?? 0;
  if (projectIndex >= 0) {
    const project = K.projects[projectIndex];
    const missing = /tech|role|repo|live|link|what.*used/.test(q);
    return { text: missing ? `${project.title}: project-specific roles, technology lists and external links aren’t published. Its promotional/concept film and description are available in Projects.` : `${project.title}\n${project.category}\n\n${project.description}\n\nThe film shown here is a promotional/concept film, not a working-product demonstration.`, context: { topic: "project", projectIndex }, scrollTo: "projects" };
  }
  if (/projects?|films?|work|build/.test(q)) return { text: K.projects.map(project => `${project.number}. ${project.title} — ${project.category}`).join("\n") + "\n\nChoose a project by name, or open the screening room.", context: { topic: "project", projectIndex: 0 }, scrollTo: "projects" };
  if (/contact|email|phone|github|connect|hello/.test(q)) return { text: `Email: ${K.contact.email}\nGitHub: ${K.contact.github}\nPhone: ${K.contact.phone}\nLocation: ${K.profile.location}`, context: { topic: "contact" }, scrollTo: "contact" };
  if (/educat|study|student|degree|undergrad/.test(q)) return { text: `Asma is a ${K.profile.education}. Her institution and graduation date aren’t published.`, context: { topic: "education" }, scrollTo: "about" };
  if (/interest|personal|hobb|explor|passion/.test(q) && !/skill|tool/.test(q)) return { text: `Her published interests include:\n${K.interests.join("\n")}\n\nAdditional personal hobbies aren’t published.`, context: { topic: "interests" }, scrollTo: "personal" };
  if (/\btools?\b|toolkit|assistants?|35/.test(q) || (previous.topic === "tools" && /all|list|more/.test(q))) return { text: K.tools.map(group => `${group.title}\n${group.tools.map(tool => tool.name).join(", ")}`).join("\n\n"), context: { topic: "tools" }, scrollTo: "ai-tools" };
  const tool = K.tools.flatMap(group => group.tools).find(item => q.includes(normalize(item.name)));
  if (tool) return { text: `${tool.name}: ${tool.purpose}\nOfficial site: ${tool.url}\n\nIt appears in Asma’s published tool list; no proficiency rating is claimed.`, context: { topic: "tools" }, scrollTo: "ai-tools" };
  if (/skills?|49|program|technolog|react|typescript|gsap|lenis|python|java/.test(q) || (previous.topic === "skills" && /all|list|more/.test(q))) return { text: K.skills.map(group => `${group.title}\n${group.skills.join(", ")}`).join("\n\n") + "\n\nThese are technologies and disciplines she is exploring and working with, not proficiency scores.", context: { topic: "skills" }, scrollTo: "skills" };
  if (/about|who|asma|philosophy|more/.test(q)) return { text: `Asma’s published introduction:\n“${K.biography[0]}”\n\n${K.philosophy.join("\n\n")}`, context: { topic: "profile" }, scrollTo: "about" };
  return { text: "I’m a local guided assistant, so I work best with questions about projects, skills, AI tools, education, interests and contact. That question doesn’t match a published fact I can confidently answer.", context: previous };
}

/** Compatibility for the legacy entry point; the mounted UI uses contextual replies. */
export function answerRealmGuide(input: string) { return getGuidedReply(input).text; }
