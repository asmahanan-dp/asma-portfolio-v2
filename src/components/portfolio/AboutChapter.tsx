import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CinematicVideo from "../media/CinematicVideo";
import { PROFILE } from "../../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const ABOUT_VIDEO = "/videos/%20about-brain.mp4";

export default function AboutChapter() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]", root).forEach((element) => {
          gsap.fromTo(
            element,
            { y: 34, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.15,
              ease: "expo.out",
              scrollTrigger: { trigger: element, start: "top 88%", once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>(".mask-line > span", root).forEach((line, index) => {
          gsap.fromTo(
            line,
            { yPercent: 112 },
            {
              yPercent: 0,
              duration: 1.3,
              ease: "expo.out",
              delay: index * 0.08,
              scrollTrigger: { trigger: root, start: "top 76%", once: true },
            },
          );
        });

        gsap.fromTo(
          root.querySelector(".about-media"),
          { scale: 1.06 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1 },
          },
        );
      }, root);

      return () => context.revert();
    });

    return () => mm.revert();
  }, []);

  const facts = [
    ["ROLE", PROFILE.role.toUpperCase()],
    ["BASED", PROFILE.location.toUpperCase()],
    ["EXPLORING", PROFILE.exploring.slice(0, 2).join(" · ").toUpperCase()],
  ];

  return (
    <section className="chapter about-chapter" id="about" ref={ref} aria-labelledby="about-title">
      <div className="chapter-light about-light" aria-hidden="true" />
      <div className="pf-shell">
        <header className="chapter-head">
          <p className="pf-label">
            <span>02</span> / THE MIND
          </p>
          <div className="chapter-head-split">
            <h2 className="pf-headline about-headline" id="about-title">
              <span className="mask-line">
                <span>BEYOND THE</span>
              </span>
              <span className="mask-line">
                <span>
                  <em className="about-code">Code.</em>
                </span>
              </span>
            </h2>
            <p className="pf-lede" data-reveal>
              A creative technologist working where design, code and story meet — building
              experiences that are felt before they are understood.
            </p>
          </div>
        </header>

        <div className="about-mind pf-grid">
          <div className="about-copy" data-reveal>
            <dl className="about-facts">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <div className="about-prose">
              {PROFILE.about.map((paragraph, index) => (
                <p className={index === 0 ? "about-lead" : ""} key={paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>

            <ul className="about-exploring" aria-label="Currently exploring">
              {PROFILE.exploring.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <figure className="about-visual" data-reveal>
            <div className="about-media">
              <CinematicVideo
                src={ABOUT_VIDEO}
                className="about-video"
                aspectRatio="4 / 5"
                priority={2}
              />
            </div>
            <figcaption>
              <span>THE MIND / ATMOSPHERE</span>
              <span>FIG. 02</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
