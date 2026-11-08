import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import AssistantRobot from "./AssistantRobot";
import type { RobotState } from "./AssistantRobot";
import "./assistant.css";

const AssistantPanel = lazy(() => import("./AssistantPanel"));

const TIP_KEY = "asma-ai-tip-seen";

const tipSeen = () => {
  try {
    return window.sessionStorage.getItem(TIP_KEY) === "1";
  } catch {
    return false;
  }
};

const markTipSeen = () => {
  try {
    window.sessionStorage.setItem(TIP_KEY, "1");
  } catch {
    /* storage may be unavailable */
  }
};

export default function AsmaAI() {
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"chat" | "appointment">("chat");
  const [robotState, setRobotState] = useState<RobotState>("idle");
  const [tooltip, setTooltip] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef(false);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  const openPanel = useCallback((nextMode: "chat" | "appointment" = "chat") => {
    setLoaded(true);
    setMode(nextMode);
    setOpen(true);
    setTooltip(false);
    setRobotState(nextMode === "appointment" ? "listening" : "hover");
  }, []);

  const closePanel = useCallback(() => {
    setOpen(false);
    setRobotState("idle");
    window.setTimeout(() => launcherRef.current?.focus({ preventScroll: true }), 340);
  }, []);

  useEffect(() => {
    const onAppointment = () => openPanel("appointment");
    window.addEventListener("asma:open-appointment", onAppointment);
    return () => window.removeEventListener("asma:open-appointment", onAppointment);
  }, [openPanel]);

  useEffect(() => {
    if (tipSeen() || openRef.current) return;
    const timer = window.setTimeout(() => {
      if (openRef.current) return;
      setTooltip(true);
      markTipSeen();
    }, 8000);
    return () => window.clearTimeout(timer);
  }, []);

  const onPointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 4;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 3;
    event.currentTarget.style.setProperty("--eye-x", `${x.toFixed(2)}px`);
    event.currentTarget.style.setProperty("--eye-y", `${y.toFixed(2)}px`);
    if (!open) setRobotState((state) => (state === "idle" ? "hover" : state));
  };

  const onPointerLeave = (event: ReactPointerEvent<HTMLButtonElement>) => {
    event.currentTarget.style.setProperty("--eye-x", "0px");
    event.currentTarget.style.setProperty("--eye-y", "0px");
    if (!open) setRobotState("idle");
  };

  return (
    <div className="assistant-root">
      {tooltip ? (
        <div className="assistant-tip" role="status">
          <button type="button" className="assistant-tip-open" onClick={() => openPanel("chat")}>
            Ask me anything about Asma
          </button>
          <button
            type="button"
            className="assistant-tip-close"
            aria-label="Dismiss assistant message"
            onClick={() => setTooltip(false)}
          >
            ✕
          </button>
        </div>
      ) : null}

      <button
        ref={launcherRef}
        type="button"
        className={`assistant-launcher ${open ? "is-hidden" : ""}`}
        aria-label="Open ASMA AI, Asma Hanan's personal portfolio assistant"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="asma-panel"
        onClick={() => openPanel("chat")}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        onFocus={() => {
          if (!open) setRobotState("hover");
        }}
        onBlur={() => {
          if (!open) setRobotState("idle");
        }}
      >
        <AssistantRobot state={robotState} />
        <span className="assistant-status" aria-hidden="true">
          <i /> ASK ASMA AI
        </span>
      </button>

      {loaded ? (
        <Suspense fallback={null}>
          <AssistantPanel
            open={open}
            mode={mode}
            robotState={robotState}
            onClose={closePanel}
            onModeChange={(nextMode) => {
              setMode(nextMode);
              if (nextMode === "appointment") setRobotState("listening");
            }}
            onStateChange={setRobotState}
          />
        </Suspense>
      ) : null}
    </div>
  );
}
