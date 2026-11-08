import {
  answers,
  hasAny,
  NAV_TARGETS,
} from "./knowledge";
import type { AssistantContext, AssistantProvider, AssistantReply } from "./types";

type Intent =
  | "about"
  | "skills"
  | "aiTools"
  | "projects"
  | "contact"
  | "appointment"
  | "greeting"
  | "thanks"
  | "help";

const APPOINTMENT_WORDS = [
  "appointment",
  "appoint",
  "meeting",
  "book",
  "booking",
  "schedule",
  "request a call",
  "consultation",
  "hire",
];

const UNKNOWN_WORDS = [
  "experience",
  "rate",
  "rates",
  "price",
  "pricing",
  "cost",
  "salary",
  "available",
  "availability",
  "age",
  "birthday",
  "education",
  "university",
  "college",
  "qualification",
  "degree",
  "employer",
  "employment",
  "resume",
  "cv",
  "award",
  "achievement",
  "married",
  "hobby",
  "hobbies",
  "address",
  "phone number", // answered by contact; kept out of the unknown check below
];

const replyFor = (intent: Intent): AssistantReply => {
  switch (intent) {
    case "about":
      return answers.about();
    case "skills":
      return answers.skills();
    case "aiTools":
      return answers.aiTools();
    case "projects":
      return answers.projects();
    case "contact":
      return answers.contact();
    case "appointment":
      return answers.appointment();
    case "greeting":
      return answers.greeting();
    case "thanks":
      return answers.thanks();
    case "help":
    default:
      return answers.help();
  }
};

export class LocalProvider implements AssistantProvider {
  private context: AssistantContext = {};

  async respond(message: string, context: AssistantContext): Promise<AssistantReply> {
    await new Promise((resolve) => window.setTimeout(resolve, 540 + Math.random() * 260));
    const query = message.toLowerCase().trim();
    const memory = { ...this.context, ...context };

    const finish = (intent: Intent | null, reply: AssistantReply) => {
      this.context = { lastIntent: intent ?? memory.lastIntent };
      return reply;
    };

    if (/^(hi|hello|hey|good (morning|afternoon|evening))\b/.test(query)) {
      return finish("greeting", answers.greeting());
    }
    if (/^(thanks|thank you|thankyou|cheers|great|nice|perfect)\b/.test(query)) {
      return finish("thanks", answers.thanks());
    }
    if (/\b(help|what can you do|how does this work|options)\b/.test(query)) {
      return finish("help", answers.help());
    }

    if (
      (/\b(more|continue|tell me more|go on)\b/.test(query) && memory.lastIntent) ||
      /^(yes|sure|ok|okay)\b/.test(query)
    ) {
      const remembered = memory.lastIntent as Intent | undefined;
      if (remembered) return finish(remembered, replyFor(remembered));
    }

    if (hasAny(query, APPOINTMENT_WORDS)) {
      return finish("appointment", answers.appointment());
    }

    const wantsNavigation = /\b(take me|go to|navigate|show me|open|scroll|jump|where is)\b/.test(
      query,
    );
    if (wantsNavigation) {
      const target = NAV_TARGETS.find((entry) => hasAny(query, entry.keywords));
      if (target) {
        return finish(null, answers.navigate(target.topic, target.section));
      }
    }

    if (hasAny(query, ["about", "who is", "who are", "yourself", "background", "bio", "mind"])) {
      return finish("about", answers.about());
    }
    if (hasAny(query, ["skill", "skills", "stack", "technology", "technologies", "craft", "language"])) {
      return finish("skills", answers.skills());
    }
    if (
      hasAny(query, [
        "ai tool",
        "ai tools",
        "ai",
        "chatgpt",
        "claude",
        "gemini",
        "midjourney",
        "cursor",
        "copilot",
        "runway",
        "elevenlabs",
        "lab",
      ])
    ) {
      return finish("aiTools", answers.aiTools());
    }
    if (
      hasAny(query, [
        "project",
        "projects",
        "work",
        "gallery",
        "redeyes",
        "aether",
        "domainhostly",
        "sentriva",
        "film",
      ])
    ) {
      return finish("projects", answers.projects());
    }
    if (
      hasAny(query, [
        "contact",
        "email",
        "mail",
        "phone",
        "call",
        "github",
        "linkedin",
        "reach",
        "get in touch",
        "connect",
      ])
    ) {
      return finish("contact", answers.contact());
    }

    if (
      hasAny(
        query,
        UNKNOWN_WORDS.filter((word) => word !== "available" && word !== "availability"),
      ) ||
      /\b(are you|is asma) (available|free|open)\b/.test(query) ||
      hasAny(query, ["availability"])
    ) {
      return finish(null, answers.unknown());
    }

    return finish(null, answers.offTopic());
  }
}
