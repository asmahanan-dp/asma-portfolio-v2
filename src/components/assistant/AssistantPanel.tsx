import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import AssistantRobot from "./AssistantRobot";
import type { RobotState } from "./AssistantRobot";
import AppointmentFlow from "./AppointmentFlow";
import { createAssistantProvider } from "../../lib/assistant/remoteProvider";
import { CONTACT_LINKS } from "../../lib/assistant/knowledge";
import { scrollToSection } from "../../lib/scroll";
import type { AssistantLink } from "../../lib/assistant/types";

type ChatMessage = {
  id: number;
  role: "assistant" | "user";
  text: string;
  links?: AssistantLink[];
};

const FIRST_MESSAGE =
  "Hi! I'm ASMA AI, Asma Hanan's personal portfolio assistant. I can help you explore her work, learn about her skills, and get in touch with her.";

const SUGGESTION_CHIPS = [
  "About Asma",
  "Skills",
  "AI tools",
  "Projects",
  "Contact details",
  "Request an appointment",
];

let messageId = 0;

function ContactRows({ links }: { links: AssistantLink[] }) {
  return (
    <ul className="assistant-links">
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
          >
            <span>{link.label}</span>
            <span>
              {link.value}
              {link.placeholder ? " · placeholder" : ""}
            </span>
            <span aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function AssistantPanel({
  open,
  mode,
  robotState,
  onClose,
  onModeChange,
  onStateChange,
}: {
  open: boolean;
  mode: "chat" | "appointment";
  robotState: RobotState;
  onClose: () => void;
  onModeChange: (mode: "chat" | "appointment") => void;
  onStateChange: (state: RobotState) => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const provider = useMemo(() => createAssistantProvider(), []);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: messageId++, role: "assistant", text: FIRST_MESSAGE },
  ]);
  const [chips, setChips] = useState<string[]>(SUGGESTION_CHIPS);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (open) {
      panel.style.visibility = "visible";
      panel.style.pointerEvents = "auto";
      if (reduce) {
        gsap.fromTo(panel, { opacity: 0 }, { opacity: 1, duration: 0.25 });
      } else {
        gsap.fromTo(
          panel,
          { opacity: 0, scale: 0.9, clipPath: "inset(82% 0 0 0 round 2px)" },
          {
            opacity: 1,
            scale: 1,
            clipPath: "inset(0% 0 0 0 round 2px)",
            duration: 0.5,
            ease: "expo.out",
            transformOrigin: "bottom right",
          },
        );
      }
      window.requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
    } else {
      if (reduce) {
        gsap.to(panel, {
          opacity: 0,
          duration: 0.2,
          onComplete: () => {
            panel.style.visibility = "hidden";
            panel.style.pointerEvents = "none";
          },
        });
      } else {
        gsap.to(panel, {
          opacity: 0,
          scale: 0.92,
          clipPath: "inset(88% 0 0 0 round 2px)",
          duration: 0.32,
          ease: "power2.inOut",
          transformOrigin: "bottom right",
          onComplete: () => {
            panel.style.visibility = "hidden";
            panel.style.pointerEvents = "none";
          },
        });
      }
    }

    return () => {
      gsap.killTweensOf(panel);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled]), input:not([disabled]):not([tabindex='-1']), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])",
        ),
      ).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroller.scrollTo({ top: scroller.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [messages, mode, busy]);

  const highlightSection = (id: string) => {
    scrollToSection(id);
    const section = document.getElementById(id);
    if (!section) return;
    section.classList.add("is-highlighted");
    window.setTimeout(() => section.classList.remove("is-highlighted"), 1600);
  };

  const respond = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || busy) return;

    setMessages((current) => [...current, { id: messageId++, role: "user", text: trimmed }]);
    setInput("");
    setBusy(true);
    onStateChange("thinking");

    try {
      const reply = await provider.respond(trimmed, {});
      setMessages((current) => [
        ...current,
        {
          id: messageId++,
          role: "assistant",
          text: reply.text,
          links: reply.links,
        },
      ]);
      if (reply.chips?.length) setChips(reply.chips);
      onStateChange("speaking");
      window.setTimeout(() => onStateChange("idle"), 1100);

      if (reply.action === "appointment") {
        onModeChange("appointment");
      }
      if (reply.scrollTo) {
        window.setTimeout(() => {
          highlightSection(reply.scrollTo as string);
          if (window.innerWidth < 900) onClose();
        }, 380);
      }
    } catch {
      setMessages((current) => [
        ...current,
        {
          id: messageId++,
          role: "assistant",
          text: "Something interrupted that answer. Asma's contact details are below, and the portfolio's local answers still work.",
          links: CONTACT_LINKS.slice(0, 2),
        },
      ]);
      onStateChange("error");
    } finally {
      setBusy(false);
    }
  };

  const handleChip = (chip: string) => {
    if (chip === "Request an appointment") {
      onModeChange("appointment");
      onStateChange("listening");
      return;
    }
    void respond(chip);
  };

  return (
    <div
      className={`assistant-panel ${open ? "is-open" : ""}`}
      ref={panelRef}
      id="asma-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby="asma-panel-title"
      aria-describedby="asma-panel-desc"
    >
      <span className="assistant-grab" aria-hidden="true" />

      <header className="assistant-head">
        <span className="assistant-avatar">
          <AssistantRobot state={robotState} compact />
        </span>
        <div>
          <h2 id="asma-panel-title">ASMA AI</h2>
          <p>Personal Portfolio Assistant</p>
        </div>
        <button type="button" className="assistant-close" onClick={onClose} aria-label="Close ASMA AI">
          <span aria-hidden="true">✕</span>
        </button>
      </header>

      <div className="assistant-scroll" ref={scrollRef} data-lenis-prevent>
        {mode === "appointment" ? (
          <AppointmentFlow
            onBackToChat={() => onModeChange("chat")}
            onStateChange={(state) => onStateChange(state)}
          />
        ) : (
          <>
            <div className="assistant-log" role="log" aria-live="polite" aria-relevant="additions">
              {messages.map((message) => (
                <div
                  className={`assistant-message is-${message.role}`}
                  key={message.id}
                >
                  <p>{message.text}</p>
                  {message.links ? <ContactRows links={message.links} /> : null}
                </div>
              ))}
              {busy ? (
                <p className="assistant-thinking" aria-label="ASMA AI is preparing a reply">
                  <i />
                  <i />
                  <i />
                </p>
              ) : null}
            </div>

            <div className="assistant-chips" aria-label="Suggested questions">
              {chips.map((chip) => (
                <button
                  type="button"
                  key={chip}
                  onClick={() => handleChip(chip)}
                  disabled={busy}
                >
                  {chip}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {mode === "chat" ? (
        <form
          className="assistant-composer"
          onSubmit={(event) => {
            event.preventDefault();
            void respond(input);
          }}
        >
          <label className="sr-only" htmlFor="asma-input">
            Ask ASMA AI a question
          </label>
          <input
            id="asma-input"
            ref={inputRef}
            type="text"
            value={input}
            maxLength={500}
            placeholder="Ask about Asma's work…"
            autoComplete="off"
            onChange={(event) => {
              setInput(event.target.value);
              if (event.target.value) onStateChange("listening");
            }}
            onFocus={() => onStateChange("listening")}
            onBlur={() => onStateChange("idle")}
          />
          <button type="submit" disabled={!input.trim() || busy} aria-label="Send message">
            <span aria-hidden="true">→</span>
          </button>
        </form>
      ) : null}

      <p className="assistant-foot" id="asma-panel-desc">
        Local assistant - answers come from this portfolio. Asma replies to requests personally.
      </p>
    </div>
  );
}
