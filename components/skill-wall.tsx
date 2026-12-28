"use client";

import { useState, type CSSProperties, type ReactNode } from "react";

type Skill = { name: string; areas: number[]; icon: ReactNode };

/** Every skill stays on the wall; choosing an area lights up the ones that belong to it. */
export function SkillWall({ areas, skills }: { areas: string[]; skills: Skill[] }) {
  const [area, setArea] = useState(0);
  let lit = 0;
  return (
    <div className="skill-wall">
      <div className="skill-areas" role="group" aria-label="Skill areas">
        {areas.map((name, i) => (
          <button key={name} type="button" aria-pressed={i === area} onClick={() => setArea(i)} onPointerEnter={(event) => event.pointerType === "mouse" && setArea(i)}>
            {name}
          </button>
        ))}
      </div>
      <ul className="skill-tiles">
        {skills.map((skill) => {
          const on = skill.areas.includes(area);
          return (
            <li key={skill.name} className="skill" data-on={on || undefined} style={{ "--i": on ? lit++ : 0 } as CSSProperties}>
              {skill.icon}{skill.name}
              <span className="sr-only">, {skill.areas.map((i) => areas[i]).join(" and ")}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
