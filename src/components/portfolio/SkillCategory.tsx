import type { CSSProperties } from "react";
import type { SkillGroup } from "../../data/portfolioData";

interface Props {
  group: SkillGroup;
  index: number;
}

/**
 * One constellation cluster of the universe.
 * Every skill is a rectangular plate; no percentages, no round badges.
 */
export default function SkillCategory({ group, index }: Props) {
  return (
    <section
      className="skill-cluster"
      data-cluster={index}
      aria-label={`${group.title} — ${group.skills.length} disciplines`}
    >
      <header className="skill-cluster-head">
        <span className="skill-cluster-index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="skill-cluster-title">{group.title}</h3>
        <span className="skill-cluster-count" aria-hidden="true">
          {String(group.skills.length).padStart(2, "0")} / 49
        </span>
      </header>

      <ul className="skill-plates">
        {group.skills.map((skill, plateIndex) => {
          const depth = ((plateIndex * 37 + index * 11) % 9) * 7 - 28;
          const tilt = ((plateIndex * 53 + index * 7) % 11) - 5;
          const speed = 4.6 + ((plateIndex + index) % 5) * 0.7;

          return (
            <li
              className="skill-plate"
              key={`${group.title}-${skill}`}
              data-depth={depth}
              data-tilt={tilt}
              style={
                {
                  "--plate-delay": `${-((plateIndex * 0.37 + index) % 6)}s`,
                  "--plate-speed": `${speed}s`,
                  "--plate-tilt": `${tilt * 0.35}deg`,
                } as CSSProperties
              }
            >
              <span className="skill-plate-inner">
                <span className="skill-plate-mark" aria-hidden="true">
                  {String(plateIndex + 1).padStart(2, "0")}
                </span>
                <span className="skill-plate-name">{skill}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
