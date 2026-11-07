/**
 * Two massive gold-and-black palace doors that replace the old circular portal.
 * They are opened by useHeroOpening.
 */
export default function PalaceGates() {
  return (
    <div className="palace-gates" aria-hidden="true">
      <div className="gate-door gate-door-left">
        <GatePattern />
        <span className="gate-rail gate-rail-left" />
      </div>
      <div className="gate-door gate-door-right">
        <GatePattern mirrored />
        <span className="gate-rail gate-rail-right" />
      </div>
      <span className="gate-seam" />
      <span className="gate-beam" />
      <span className="gate-flash" />
      <span className="gate-label">THE PALACE GATES</span>
    </div>
  );
}

function GatePattern({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <svg
      className={`gate-pattern${mirrored ? " is-mirrored" : ""}`}
      viewBox="0 0 600 1000"
      preserveAspectRatio="xMidYMid slice"
      role="presentation"
    >
      <g fill="none" stroke="#e4c689">
        <g opacity="0.6">
          <path d="M 60 1000 L 60 80 L 540 80 L 540 1000" strokeWidth="1" />
          <path d="M 90 1000 L 90 132 L 510 132 L 510 1000" strokeWidth="1" opacity="0.6" />
          <path d="M 120 1000 L 120 176 L 480 176 L 480 1000" strokeWidth="1" opacity="0.35" />
          <path d="M 60 80 L 540 80" strokeWidth="2" opacity="0.8" />
        </g>
        <g opacity="0.42">
          <path d="M 180 1000 L 180 300 L 420 300 L 420 1000" strokeWidth="1" />
          <path d="M 210 1000 L 210 336 L 390 336 L 390 1000" strokeWidth="1" opacity="0.8" />
          <path d="M 180 300 L 300 210 L 420 300" strokeWidth="1" />
          <path d="M 210 336 L 300 264 L 390 336" strokeWidth="1" opacity="0.8" />
          <path d="M 240 1000 L 240 400 L 360 400 L 360 1000" strokeWidth="1" opacity="0.55" />
        </g>
        <g opacity="0.28">
          <path d="M 60 560 L 540 560 M 60 572 L 540 572" />
          <path d="M 60 720 L 540 720 M 60 732 L 540 732" />
          <path d="M 60 880 L 540 880 M 60 892 L 540 892" />
          <path d="M 150 80 L 150 1000 M 450 80 L 450 1000" />
        </g>
        <g opacity="0.2">
          <path d="M 300 132 L 300 300" />
          <path d="M 270 1000 L 270 940 L 330 940 L 330 1000" />
          <path d="M 270 940 L 300 900 L 330 940" />
        </g>
      </g>
    </svg>
  );
}
