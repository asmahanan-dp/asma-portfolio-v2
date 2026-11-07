import ArchitecturalAtmosphere from "./ArchitecturalAtmosphere";
import { EXPLORING, INTRO, PHILOSOPHY, PILLARS, STATEMENT, LOCATION } from "../../data/realmContent";
import "../../styles/cinematic/about.css";

export default function AboutSection() {
  return (
    <section className="about-section director-section" id="about" aria-labelledby="about-title" data-scene="02">
      <header className="director-section-header" data-reveal><p className="director-kicker">02 / THE PERSON BEHIND THE CODE</p><h2 className="director-heading" id="about-title">Beyond the<br /><em>code.</em></h2></header>
      <div className="director-about-grid">
        <div className="director-about-visual" data-reveal>
          <figure className="director-about-study"><ArchitecturalAtmosphere className="director-about-study-plate" /><figcaption>ASMA HANAN / {LOCATION.toUpperCase()}<span>COMPUTER SCIENCE UNDERGRADUATE</span></figcaption></figure>
          <span className="director-about-study-word" aria-hidden="true">Beyond<br />the code.</span>
        </div>
        <div className="director-about-copy">
          <p className="director-kicker" data-reveal>CREATIVITY MEETS TECHNOLOGY.</p>
          {INTRO.map((paragraph,index) => <p className={index === 0 ? "director-about-lead" : "director-about-paragraph"} data-reveal key={paragraph}>{paragraph}</p>)}
          <blockquote className="director-about-quote" data-reveal>{PHILOSOPHY[0]}</blockquote>
          <p className="director-about-paragraph" data-reveal>{PHILOSOPHY[1]}</p>
        </div>
      </div>
      <div className="director-about-foot">
        <div data-reveal><h3 className="director-kicker">CURRENTLY EXPLORING</h3><ul className="director-interest-list">{EXPLORING.map(item => <li key={item}>{item}</li>)}</ul></div>
        <p className="director-about-statement" data-reveal>{STATEMENT}</p>
      </div>
      <div className="director-pillars">{PILLARS.map(pillar => <div data-reveal key={pillar.number}><span>{pillar.number}</span><h3>{pillar.title}</h3><p>{pillar.text}</p></div>)}</div>
    </section>
  );
}
