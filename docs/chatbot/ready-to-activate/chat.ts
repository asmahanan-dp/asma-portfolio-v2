/** NOT AN ACTIVE ROUTE. See ../ACTIVATE.md before copying to src/pages/api/chat.ts.
 * After copying, change ../../../src/lib/ imports to ../../lib/.
 */
import type { APIRoute } from "astro";
import { createDevelopmentLimiter, readLimitedJson, validateAssistantInput } from "../../../src/lib/server/assistantLimits";
import { requestAssistantReply } from "../../../src/lib/server/assistantProvider";
export const prerender = false;
const developmentLimit = createDevelopmentLimiter();
const json = (status: number, value: object) => new Response(JSON.stringify(value), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

// TODO(host): replace with the chosen host's SHARED rate limit. Fail closed until wired.
async function productionRateLimit(): Promise<boolean> { return false; }

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const env = import.meta.env;
  if (env.ASSISTANT_ENABLED !== "true") return json(503, { error: "Guided mode available" });
  if (request.headers.get("origin") !== new URL(request.url).origin || !request.headers.get("content-type")?.startsWith("application/json")) return json(403, { error: "Request not allowed" });
  const allowed = env.DEV ? developmentLimit(clientAddress) : await productionRateLimit();
  if (!allowed) return json(429, { error: "Please use guided mode or try later" });
  try {
    const input = validateAssistantInput(await readLimitedJson(request));
    if (!input) return json(400, { error: "Invalid question or history" });
    const { ASSISTANT_API_URL: apiUrl, ASSISTANT_API_KEY: apiKey, ASSISTANT_MODEL: model } = env;
    if (!apiUrl || !apiKey || !model) return json(503, { error: "Guided mode available" });
    return json(200, await requestAssistantReply(input, { apiUrl, apiKey, model }));
  } catch { return json(503, { error: "Assistant unavailable; guided mode is available" }); }
};
