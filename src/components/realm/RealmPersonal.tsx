import type { CSSProperties } from "react";
import { about, interests, profile } from "../../data/portfolio-content";
import SplitText from "./SplitText";
import "../../styles/realm/personal.css";

const glowStyle = { "--glow": "#c0855f2e", "--glow-x": "30%" } as CSSProperties;
const words = profile.tagline.split(".").filter((word) => word.trim());

export default function RealmPersonal() {
  return (
    <section className="realm-scene realm-personal" id="personal" aria-labelledby="realm-personal-title" style={glowStyle}>
      <div className="realm-scene__glow" />
      <div className="realm-personal__aside" aria-hidden="true">
        <span className="realm-personal__index">05</span>
        <span className="realm-mono">PERSONAL FRAME</span>
      </div>
      <div className="realm-personal__main">
        <header className="realm-personal__head" data-reveal>
          <p className="realm-kicker">SCENE 05 / PERSONAL</p>
          <h2 className="realm-h2" id="realm-personal-title" data-split-reveal>
            <SplitText text="A creative point of view." mode="words" />
          </h2>
        </header>

        <div className="realm-personal__grid">
          <div className="realm-personal__note" data-reveal>
            <span className="realm-mono">BASED IN</span>
            <strong>{profile.location}</strong>
            <p>{about.philosophy[0]}</p>
          </div>

          <div className="realm-personal__type" data-reveal>
            {words.map((word) => <span key={word}>{word.trim()}.</span>)}
            <small className="realm-mono">{profile.roleLines.join(" / ")}</small>
          </div>

          <div className="realm-personal__note" data-reveal>
            <span className="realm-mono">CURRENTLY EXPLORING</span>
            <ul>
              {interests.map((interest) => <li key={interest}>{interest}</li>)}
            </ul>
          </div>
        </div>

        <p className="realm-personal__closing realm-body" data-reveal>{about.philosophy[1]}</p>
      </div>
    </section>
  );
}
