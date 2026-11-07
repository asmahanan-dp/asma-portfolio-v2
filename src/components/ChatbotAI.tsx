/**
 * Legacy chatbot entry point.
 *
 * The production Astro entry mounts `RealmExperience` → `Portfolio`, which
 * renders the fully local `RealmGuide`. This shim only exists because the
 * frozen legacy `App.tsx` still imports `ChatbotAI`; rendering a second chat
 * surface there would duplicate the guide, so the shim stays empty.
 */
export default function ChatbotAI() {
  return null;
}
