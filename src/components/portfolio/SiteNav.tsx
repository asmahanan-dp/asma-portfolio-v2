import { useEffect, useState } from "react";
import { scrollToSection, scrollToTop } from "../../lib/scroll";

const LINKS = [
  { id: "home", label: "Home", code: "01" },
  { id: "about", label: "About", code: "02" },
  { id: "skills", label: "Skills", code: "03" },
  { id: "ai-tools", label: "AI Tools", code: "04" },
  { id: "projects", label: "Projects", code: "05" },
  { id: "contact", label: "Contact", code: "06" },
];

export default function SiteNav({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y > last + 8 && y > 360) setHidden(true);
      else if (y < last - 8 || y < 160) setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header
        className={`pf-nav ${scrolled ? "is-scrolled" : ""} ${hidden && !open ? "is-hidden" : ""}`}
      >
        <a
          className="pf-nav-logo"
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            scrollToTop();
          }}
          aria-label="Asma Hanan — back to the top"
        >
          ASMA HANAN <i aria-hidden="true" />
        </a>

        <nav className="pf-nav-links" aria-label="Portfolio sections">
          {LINKS.map((link) => (
            <a
              key={link.id}
              className="pf-nav-link"
              href={`#${link.id}`}
              aria-current={active === link.id ? "true" : undefined}
              onClick={(event) => {
                event.preventDefault();
                go(link.id);
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="pf-nav-toggle"
          aria-expanded={open}
          aria-controls="pf-mobile-menu"
          aria-label={open ? "Close section menu" : "Open section menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
        </button>
      </header>

      <div
        id="pf-mobile-menu"
        className={`pf-mobile-menu ${open ? "is-open" : ""}`}
        aria-hidden={!open}
      >
        {LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            tabIndex={open ? 0 : -1}
            onClick={(event) => {
              event.preventDefault();
              go(link.id);
            }}
          >
            <span>{link.code}</span>
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}
