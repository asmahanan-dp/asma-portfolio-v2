import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CinematicVideo from "../media/CinematicVideo";
import { SKILL_GROUPS } from "../../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const SKILLS_VIDEO = "/videos/%20skills-showcase.mp4";

export default function SkillsChapter() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>(".mask-line > span", root).forEach((line, index) => {
          gsap.fromTo(
            line,
            { yPercent: 112 },
            {
              yPercent: 0,
              duration: 1.3,
              ease: "expo.out",
              delay: index * 0.08,
              scrollTrigger: { trigger: root, start: "top 78%", once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>(".skill-column", root).forEach((column, index) => {
          gsap.fromTo(
            column,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.05,
              ease: "expo.out",
              delay: index * 0.08,
              scrollTrigger: { trigger: column, start: "top 90%", once: true },
            },
          );
          const rule = column.querySelector(".skill-rule");
          if (rule) {
            gsap.fromTo(
              rule,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 1.4,
                ease: "expo.out",
                delay: 0.15 + index * 0.08,
                transformOrigin: "left center",
                scrollTrigger: { trigger: column, start: "top 90%", once: true },
              },
            );
          }
        });
      }, root);

      return () => context.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="chapter skills-chapter" id="skills" ref={ref} aria-labelledby="skills-title">
      <div className="skills-band">
        <CinematicVideo
          src={SKILLS_VIDEO}
          className="skills-video"
          aspectRatio="21 / 9"
          priority={2}
        />
        <div className="skills-band-grade" aria-hidden="true" />
        <div className="skills-band-caption">
          <span>THE CRAFT / PROCESS</span>
          <span>03 — 04</span>
        </div>
      </div>

      <div className="pf-shell">
        <header className="chapter-head skills-head">
          <p className="pf-label">
            <span>03</span> / THE CRAFT
          </p>
          <div className="chapter-head-split">
            <h2 className="pf-headline" id="skills-title">
              <span className="mask-line">
                <span>THE</span>
              </span>
              <span className="mask-line">
                <span>
                  <em>CRAFT.</em>
                </span>
              </span>
            </h2>
            <p className="pf-lede">
              A working set of languages, tools and instincts — held together by curiosity and a
              refusal to treat design and engineering as separate rooms.
            </p>
          </div>
        </header>

        <div className="skill-columns">
          {SKILL_GROUPS.map((group) => (
            <article className="skill-column" key={group.code}>
              <p className="skill-code">{group.code}</p>
              <h3>{group.title}</h3>
              <span className="skill-rule" aria-hidden="true">
                <i />
              </span>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <i aria-hidden="true" />
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
