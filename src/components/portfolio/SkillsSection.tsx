import FloatingSkillsScene from "./FloatingSkillsScene";
import { Lines } from "./TextParts";

export default function SkillsSection() {
  return (
    <section className="ap-block skills-section" id="skills">
      <div className="ap-head">
        <p className="section-label reveal">02 / SKILLS</p>
        <p className="ap-tools-kicker reveal">UNIVERSE / II · THE SKILL FIELD</p>
        <h2 className="split-heading">
          <Lines lines={[{ text: "THE TECHNICAL" }, { text: "SPACE.", accent: true }]} />
        </h2>
        <p className="ap-skills-note reveal">
          Technologies and disciplines I am exploring and working with, arranged
          as 49 plates across four constellations. No percentages, no rankings —
          just the work in progress.
        </p>
      </div>
      <FloatingSkillsScene />
    </section>
  );
}
