import { useEffect, useRef, useState } from "react";
import CinematicVideo from "./CinematicVideo";
import ArchitecturalAtmosphere from "./ArchitecturalAtmosphere";
import { HERO_MEDIA } from "../../data/cinematicMedia";
import { CONTACT } from "../../data/portfolioData";
import { CONTACT_COPY, LOCATION, PORTRAIT_SRC, ROLE } from "../../data/realmContent";
import "../../styles/cinematic/personal-contact.css";
const CHANNELS = [
  { label: "EMAIL", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { label: "GITHUB", value: CONTACT.githubLabel, href: CONTACT.github, copy: CONTACT.github },
  { label: "PHONE", value: CONTACT.phone, href: CONTACT.phoneHref },
  { label: "LOCATION", value: LOCATION },
];

export default function ContactSection() {
  const [feedback, setFeedback] = useState("");
  const [manual, setManual] = useState("");
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => { if (manual) { field.current?.focus(); field.current?.select(); } }, [manual]);
  const copy = async (label: string, value: string) => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(value);
      setManual(""); setFeedback(`${label} copied.`);
    } catch {
      // Honest manual fallback: do not depend on deprecated execCommand.
      setManual(value); setFeedback(`Automatic copy is unavailable. Select and copy the ${label.toLowerCase()} below.`);
    }
  };
  return <><section className="contact-section director-contact" id="contact" aria-labelledby="contact-title" data-scene="06"><div className="director-contact-film">{HERO_MEDIA ? <CinematicVideo media={HERO_MEDIA} className="closing-film" /> : <ArchitecturalAtmosphere />}</div><div className="director-contact-grade" aria-hidden="true" /><header data-reveal><p className="director-kicker">06 / THE NEXT CHAPTER</p><h2 className="director-heading" id="contact-title">Let’s create<br />something<br /><em>extraordinary.</em></h2></header><div className="director-contact-composition"><div className="director-contact-copy" data-reveal>{CONTACT_COPY.map(line => <p key={line}>{line}</p>)}<a className="director-action" href={`mailto:${CONTACT.email}`}>START A CONVERSATION ↗</a></div><figure className="director-contact-portrait" data-reveal><img src={PORTRAIT_SRC} alt="Portrait of Asma Hanan" width="1122" height="1402" loading="lazy" decoding="async" /><figcaption><span>ASMA HANAN / {LOCATION.toUpperCase()}</span><span>{ROLE}</span></figcaption></figure></div><div className="director-contact-channels">{CHANNELS.map(channel => <div className="director-contact-channel" key={channel.label}><span>{channel.label}</span>{channel.href ? <a href={channel.href} target={channel.href.startsWith("https") ? "_blank" : undefined} rel={channel.href.startsWith("https") ? "noopener noreferrer" : undefined}>{channel.value}</a> : <p>{channel.value}</p>}<button type="button" onClick={() => void copy(channel.label, channel.copy ?? channel.value)} aria-label={`Copy ${channel.label.toLowerCase()}`}>COPY ↗</button></div>)}</div><div className="director-copy-feedback"><p role="status" aria-live="polite">{feedback}</p>{manual && <label>Select and copy<input ref={field} readOnly value={manual} onFocus={event => event.currentTarget.select()} /></label>}</div></section><footer className="director-credits"><p className="director-kicker">THE CLOSING CREDITS</p><p className="director-credits-name">ASMA HANAN</p><div><span>BUILT WITH ASTRO · REACT · TYPESCRIPT · GSAP · LENIS</span><span>THANK YOU FOR WATCHING.</span><a href="#home" data-scroll-top>BACK TO THE OPENING ↑</a></div><p>© {new Date().getFullYear()} ASMA HANAN · MADE WITH INTENTION.</p></footer></>;
}
