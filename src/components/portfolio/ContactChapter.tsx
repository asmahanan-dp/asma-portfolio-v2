import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { scrollToTop } from "../../lib/scroll";

const CONTACT_VIDEO = "/videos/Woman_and_cat_in_environment_cc7c7a12.mp4";

type Channel = {
  label: string;
  value: string;
  href: string;
  icon: ReactNode;
  external?: boolean;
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

const CHANNELS: Channel[] = [
  {
    label: "PHONE",
    value: "+91 9944566360",
    href: "tel:+919944566360",
    icon: PhoneIcon,
  },
  {
    label: "EMAIL",
    value: "asmahanan2007@gmail.com",
    href: "mailto:asmahanan2007@gmail.com",
    icon: MailIcon,
  },
  {
    label: "LINKEDIN",
    value: "linkedin.com/in/asma-hanan",
    href: "https://www.linkedin.com/in/asma-hanan/",
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: "GITHUB",
    value: "github.com/asmahanan-dp",
    href: "https://github.com/asmahanan-dp",
    icon: GitHubIcon,
    external: true,
  },
];

export default function ContactChapter() {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [reducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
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

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reducedMotion || videoFailed) {
      video.pause();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [reducedMotion, videoFailed]);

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
      <div className="pf-shell contact-shell">
        <div className={`contact-video-frame${videoFailed ? " is-failed" : ""}`}>
          <video
            ref={videoRef}
            autoPlay={!reducedMotion}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Futuristic blue environment with a woman, a cat and a glowing planet"
            onError={() => setVideoFailed(true)}
          >
            <source src={CONTACT_VIDEO} type="video/mp4" />
          </video>
        </div>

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
                <span>LET&apos;S CONNECT</span>
              </span>
            </h2>
            <p className="pf-lede contact-lede">
              Have an idea, a project, or just want to say hi? I&apos;d love to hear from you.
            </p>
          </header>

          <ul className="contact-channels" aria-label="Contact details">
            {CHANNELS.map((channel) => (
              <li key={channel.label}>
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
