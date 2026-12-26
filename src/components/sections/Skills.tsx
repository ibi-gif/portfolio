"use client";

import { skillGroups } from "@/data/skills";
import { useInView } from "@/hooks/useInView";
import type { CSSProperties } from "react";

/** Container colours, cycled across the skill groups: [paint, label ink]. */
const PAINT: [string, string][] = [
  ["#86e0d8", "#071a3d"],
  ["#ffca3a", "#071a3d"],
  ["#eef3f6", "#071a3d"],
  ["#d9472f", "#ffffff"],
  ["#2563d9", "#ffffff"],
  ["#1f8584", "#ffffff"],
  ["#86e0d8", "#071a3d"],
  ["#ffca3a", "#071a3d"],
];

export function Skills() {
  const [yardRef, inView] = useInView<HTMLDivElement>("0px 0px -10% 0px");

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="wrap">
        <h2 id="skills-title" className="display section-title">
          Skills
        </h2>

        <div ref={yardRef} className={`yard mt-24 ${inView ? "is-in" : ""}`}>
          {skillGroups.map((group, s) => {
            const [c, ink] = PAINT[s % PAINT.length];
            return (
              <div key={group.category} className="stack">
                <ul aria-label={group.category}>
                  {group.skills.map((skill, i) => (
                    <li
                      key={skill}
                      className="box"
                      style={
                        {
                          "--c": c,
                          "--ink": ink,
                          "--s": s,
                          "--b": group.skills.length - 1 - i,
                        } as CSSProperties
                      }
                    >
                      <div>
                        <span className="face face-top" />
                        <span className="face face-side face-left" />
                        <span className="face face-side face-right" />
                        <span className="face face-front">
                          <b>{skill}</b>
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="text-center">
                  <span className="yard-tag">{group.category}</span>
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
