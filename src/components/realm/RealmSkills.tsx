import { useState } from "react";
import type { CSSProperties } from "react";
import { aiTools, skillGroups } from "../../data/portfolio-content";
import SplitText from "./SplitText";
import "../../styles/realm/skills.css";

const glowStyle = { "--glow": "#3752b03d", "--glow-x": "34%" } as CSSProperties;

export default function RealmSkills() {
  const [active, setActive] = useState(0);
  const group = skillGroups[active] ?? skillGroups[0];

  return (
    <section className="realm-scene realm-skills" id="skills" aria-labelledby="realm-skills-title" style={glowStyle}>
      <div className="realm-scene__glow" />
      <div className="realm-skills__plate" aria-hidden="true" style={{ "--plate-shift": `${active * 26}%` } as CSSProperties}>
        <span />
      </div>

      <header className="realm-skills__head" data-reveal>
        <p className="realm-kicker">SCENE 04 / SKILLS &amp; AI TOOLS</p>
        <h2 className="realm-h2" id="realm-skills-title" data-split-reveal>
          <SplitText text="Disciplines in motion." mode="words" />
        </h2>
      </header>

      <div className="realm-skills__layout">
        <div className="realm-skills__words" role="group" aria-label="Disciplines">
          {skillGroups.map((item, index) => (
            <button
              type="button"
              key={item.id}
              id={`skill-word-${index}`}
              className={index === active ? "is-active" : ""}
              aria-expanded={index === active}
              aria-controls="skill-panel"
              onPointerEnter={(event) => { if (event.pointerType === "mouse") setActive(index); }}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
            >
              <span className="realm-skills__word-index realm-mono">{String(index + 1).padStart(2, "0")}</span>
              <span className="realm-skills__word">{item.label}</span>
              <span className="realm-skills__count realm-mono">{item.tools.length}</span>
            </button>
          ))}
        </div>

        <div className="realm-skills__panel" id="skill-panel" role="region" aria-labelledby={`skill-word-${active}`}>
          <p className="realm-mono realm-skills__panel-title">{group.fullTitle}</p>
          <p className="realm-body">{group.summary}</p>
          <ul className="realm-skills__tools">
            {group.tools.map((tool) => <li key={tool}>{tool}</li>)}
          </ul>
        </div>
      </div>

      <div className="realm-skills__ai" id="ai-tools" aria-labelledby="realm-ai-title">
        <header className="realm-skills__ai-head" data-reveal>
          <p className="realm-kicker">SCENE 04B / AI TOOLS</p>
          <h3 className="realm-skills__ai-title" id="realm-ai-title">{aiTools.title}</h3>
          <p className="realm-body">{aiTools.subtitle}</p>
        </header>
        <div className="realm-skills__ai-groups" data-reveal-group>
          {aiTools.groups.map((toolGroup) => (
            <article key={toolGroup.title} data-reveal-item>
              <h4 className="realm-mono">{toolGroup.title}</h4>
              <ul>
                {toolGroup.tools.map((tool) => (
                  <li key={tool} title={aiTools.purposes[tool as keyof typeof aiTools.purposes]}>{tool}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
