import { isAssistantSection } from "../data/assistant-knowledge.ts";
import { getGuidedReply } from "./realmGuide.ts";
import type { GuidedContext } from "./realmGuide.ts";
export type ClientTurn = { role: "user" | "assistant"; content: string };
// The static site makes NO probe or API call while this explicit public flag is off.
export const REAL_ASSISTANT_ENABLED = import.meta.env?.PUBLIC_ASSISTANT_ENABLED === "true";
export async function getAssistantReply(input: string, context: GuidedContext, history: ClientTurn[], enabled = REAL_ASSISTANT_ENABLED, transport: typeof fetch = fetch) {
  const guided = getGuidedReply(input, context);
  if (!enabled) return { ...guided, mode: "guided" as const };
  try {
    const response = await transport("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ input, history: history.slice(-8).map(turn => ({ ...turn, content: turn.content.slice(0, 1_200) })) }), signal: AbortSignal.timeout(16_000) });
    if (!response.ok) throw new Error("Endpoint unavailable");
    const reply: unknown = await response.json();
    if (!reply || typeof reply !== "object" || !("text" in reply) || typeof reply.text !== "string" || !reply.text.trim() || reply.text.length > 4_000) throw new Error("Invalid reply");
    const action = "scrollTo" in reply ? reply.scrollTo : undefined;
    return { text: reply.text, context: guided.context, ...(isAssistantSection(action) ? { scrollTo: action } : {}), mode: "ai" as const };
  } catch { return { ...guided, mode: "guided" as const }; }
}
