import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CinematicVideo from "../media/CinematicVideo";
import SwipeTrack from "./SwipeTrack";
import { PROBLEM_SOLVING, SKILL_GROUPS } from "../../data/portfolioData";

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
      <div className="pf-shell">
        <header className="chapter-head skills-head">
          <p className="pf-label">
            <span>03</span> / CAPABILITIES
          </p>
          <div className="chapter-head-split">
            <h2 className="pf-headline skills-headline" id="skills-title">
              <span className="mask-line">
                <span className="skills-headline-lead">Skills in</span>
              </span>
              <span className="mask-line">
                <span className="skills-headline-accent">
                  <em>Motion.</em>
                </span>
              </span>
            </h2>
            <p className="pf-lede">
              A working set of languages, tools and instincts — held together by curiosity and a
              refusal to treat design and engineering as separate rooms.
            </p>
          </div>
        </header>

        <div className="skills-stage">
          <CinematicVideo
            src={SKILLS_VIDEO}
            className="skills-video"
            aspectRatio="16 / 9"
            priority={2}
          />
        </div>

        <SwipeTrack label="Skill groups" className="skills-swipe">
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
        </SwipeTrack>

        <section className="skills-problem" aria-labelledby="problem-solving-title">
          <h3 className="pf-label" id="problem-solving-title">
            PROBLEM SOLVING &amp; ENGINEERING THINKING
          </h3>
          <ul className="about-exploring" aria-label="Problem solving and engineering thinking">
            {PROBLEM_SOLVING.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
