
import { useLayoutEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import type { AIToolGroup } from "../../data/portfolioData";
import AIToolCard from "./AIToolCard";

interface Props {
  group: AIToolGroup;
  index: number;
}

export default function AIToolCategory({ group, index }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const bar = barRef.current;

    if (!section || !viewport || !track || !bar) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const distance = () =>
          Math.max(0, track.scrollWidth - viewport.clientWidth);

        if (distance() <= 0) return;

        const animation = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              gsap.set(bar, {
                scaleX: self.progress,
              });
            },
          },
        });

        section.classList.add("is-pinned");

        return () => {
          section.classList.remove("is-pinned");
          animation.scrollTrigger?.kill();
          animation.kill();
          gsap.set(track, { clearProps: "transform" });
          gsap.set(bar, { clearProps: "transform" });
        };
      }
    );

    return () => mm.revert();
  }, [group.tools.length]);

  return (
    <section
      className="ap-cat"
      ref={sectionRef}
      aria-label={`${group.title} — ${group.tools.length} tools`}
      data-tool-count={group.tools.length}
    >
      <span className="ap-cat-ghost" aria-hidden="true">
        {group.title}
      </span>

      <header className="ap-cat-head">
        <span className="ap-cat-index">
          {String(index + 1).padStart(2, "0")}
        </span>

        <h3 className="ap-cat-title">{group.title}</h3>

        <span className="ap-cat-count">
          {group.tools.length} tools · strip {String(index + 1).padStart(2, "0")} / 04
        </span>
      </header>

      <div className="ap-cat-viewport" ref={viewportRef}>
        <ul className="ap-cat-track" ref={trackRef}>
          {group.tools.map((tool) => (
            <AIToolCard key={tool.n} tool={tool} />
          ))}
        </ul>
      </div>

      <div className="ap-cat-progress" aria-hidden="true">
        <span ref={barRef} />
      </div>
    </section>
  );
}
