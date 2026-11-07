import { useEffect, useId, useRef, useState } from "react";
import { AI_TOOL_GROUPS, SKILL_GROUPS } from "../../data/portfolioData";
import { PROJECTS } from "../../data/realmContent";
import {
  GUIDE_GREETING,
  GUIDE_PROMPTS,
  answerRealmGuide,
} from "../../lib/realmGuide";

type Message = {
  id: number;
  role: "guide" | "user";
  text: string;
};

const SKILL_COUNT = SKILL_GROUPS.reduce(
  (count, group) => count + group.skills.length,
  0
);
const TOOL_COUNT = AI_TOOL_GROUPS.reduce(
  (count, group) => count + group.tools.length,
  0
);

/**
 * A local, deterministic guide. It answers from the portfolio's own data,
 * never calls the network and never invents a fact.
 */
export default function RealmGuide() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: "guide", text: GUIDE_GREETING },
  ]);

  const nextId = useRef(1);
  const timerRef = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const inputId = useId();

  const clearTimer = () => {
    if (timerRef.current === null) return;
    window.clearTimeout(timerRef.current);
    timerRef.current = null;
  };

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const log = logRef.current;
    if (!log) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    log.scrollTo({ top: log.scrollHeight, behavior: reduced ? "auto" : "smooth" });
  }, [messages, thinking]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => clearTimer, []);

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || thinking) return;

    const answer = answerRealmGuide(text);
    const user: Message = { id: nextId.current++, role: "user", text };
    setMessages((previous) => [...previous, user]);
    setInput("");
    setThinking(true);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    clearTimer();
    timerRef.current = window.setTimeout(
      () => {
        setMessages((previous) => [
          ...previous,
          { id: nextId.current++, role: "guide", text: answer },
        ]);
        setThinking(false);
        timerRef.current = null;
      },
      reduced ? 0 : 300
    );
  };

  const reset = () => {
    clearTimer();
    setThinking(false);
    setMessages([{ id: 0, role: "guide", text: GUIDE_GREETING }]);
    setInput("");
    inputRef.current?.focus();
  };

  return (
    <>
      <button
        type="button"
        className={`guide-toggle${open ? " is-open" : ""}`}
        aria-expanded={open}
        aria-controls="realm-guide-panel"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="guide-toggle-mark" aria-hidden="true">
          ✦
        </span>
        {open ? "CLOSE GUIDE" : "REALM GUIDE"}
      </button>

      <aside
        className={`realm-guide${open ? " is-open" : ""}`}
        id="realm-guide-panel"
        aria-label="Realm Guide local chat"
        aria-hidden={!open}
      >
        <header className="guide-head">
          <div>
            <span className="guide-kicker">LOCAL / NO NETWORK</span>
            <h2 className="guide-title">REALM GUIDE</h2>
          </div>
          <div className="guide-head-right">
            <button
              type="button"
              className="guide-reset"
              onClick={reset}
              aria-label="Clear the conversation"
            >
              CLEAR
            </button>
            <button
              type="button"
              className="guide-close"
              onClick={() => setOpen(false)}
              aria-label="Close Realm Guide"
            >
              CLOSE ×
            </button>
          </div>
        </header>

        <p className="guide-stats" aria-label="Portfolio contents">
          <span>{SKILL_COUNT} SKILLS</span>
          <span>{TOOL_COUNT} TOOLS</span>
          <span>{PROJECTS.length} PROJECTS</span>
        </p>

        <div
          className="guide-log"
          ref={logRef}
          role="log"
          aria-live="polite"
          aria-busy={thinking}
        >
          <ul className="guide-messages">
            {messages.map((message) => (
              <li className={`guide-message is-${message.role}`} key={message.id}>
                <span className="guide-role">
                  {message.role === "guide" ? "REALM GUIDE" : "YOU"}
                </span>
                <p>{message.text}</p>
              </li>
            ))}
            {thinking && (
              <li className="guide-message is-guide is-thinking">
                <span className="guide-role">REALM GUIDE</span>
                <span className="guide-thinking" aria-label="Reading the realm">
                  <i />
                  <i />
                  <i />
                </span>
              </li>
            )}
          </ul>
        </div>

        <div className="guide-prompts" aria-label="Suggested questions">
          {GUIDE_PROMPTS.map((prompt) => (
            <button key={prompt} type="button" onClick={() => send(prompt)}>
              {prompt}
            </button>
          ))}
        </div>

        <form
          className="guide-form"
          onSubmit={(event) => {
            event.preventDefault();
            send(input);
          }}
        >
          <label className="sr-only" htmlFor={inputId}>
            Ask the Realm Guide
          </label>
          <input
            id={inputId}
            ref={inputRef}
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about skills, tools, projects, contact…"
            autoComplete="off"
            spellCheck={false}
          />
          <button type="submit" disabled={thinking}>
            SEND ↗
          </button>
        </form>
      </aside>
    </>
  );
}
