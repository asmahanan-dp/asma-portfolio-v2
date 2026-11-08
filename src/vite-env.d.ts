/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * Optional assistant endpoint. Receives POST { message, context } and should
   * return { text, links?, chips?, scrollTo?, action? }. Leave empty to use the
   * local, data-backed provider.
   */
  readonly PUBLIC_ASSISTANT_ENDPOINT?: string;
  /**
   * Optional appointment endpoint. Receives POST with the appointment draft.
   * Leave empty to prepare a mailto request instead. A response can only be
   * treated as "confirmed" when it returns JSON { status: "confirmed" }.
   */
  readonly PUBLIC_APPOINTMENT_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
