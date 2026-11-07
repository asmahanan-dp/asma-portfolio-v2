/** Server-only limits. These bound cost, memory and untrusted conversation data. */
export const ASSISTANT_LIMITS = { bodyBytes: 16_384, inputChars: 600, historyTurns: 8, historyChars: 1_200, outputChars: 4_000, outputTokens: 384, timeoutMs: 15_000 } as const;
export type AssistantTurn = { role: "user" | "assistant"; content: string };
export type AssistantInput = { input: string; history: AssistantTurn[] };
export function validateAssistantInput(value: unknown): AssistantInput | null {
  if (!value || typeof value !== "object") return null;
  const { input, history = [] } = value as Record<string, unknown>;
  if (typeof input !== "string" || !input.trim() || input.length > ASSISTANT_LIMITS.inputChars || !Array.isArray(history) || history.length > ASSISTANT_LIMITS.historyTurns) return null;
  const turns: AssistantTurn[] = [];
  for (const turn of history) {
    if (!turn || typeof turn !== "object" || !["user", "assistant"].includes(turn.role) || typeof turn.content !== "string" || turn.content.length > ASSISTANT_LIMITS.historyChars) return null;
    turns.push({ role: turn.role, content: turn.content });
  }
  return { input: input.trim(), history: turns };
}
export async function readLimitedJson(request: Pick<Request, "body">): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("Missing body");
  const chunks: Uint8Array[] = []; let size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > ASSISTANT_LIMITS.bodyBytes) { await reader.cancel(); throw new Error("Body too large"); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(size); let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  return JSON.parse(new TextDecoder().decode(bytes));
}

/** DEVELOPMENT ONLY: serverless instances do not share this counter. */
export function createDevelopmentLimiter(now: () => number = Date.now) {
  const clients = new Map<string, { count: number; resetAt: number }>();
  return (key: string) => {
    const time = now();
    for (const [client, bucket] of clients) if (bucket.resetAt <= time) clients.delete(client);
    if (clients.size >= 1_000 && !clients.has(key)) return false;
    const bucket = clients.get(key) ?? { count: 0, resetAt: time + 15 * 60_000 };
    clients.set(key, bucket); return ++bucket.count <= 12;
  };
}
