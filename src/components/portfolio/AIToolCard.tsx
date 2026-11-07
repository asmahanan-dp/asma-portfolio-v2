import type { CSSProperties } from "react";
import type { AITool } from "../../data/portfolioData";

/** Stable per-tool accent so every plate has its own identity in the universe. */
function hueFor(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) % 360;
  }
  return hash;
}

export default function AIToolCard({ tool }: { tool: AITool }) {
  const style = { "--tool-hue": hueFor(tool.name) } as CSSProperties;
  const initial = tool.name.replace(/[^A-Za-z]/g, "").charAt(0).toUpperCase();

  return (
    <li className="ap-tool-item" style={style}>
      <a
        className="ap-tool"
        href={tool.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${tool.name} official website`}
        data-cursor="VISIT"
      >
        <span className="ap-tool-num">TOOL / {String(tool.n).padStart(2, "0")}</span>

        <span className="ap-tool-plate" aria-hidden="true">
          <span>{initial}</span>
        </span>

        <span className="ap-tool-name">{tool.name}</span>
        <span className="ap-tool-purpose">{tool.purpose}</span>
        <span className="ap-tool-visit">Official site ↗</span>
      </a>
    </li>
  );
}
