import { CONTACT } from "../../data/portfolioData";
import CinematicVideo from "../media/CinematicVideo";
import { scrollToTop } from "../../lib/scroll";

const CONTACT_VIDEO = "/videos/contact-cinematic.mp4";

type Channel = {
  label: string;
  value: string;
  href: string;
  external?: boolean;
  placeholder?: boolean;
};

export default function ContactChapter() {
  const year = new Date().getFullYear();

  const channels: Channel[] = [
    {
      label: "Phone",
      value: CONTACT.phone,
      href: CONTACT.phoneHref,
    },
    {
      label: "Email",
      value: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
    },
    {
      label: "LinkedIn",
      value: CONTACT.linkedinLabel,
      href: CONTACT.linkedin,
      external: true,
      placeholder: CONTACT.linkedinIsPlaceholder,
    },
    {
      label: "GitHub",
      value: CONTACT.githubLabel,
      href: CONTACT.github,
      external: true,
    },
  ];

  const openAppointment = () => {
    window.dispatchEvent(new CustomEvent("asma:open-appointment"));
  };

  return (
    <section className="chapter contact-chapter" id="contact" aria-labelledby="contact-title">
      <div className="contact-film" aria-hidden="true">
        <CinematicVideo src={CONTACT_VIDEO} className="contact-video" aspectRatio="auto" priority={2} />
        <div className="contact-grade" />
        <div className="contact-vignette" />
      </div>

      <div className="pf-shell contact-shell">
        <header className="contact-head">
          <p className="pf-label">
            <span>06</span> / THE FINALE
          </p>
          <h2 className="pf-headline contact-title" id="contact-title">
            <span className="mask-line">
              <span>LET&apos;S CREATE</span>
            </span>
            <span className="mask-line">
              <span>
                SOMETHING <em>EXTRAORDINARY.</em>
              </span>
            </span>
          </h2>
          <p className="pf-lede contact-lede">
            Have an idea, a creative challenge, or a project worth exploring? The portal is open.
          </p>
        </header>

        <ul className="contact-channels" aria-label="Contact details">
          {channels.map((channel) => (
            <li key={channel.label}>
              <a
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                aria-label={
                  channel.placeholder
                    ? `${channel.label} - placeholder link, replace with the real profile URL`
                    : `${channel.label}: ${channel.value}`
                }
              >
                <span className="contact-channel-label">
                  {channel.label}
                  {channel.placeholder ? <i>PLACEHOLDER</i> : null}
                </span>
                <span className="contact-channel-value">{channel.value}</span>
                <span className="contact-channel-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="contact-cta">
          <button type="button" className="pf-btn pf-btn-primary" onClick={openAppointment}>
            <span>REQUEST AN APPOINTMENT</span>
            <span aria-hidden="true">↗</span>
          </button>
          <p>
            Opens ASMA AI. No request is sent until you confirm it, and nothing is booked
            automatically.
          </p>
        </div>

        <footer className="contact-footer">
          <p>© {year} Asma Hanan. All rights reserved.</p>
          <button type="button" onClick={scrollToTop}>
            BACK TO TOP <span aria-hidden="true">↑</span>
          </button>
        </footer>
      </div>
    </section>
  );
}
