import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { CONTACT } from "../../data/portfolioData";
import CinematicVideo from "../media/CinematicVideo";
import { scrollToTop } from "../../lib/scroll";

const CONTACT_VIDEO = "/videos/contact-cinematic.mp4";

type Channel = {
  label: string;
  value: string;
  href: string;
  icon: ReactNode;
  external?: boolean;
  placeholder?: boolean;
};

const PhoneIcon = (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M6.6 3.5h2.2l1.5 4-2 1.4a12 12 0 0 0 6.8 6.8l1.4-2 4 1.5v2.2a2.6 2.6 0 0 1-2.8 2.6A16.5 16.5 0 0 1 4 6.3a2.6 2.6 0 0 1 2.6-2.8Z" />
  </svg>
);

const MailIcon = (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
    <path d="m3.8 6.7 8.2 6 8.2-6" />
  </svg>
);

const LinkedInIcon = (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M7.4 10.2v6.4M7.4 7.4v.1M11 16.6v-6.4m0 2.4a2.6 2.6 0 0 1 5.2 0v4" />
  </svg>
);

const GitHubIcon = (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M9 19.2c-4 1.2-4-2-5.5-2.4M14.5 21v-3.1a2.7 2.7 0 0 0-.7-2.1c2.4-.3 4.9-1.2 4.9-5.4a4.2 4.2 0 0 0-1.2-2.9 3.9 3.9 0 0 0-.1-2.9s-.9-.3-3 1.1a10.4 10.4 0 0 0-5.4 0C6.9 4.3 6 4.6 6 4.6a3.9 3.9 0 0 0-.1 2.9 4.2 4.2 0 0 0-1.2 2.9c0 4.2 2.5 5.1 4.9 5.4a2.7 2.7 0 0 0-.7 2.1V21" />
  </svg>
);

export default function ContactChapter() {
  const ref = useRef<HTMLElement>(null);
  const year = new Date().getFullYear();

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          root.classList.add("is-inview");
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const channels: Channel[] = [
    {
      label: "Phone",
      value: CONTACT.phone,
      href: CONTACT.phoneHref,
      icon: PhoneIcon,
    },
    {
      label: "Email",
      value: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
      icon: MailIcon,
    },
    {
      label: "LinkedIn",
      value: CONTACT.linkedinLabel,
      href: CONTACT.linkedin,
      icon: LinkedInIcon,
      external: true,
      placeholder: CONTACT.linkedinIsPlaceholder,
    },
    {
      label: "GitHub",
      value: CONTACT.githubLabel,
      href: CONTACT.github,
      icon: GitHubIcon,
      external: true,
    },
  ];

  const openAppointment = () => {
    window.dispatchEvent(new CustomEvent("asma:open-appointment"));
  };

  return (
    <section
      className="chapter contact-chapter"
      id="contact"
      ref={ref}
      aria-labelledby="contact-title"
    >
      <div className="contact-film" aria-hidden="true">
        <CinematicVideo src={CONTACT_VIDEO} className="contact-video" aspectRatio="auto" priority={2} />
        <div className="contact-grade" />
        <div className="contact-vignette" />
        <div className="contact-hud-grid" />
      </div>

      <div className="pf-shell contact-shell">
        <div className="contact-hud">
          <span className="contact-corner contact-corner-tl" aria-hidden="true" />
          <span className="contact-corner contact-corner-tr" aria-hidden="true" />
          <span className="contact-corner contact-corner-bl" aria-hidden="true" />
          <span className="contact-corner contact-corner-br" aria-hidden="true" />

          <header className="contact-head">
            <p className="pf-label">
              <span>06</span> / THE FINALE
            </p>
            <p className="contact-kicker">DIRECT CHANNEL — OPEN</p>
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
                {channel.placeholder ? (
                  <div
                    className="contact-channel is-disabled"
                    aria-disabled="true"
                    aria-label={`${channel.label} - link pending, real profile URL not provided`}
                  >
                    <span className="contact-channel-icon">{channel.icon}</span>
                    <span className="contact-channel-label">
                      {channel.label}
                      <i>PENDING</i>
                    </span>
                    <span className="contact-channel-value">{channel.value}</span>
                    <span className="contact-channel-arrow" aria-hidden="true">
                      —
                    </span>
                  </div>
                ) : (
                  <a
                    className="contact-channel"
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    aria-label={`${channel.label}: ${channel.value}`}
                  >
                    <span className="contact-channel-icon">{channel.icon}</span>
                    <span className="contact-channel-label">{channel.label}</span>
                    <span className="contact-channel-value">{channel.value}</span>
                    <span className="contact-channel-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                )}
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
