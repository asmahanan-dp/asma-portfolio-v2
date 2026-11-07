/**
 * The palace hall, drawn with inline SVG architecture.
 * Columns, cusped arches, tall windows and a marble floor are split into three
 * depth groups so the pointer can move them at different speeds.
 * No round shapes, rings or round glows are used.
 */
export default function PalaceLayers() {
  return (
    <div className="palace-layers" aria-hidden="true">
      {/* far depth: window bays and the vault */}
      <div className="palace-depth palace-depth-far" data-depth="10">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="presentation">
          <g fill="none" stroke="#d8c5a2" strokeWidth="1">
            <path d="M 250 900 L 250 330 Q 250 210 390 176 L 800 84 L 1210 176 Q 1350 210 1350 330 L 1350 900" opacity="0.28" />
            <path d="M 300 900 L 300 350 Q 300 236 420 206 L 800 130 L 1180 206 Q 1300 236 1300 350 L 1300 900" opacity="0.18" />
            <path d="M 390 900 L 390 372 L 470 344 L 550 372 L 550 900" opacity="0.12" />
            <path d="M 1050 900 L 1050 372 L 1130 344 L 1210 372 L 1210 900" opacity="0.12" />
            <path d="M 620 900 L 620 394 L 690 370 L 760 394 L 760 900" opacity="0.1" />
            <path d="M 840 900 L 840 394 L 910 370 L 980 394 L 980 900" opacity="0.1" />
            <path d="M 800 84 L 800 370" opacity="0.14" />
            <path d="M 160 132 L 160 900 M 1440 132 L 1440 900" opacity="0.1" />
            <path d="M 198 196 L 198 900 M 1402 196 L 1402 900" opacity="0.08" />
          </g>
          {/* tall window light panels */}
          <g fill="#fff6df" opacity="0.05">
            <polygon points="180,190 300,210 300,640 180,600" />
            <polygon points="1300,210 1420,190 1420,600 1300,640" />
          </g>
        </svg>
      </div>

      {/* middle depth: columns with capitals and bases */}
      <div className="palace-depth palace-depth-mid" data-depth="22">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="presentation">
          <g fill="none" stroke="#e4c689">
            <g opacity="0.28">
              <path d="M 84 900 L 84 250 L 140 250 L 140 900" />
              <path d="M 72 250 L 72 228 L 152 228 L 152 250" />
              <path d="M 66 900 L 66 872 L 158 872 L 158 900" />
              <path d="M 96 286 L 96 846 M 128 286 L 128 846" opacity="0.45" />
              <path d="M 60 228 L 60 196 L 164 196 L 164 228" opacity="0.55" />
            </g>
            <g opacity="0.28">
              <path d="M 1460 900 L 1460 250 L 1516 250 L 1516 900" />
              <path d="M 1448 250 L 1448 228 L 1528 228 L 1528 250" />
              <path d="M 1442 900 L 1442 872 L 1534 872 L 1534 900" />
              <path d="M 1472 286 L 1472 846 M 1504 286 L 1504 846" opacity="0.45" />
              <path d="M 1436 228 L 1436 196 L 1540 196 L 1540 228" opacity="0.55" />
            </g>
            <g opacity="0.14">
              <path d="M 218 900 L 218 310 L 254 310 L 254 900" />
              <path d="M 207 310 L 207 292 L 265 292 L 265 310" />
              <path d="M 1346 900 L 1346 310 L 1382 310 L 1382 900" />
              <path d="M 1335 310 L 1335 292 L 1393 292 L 1393 310" />
            </g>
          </g>
        </svg>
      </div>

      {/* near depth: marble floor and gold rails */}
      <div className="palace-depth palace-depth-near" data-depth="38">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="presentation">
          <g fill="none" stroke="#d8c5a2">
            <g opacity="0.18">
              <path d="M 0 620 L 1600 620" />
              <path d="M 0 690 L 1600 690" />
              <path d="M 0 790 L 1600 790" />
              <path d="M 800 540 L 0 900 M 800 540 L 1600 900" />
              <path d="M 800 540 L 260 900 M 800 540 L 540 900 M 800 540 L 1060 900 M 800 540 L 1340 900" />
              <path d="M 0 540 L 1600 540" opacity="0.5" />
            </g>
            <g opacity="0.24">
              <path d="M 0 540 L 1600 540" />
              <path d="M 0 552 L 1600 552" />
              <path d="M 760 540 L 760 552 M 840 540 L 840 552" />
            </g>
          </g>
          {/* polished floor reflection, a flat gradient plane only */}
          <polygon points="0,900 1600,900 1600,700 0,700" fill="#d8c5a2" opacity="0.018" />
        </svg>
      </div>

      {/* straight light shafts with polygon clipping — no circular glows */}
      <span className="palace-shaft palace-shaft-a" />
      <span className="palace-shaft palace-shaft-b" />
      <span className="palace-shaft palace-shaft-c" />
      <span className="palace-shaft palace-shaft-d" />
      <span className="palace-floor-glow" />
    </div>
  );
}
