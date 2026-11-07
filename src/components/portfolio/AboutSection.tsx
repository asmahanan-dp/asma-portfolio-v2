import { Lines } from "./TextParts";
import { EXPLORING, INTRO, PHILOSOPHY, PILLARS, STATEMENT } from "../../data/realmContent";

export default function AboutSection() {
  return (
    <section className="about-section" id="about">
      <span className="about-bar about-bar-top" aria-hidden="true" />
      <span className="about-bar about-bar-bottom" aria-hidden="true" />

      <div className="section-label reveal">01 / ABOUT</div>

      <div className="about-content">
        <p className="about-kicker">A PALACE CHAMBER · FILM TITLE CARDS</p>
        <h2 className="split-heading">
          <Lines lines={[{ text: "BEYOND THE" }, { text: "CODE.", accent: true }]} />
        </h2>

        <p className="about-sub reveal">CREATIVITY MEETS TECHNOLOGY.</p>

        <div className="about-copy">
          {INTRO.map((paragraph, index) => (
            <p className="reveal about-card" key={paragraph}>
              <i aria-hidden="true">{String(index + 1).padStart(2, "0")}</i>
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <blockquote className="ap-quote reveal">{STATEMENT}</blockquote>

      <div className="ap-philosophy reveal">
        <h3>Creative philosophy</h3>
        {PHILOSOPHY.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      <div className="about-explore reveal">
        <h3>Currently exploring</h3>
        <ul>
          {EXPLORING.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="about-pillars">
        {PILLARS.map((pillar) => (
          <div className="pillar" key={pillar.number}>
            <span className="pillar-number">{pillar.number}</span>
            <h3>{pillar.title}</h3>
            <p>{pillar.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}