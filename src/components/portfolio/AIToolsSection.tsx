import { useEffect } from "react";
import RealmCanvas from "./RealmCanvas";
import AIToolCategory from "./AIToolCategory";
import { Lines } from "./TextParts";
import { AI_TOOL_GROUPS, AI_TOOLS_SUBTITLE } from "../../data/portfolioData";

const TOTAL_TOOLS = AI_TOOL_GROUPS.reduce(
  (count, group) => count + group.tools.length,
  0
);

export default function AIToolsSection() {
  useEffect(() => {
    if (import.meta.env.DEV && TOTAL_TOOLS !== 35) {
      console.warn(`Realm AI tools: expected 35, found ${TOTAL_TOOLS}.`);
    }
  }, []);

  return (
    <section
      className="ai-tools-section"
      id="ai-tools"
      data-total-tools={TOTAL_TOOLS}
    >
      <div className="ap-block ap-tools-intro">
        <RealmCanvas variant="stream" />
        <p className="section-label reveal">03 / AI TOOLS</p>
        <p className="ap-tools-kicker reveal">UNIVERSE / II · The tool monoliths</p>
        <h2 className="split-heading">
          <Lines
            lines={[{ text: "35 TOOLS." }, { text: "INFINITE POSSIBILITIES.", accent: true }]}
          />
        </h2>
        <p className="ap-tools-sub reveal">{AI_TOOLS_SUBTITLE}</p>
        <p className="ap-tools-count reveal">
          <span>{TOTAL_TOOLS}</span> tools / 04 strips / one horizontal field
        </p>
      </div>

      {AI_TOOL_GROUPS.map((group, i) => (
        <AIToolCategory key={group.title} group={group} index={i} />
      ))}

      <p className="ap-tools-note">
        Plates are neutral identifiers, not official logos. Every card opens the
        tool&apos;s official site.
      </p>
    </section>
  );
}
