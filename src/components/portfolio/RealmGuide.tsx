import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { gsap } from "../../lib/gsap";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { GUIDE_GREETING, GUIDE_PROMPTS } from "../../lib/realmGuide";
import { getAssistantReply, REAL_ASSISTANT_ENABLED } from "../../lib/assistantClient";
import type { GuidedContext } from "../../lib/realmGuide";
import type { AssistantSection } from "../../data/assistant-knowledge";
import "../../styles/cinematic/assistant.css";

type Message = { id: number; role: "assistant" | "user"; text: string; scrollTo?: AssistantSection; mode?: "guided" | "ai" };
const INITIAL: Message = { id: 0, role: "assistant", text: GUIDE_GREETING };
function Greeting({ text, animate }: { text: string; animate: boolean }) {
  const [length, setLength] = useState(() => animate ? 0 : text.length);
  useEffect(() => {
    if (!animate) return;
    const timer = window.setInterval(() => setLength(previous => {
      if (previous >= text.length) window.clearInterval(timer);
      return Math.min(text.length, previous + 4);
    }), 20);
    return () => window.clearInterval(timer);
  }, [animate, text]);
  return <><span className="director-assistant-sr">{text}</span><span aria-hidden="true">{animate ? text.slice(0, length) : text}</span></>;
}

export default function RealmGuide() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([INITIAL]);
  const [pending, setPending] = useState(false);
  const reduced = useReducedMotion();
  const launcher = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const context = useRef<GuidedContext>({});
  const nextId = useRef(1);
  const mounted = useRef(true);

  useEffect(() => {
    if (reduced || !launcher.current) return;
    const tween = gsap.to(launcher.current, { opacity: .78, duration: 2, repeat: -1, yoyo: true, ease: "sine.inOut" });
    const visibility = () => document.hidden ? tween.pause() : tween.resume();
    document.addEventListener("visibilitychange", visibility);
    return () => { document.removeEventListener("visibilitychange", visibility); tween.revert(); };
  }, [reduced]);
  useEffect(() => {
    if (!open) return;
    const returnTarget = launcher.current;
    field.current?.focus();
    const animation = reduced ? null : gsap.fromTo(panel.current, { opacity: 0, scale: .96, y: 12 }, { opacity: 1, scale: 1, y: 0, duration: .45, ease: "power3.out" });
    return () => { animation?.revert(); returnTarget?.focus(); };
  }, [open, reduced]);
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight, behavior: reduced ? "auto" : "smooth" }); }, [messages, pending, open, reduced]);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);

  const send = async (raw: string) => {
    const text = raw.trim().slice(0, 600);
    if (!text || pending) return;
    const user: Message = { id: nextId.current++, role: "user", text };
    setMessages(previous => [...previous.slice(-10), user]);
    setInput(""); setPending(true);
    const history = messages.filter(message => message.id !== 0).map(message => ({ role: message.role, content: message.text }));
    const reply = await getAssistantReply(text, context.current, history);
    if (!mounted.current) return;
    context.current = reply.context;
    setMessages(previous => [...previous, { id: nextId.current++, role: "assistant", text: reply.text, scrollTo: reply.scrollTo, mode: reply.mode }]);
    setPending(false);
  };
  const submit = (event: { preventDefault(): void }) => { event.preventDefault(); send(input); };
  const trapFocus = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") { event.preventDefault(); setOpen(false); return; }
    if (event.key !== "Tab" || !panel.current) return;
    const items = Array.from(panel.current.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], input:not(:disabled), [tabindex="0"]'));
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
  };
  return <>
    <button ref={launcher} type="button" className="director-assistant-launcher" aria-expanded={open} aria-controls="asma-assistant" onClick={() => setOpen(value => !value)}><span aria-hidden="true">A /</span><span>{open ? "CLOSE ASSISTANT" : "ASK ASMA’S ASSISTANT"}<small>{REAL_ASSISTANT_ENABLED ? "AI + GUIDED" : "GUIDED MODE"}</small></span></button>
    {open && <>
      <button className="director-assistant-backdrop" type="button" tabIndex={-1} onClick={() => setOpen(false)} aria-label="Close assistant" />
      <div ref={panel} id="asma-assistant" className="director-assistant-panel" role="dialog" aria-modal="true" aria-labelledby="asma-assistant-title" onKeyDown={trapFocus} data-lenis-prevent>
        <header><div><span className="director-kicker">{REAL_ASSISTANT_ENABLED ? "PORTFOLIO ASSISTANT · AI + GUIDED" : "GUIDED ASSISTANT · LOCAL"}</span><h2 id="asma-assistant-title">Ask Asma’s<br /><em>assistant.</em></h2></div><button type="button" onClick={() => setOpen(false)} aria-label="Close assistant">×</button></header>
        <p className="director-assistant-mode">{REAL_ASSISTANT_ENABLED ? "AI connection requested. Guided answers are used when unavailable; each reply is labelled." : "Answers from this portfolio. No AI service is connected."}</p>
        <div ref={log} className="director-assistant-log" role="log" aria-live="polite" aria-busy={pending}>
          {messages.map(message => <div className={`director-assistant-message is-${message.role}`} key={message.id}><span>{message.role === "assistant" ? `ASSISTANT / ${message.mode === "ai" ? "AI" : "GUIDED"}` : "YOU"}</span><p>{message.id === 0 ? <Greeting text={message.text} animate={!reduced} /> : message.text}</p>{message.scrollTo && <a href={`#${message.scrollTo}`} onClick={() => setOpen(false)}>GO TO {message.scrollTo.replace("-", " ").toUpperCase()} ↗</a>}</div>)}
          {pending && <p className="director-assistant-pending" role="status">Looking through the portfolio…</p>}
        </div>
        <div className="director-assistant-prompts" aria-label="Suggested questions">{GUIDE_PROMPTS.map(prompt => <button type="button" key={prompt} disabled={pending} onClick={() => send(prompt)}>{prompt}</button>)}</div>
        <form onSubmit={submit}><label className="director-assistant-sr" htmlFor="asma-assistant-input">Ask about Asma’s portfolio</label><input ref={field} id="asma-assistant-input" value={input} onChange={event => setInput(event.target.value)} maxLength={600} placeholder="Ask about projects, skills, interests…" autoComplete="off" /><button type="submit" disabled={pending || !input.trim()} aria-label="Send question">↑</button></form>
      </div>
    </>}
  </>;
}
