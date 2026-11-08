import { LocalProvider } from "./localProvider";
import type { AssistantContext, AssistantProvider, AssistantReply } from "./types";

type RemotePayload = {
  text?: unknown;
  links?: unknown;
  chips?: unknown;
  scrollTo?: unknown;
  action?: unknown;
};

/**
 * Optional remote provider. It is only used when PUBLIC_ASSISTANT_ENDPOINT is
 * configured and the endpoint returns a { text } JSON response. If anything
 * fails, the local, data-backed answers remain the source of truth.
 */
export class RemoteProvider implements AssistantProvider {
  constructor(
    private endpoint: string,
    private fallback: AssistantProvider = new LocalProvider(),
  ) {}

  async respond(message: string, context: AssistantContext): Promise<AssistantReply> {
    try {
      const response = await fetch(this.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, context }),
      });
      if (!response.ok) throw new Error(`Assistant endpoint returned ${response.status}`);
      const payload = (await response.json()) as RemotePayload;
      if (typeof payload.text !== "string" || !payload.text.trim()) {
        throw new Error("Assistant endpoint returned no text");
      }
      return {
        text: payload.text,
        links: Array.isArray(payload.links) ? (payload.links as AssistantReply["links"]) : undefined,
        chips: Array.isArray(payload.chips) ? (payload.chips as string[]) : undefined,
        scrollTo: typeof payload.scrollTo === "string" ? payload.scrollTo : undefined,
        action: payload.action === "appointment" ? "appointment" : undefined,
      };
    } catch (error) {
      console.warn("[ASMA AI] Remote assistant unavailable, using local knowledge.", error);
      return this.fallback.respond(message, context);
    }
  }
}

export function createAssistantProvider(): AssistantProvider {
  const endpoint = import.meta.env.PUBLIC_ASSISTANT_ENDPOINT?.trim();
  const local = new LocalProvider();
  return endpoint ? new RemoteProvider(endpoint, local) : local;
}
