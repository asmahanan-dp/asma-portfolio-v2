export type RobotState = "idle" | "hover" | "listening" | "thinking" | "speaking" | "error";

export default function AssistantRobot({
  state = "idle",
  className = "",
  compact = false,
}: {
  state?: RobotState;
  className?: string;
  compact?: boolean;
}) {
  return (
    <span
      className={`robot ${compact ? "is-compact" : ""} ${className}`.trim()}
      data-state={state}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="robot-svg" focusable="false">
        <line className="robot-antenna" x1="32" y1="6" x2="32" y2="14" />
        <circle className="robot-antenna-dot" cx="32" cy="5" r="2.2" />
        <rect className="robot-head" x="12" y="14" width="40" height="29" rx="12" />
        <rect className="robot-visor" x="16" y="18" width="32" height="21" rx="9" />
        <g className="robot-eyes">
          <rect className="robot-eye" x="23" y="24" width="6" height="10" rx="3" />
          <rect className="robot-eye" x="35" y="24" width="6" height="10" rx="3" />
        </g>
        <path className="robot-neck" d="M28 43h8v4h-8z" />
        <path className="robot-shoulder" d="M17 54h30" />
        <path className="robot-shoulder-tick" d="M22 50v4M42 50v4" />
      </svg>
      {!compact ? <span className="robot-label">ASMA AI</span> : null}
    </span>
  );
}
