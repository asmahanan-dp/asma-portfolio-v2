import { useState } from "react";
import type { CSSProperties } from "react";
import { contact, contactCopy, profile } from "../../data/portfolio-content";
import SplitText from "./SplitText";
import "../../styles/realm/contact.css";

const glowStyle = { "--glow": "#3d2f8f3d", "--glow-x": "82%" } as CSSProperties;

export default function RealmContact() {
  const [feedback, setFeedback] = useState("");
  const [fallback, setFallback] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setFeedback("Email copied to clipboard.");
    } catch {
      setFallback(contact.email);
      setFeedback("Automatic copy is unavailable. Select and copy the email below.");
    }
  };

  return (
    <section className="realm-scene realm-contact" id="contact" aria-labelledby="realm-contact-title" style={glowStyle}>
      <div className="realm-scene__glow" />
      <header className="realm-contact__head" data-reveal>
        <p className="realm-kicker">SCENE 06 / CONTACT</p>
        <h2 className="realm-h2" id="realm-contact-title" data-split-reveal>
          <SplitText text="Let’s create something extraordinary." mode="words" />
        </h2>
      </header>

      <div className="realm-contact__grid">
        <div className="realm-contact__copy">
          {contactCopy.map((line) => <p className="realm-body" data-reveal key={line}>{line}</p>)}
          <a className="realm-btn realm-contact__mail" href={`mailto:${contact.email}`}>
            START A CONVERSATION <span aria-hidden="true">↗</span>
          </a>

          <div className="realm-contact__channels" data-reveal-group>
            <div className="realm-contact__channel" data-reveal-item>
              <span className="realm-mono">EMAIL</span>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <button type="button" onClick={() => void copyEmail()} aria-label="Copy email address">COPY ↗</button>
            </div>
            <div className="realm-contact__channel" data-reveal-item>
              <span className="realm-mono">PHONE</span>
              <a href={contact.phoneHref}>{contact.phone}</a>
            </div>
            <div className="realm-contact__channel" data-reveal-item>
              <span className="realm-mono">GITHUB</span>
              <a href={contact.github} target="_blank" rel="noopener noreferrer">{contact.githubLabel}</a>
            </div>
          </div>

          <div className="realm-contact__feedback">
            <p role="status" aria-live="polite">{feedback}</p>
            {fallback ? (
              <label>
                Select and copy
                <input
                  readOnly
                  value={fallback}
                  onFocus={(event) => event.currentTarget.select()}
                />
              </label>
            ) : null}
          </div>
        </div>

        <figure className="realm-contact__portrait" data-reveal>
          <div className="realm-contact__portrait-inner realm-corner-frame">
            <img
              src={profile.portrait}
              alt="Portrait of Asma Hanan"
              width={profile.portraitWidth}
              height={profile.portraitHeight}
              loading="lazy"
              decoding="async"
            />
            <span className="realm-contact__annotation realm-contact__annotation--top realm-mono">PORTRAIT / 02</span>
            <span className="realm-contact__annotation realm-contact__annotation--bottom realm-mono">SIGNAL / OPEN</span>
          </div>
          <figcaption className="realm-mono">
            {profile.name} / {profile.location.toUpperCase()}<br />{profile.role}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
