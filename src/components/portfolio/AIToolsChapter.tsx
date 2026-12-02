import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CinematicVideo from "../media/CinematicVideo";
import SwipeTrack from "./SwipeTrack";
import { AGENTIC_AI, AI_TOOLS_SUBTITLE, AI_TOOL_GROUPS } from "../../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const AI_VIDEO = "/videos/%20ai-tools-showcase.mp4";
const TOTAL_TOOLS = AI_TOOL_GROUPS.reduce((total, group) => total + group.tools.length, 0);

export default function AIToolsChapter() {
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
              duration: 1.35,
              ease: "expo.out",
              delay: index * 0.08,
              scrollTrigger: { trigger: root, start: "top 70%", once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>(".tool-group", root).forEach((group, index) => {
          gsap.fromTo(
            group,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: "expo.out",
              delay: (index % 2) * 0.08,
              scrollTrigger: { trigger: group, start: "top 92%", once: true },
            },
          );
        });

        gsap.fromTo(
          root.querySelector(".ai-stage .cine-media"),
          { scale: 1.05 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top top", end: "45% top", scrub: 1 },
          },
        );
      }, root);

      return () => context.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="chapter ai-chapter" id="ai-tools" ref={ref} aria-labelledby="ai-title">
      <div className="pf-shell ai-shell">
        <header className="chapter-head ai-head">
          <p className="pf-label">
            <span>04</span> / AI TOOLS
          </p>
          <h2 className="pf-headline ai-headline" id="ai-title">
            <span className="mask-line">
              <span>{TOTAL_TOOLS} AI TOOLS</span>
            </span>
            <span className="mask-line ai-headline-light">
              <span>Infinite possibilities.</span>
            </span>
          </h2>
          <p className="pf-lede ai-lede">{AI_TOOLS_SUBTITLE}</p>
        </header>

        <div className="ai-stage">
          <CinematicVideo src={AI_VIDEO} className="ai-video" aspectRatio="21 / 9" priority={2} />
        </div>

        <div className="ai-separator" aria-hidden="true" />

        <SwipeTrack label="AI tool categories" className="ai-swipe">
          {AI_TOOL_GROUPS.map((group, groupIndex) => {
            const offset = AI_TOOL_GROUPS.slice(0, groupIndex).reduce(
              (total, item) => total + item.tools.length,
              0,
            );
            return (
              <section className="tool-group" key={group.title} aria-label={group.title}>
                <header>
                  <h3>{group.title}</h3>
                  <span>{String(group.tools.length).padStart(2, "0")} TOOLS</span>
                </header>
                <ol>
                  {group.tools.map((tool, toolIndex) => (
                    <li key={tool.name} className="tool-row">
                      <span className="tool-number">
                        {String(offset + toolIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="tool-name">{tool.name}</span>
                      <span className="tool-role">{tool.description}</span>
                    </li>
                  ))}
                </ol>
              </section>
            );
          })}
        </SwipeTrack>

        <section className="ai-agentic" aria-labelledby="agentic-title">
          <h3 className="pf-label" id="agentic-title">
            AGENTIC AI
          </h3>
          <ul className="about-exploring" aria-label="Agentic AI capabilities">
            {AGENTIC_AI.map((capability) => (
              <li key={capability}>{capability}</li>
            ))}
          </ul>
        </section>

        <p className="ai-legend">
          Letter marks are neutral identifiers, not official logos. Tool descriptions describe
          capability, not endorsement.
        </p>
      </div>
    </section>
  );
}
