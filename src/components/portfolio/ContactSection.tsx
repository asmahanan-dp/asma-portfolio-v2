import { useEffect, useState } from "react";
import { Lines } from "./TextParts";
import { CONTACT } from "../../data/portfolioData";
import { CONTACT_COPY, LOCATION } from "../../data/realmContent";

const CREDIT_WORDS = [
  "ASMA HANAN",
  "CREATIVE TECHNOLOGIST",
  "AI EXPLORER",
  "COMPUTER SCIENCE STUDENT",
  "DREAM",
  "DEVELOP",
  "DESIGN",
];

type Reel = {
  label: string;
  value: string;
  href?: string;
  copy: string;
};

const REELS: Reel[] = [
  {
    label: "GITHUB",
    value: CONTACT.githubLabel,
    href: CONTACT.github,
    copy: CONTACT.github,
  },
  {
    label: "EMAIL",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    copy: CONTACT.email,
  },
  {
    label: "PHONE",
    value: CONTACT.phone,
    href: CONTACT.phoneHref,
    copy: CONTACT.phone,
  },
  {
    label: "LOCATION",
    value: LOCATION,
    copy: LOCATION,
  },
];

async function writeClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    return copied;
  }
}

export default function ContactSection() {
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(null), 1900);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const onCopy = async (label: string, value: string) => {
    const done = await writeClipboard(value);
    if (done) setCopied(`${label} COPIED`);
  };

  return (
    <footer className="contact-section" id="contact">
      <p className="section-label reveal">05 / CONTACT</p>
      <p className="ap-tools-kicker reveal">PALACE / I · THE CLAPPERBOARD</p>

      <h2 className="split-heading">
        <Lines
          lines={[
            { text: "LET’S CREATE" },
            { text: "SOMETHING EXTRAORDINARY.", accent: true },
          ]}
        />
      </h2>

      <div className="clapper-wrap">
        <div className="clapper reveal" aria-label="Contact clapperboard">
          <div className="clapper-arm">
            <span className="clapper-arm-label">TAKE 01 · CONTACT</span>
          </div>

          <div className="clapper-body">
            <div className="clapper-stripes" aria-hidden="true" />

            <div className="slate-lines">
              <p>
                <span>PRODUCTION</span>
                <strong>ASMA HANAN</strong>
              </p>
              <p>
                <span>SCENE</span>
                <strong>CONTACT</strong>
              </p>
              <p>
                <span>TAKE</span>
                <strong>01</strong>
              </p>
              <p>
                <span>SHOT</span>
                <strong>THE NEXT IDEA</strong>
              </p>
            </div>

            <div className="clapper-bottom">
              <span className="slate-status">REEL OPEN / LOCAL TIME {new Date().getFullYear()}</span>
              <a href={`mailto:${CONTACT.email}`} className="action-button magnetic">
                SLATE A PROJECT ↗
              </a>
            </div>
          </div>
        </div>

        <div className="contact-copy reveal">
          {CONTACT_COPY.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <a href={`mailto:${CONTACT.email}`} className="contact-connect magnetic">
            LET’S CONNECT ↗
          </a>
        </div>
      </div>

      <div className="contact-reels reveal" aria-label="Direct contact channels">
        {REELS.map((reel) => (
          <div className="contact-reel" key={reel.label}>
            <span>{reel.label}</span>
            {reel.href ? (
              <a href={reel.href} target={reel.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                {reel.value}
              </a>
            ) : (
              <p>{reel.value}</p>
            )}
            <button
              type="button"
              className="copy-button"
              onClick={() => onCopy(reel.label, reel.copy)}
            >
              COPY {reel.label}
            </button>
          </div>
        ))}
      </div>

      <div className="contact-actions reveal">
        <a href={`mailto:${CONTACT.email}`} className="contact-link magnetic">
          START A CONVERSATION ↗
        </a>
        <button type="button" className="back-to-top magnetic" data-scroll-top>
          BACK TO TOP ↑
        </button>
      </div>

      <div className="end-credits" aria-hidden="true">
        <div className="credits-track">
          {[0, 1].map((group) => (
            <div className="credits-group" key={group}>
              {CREDIT_WORDS.map((word) => (
                <span key={`${group}-${word}`}>{word}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <span>ASMA HANAN © {new Date().getFullYear()}</span>
        <span>MADE WITH INTENTION.</span>
      </div>

      <div className={`copy-toast${copied ? " is-visible" : ""}`} role="status" aria-live="polite">
        {copied ?? ""}
      </div>
    </footer>
  );
}
