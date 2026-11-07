import type { CSSProperties } from "react";
import { about, profile } from "../../data/portfolio-content";
import SplitText from "./SplitText";
import "../../styles/realm/about.css";

const glowStyle = { "--glow": "#2b4f9a33", "--glow-x": "22%" } as CSSProperties;

export default function RealmAbout() {
  return (
    <section className="realm-scene realm-about" id="about" aria-labelledby="realm-about-title" style={glowStyle}>
      <div className="realm-scene__glow" />
      <div className="realm-about__aside" aria-hidden="true">
        <span className="realm-about__index">02</span>
        <span className="realm-mono">PROFILE<br />{profile.name}</span>
      </div>
      <div className="realm-about__main">
        <header className="realm-about__head" data-reveal>
          <p className="realm-kicker">SCENE 02 / ABOUT</p>
          <h2 className="realm-h2" id="realm-about-title" data-split-reveal>
            <SplitText text="Beyond the code." mode="words" />
          </h2>
          <p className="realm-about__lead" data-scramble="THE PERSON BEHIND THE CODE">THE PERSON BEHIND THE CODE</p>
        </header>

        <div className="realm-about__cols">
          <blockquote className="realm-about__quote" data-reveal>
            <p>{about.philosophy[0]}</p>
            <footer className="realm-mono">STUDIO NOTE / 01</footer>
          </blockquote>
          <div className="realm-about__copy" data-reveal-group>
            {about.intro.slice(0, 4).map((paragraph) => (
              <p className="realm-body" data-reveal-item key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <dl className="realm-about__facts" data-reveal-group>
          <div data-reveal-item><dt>LOCATION</dt><dd>{profile.location}</dd></div>
          <div data-reveal-item><dt>STUDY</dt><dd>{profile.education}</dd></div>
          <div data-reveal-item><dt>FOCUS</dt><dd>Artificial Intelligence / Creative Development</dd></div>
        </dl>

        <ul className="realm-about__pillars" data-reveal-group>
          {about.pillars.map((pillar) => (
            <li data-reveal-item key={pillar.number}>
              <span className="realm-mono">{pillar.number}</span>
              <h3 className="realm-h3">{pillar.title}</h3>
              <p className="realm-body">{pillar.text}</p>
            </li>
          ))}
        </ul>

        <p className="realm-about__philosophy realm-body" data-reveal>{about.philosophy[1]}</p>
      </div>
    </section>
  );
}
