"use client";

import { certifications, education } from "@/data/education";
import { profile } from "@/data/portfolio";
import { useInView } from "@/hooks/useInView";
import type { CSSProperties } from "react";

interface Stop {
  big: string;
  kicker?: string;
  title: string;
  lines: string[];
  href?: string;
}

const city = profile.location.split(",")[0]?.trim() ?? "";

const stops: Stop[] = [
  ...education.map((e) => ({
    big: e.campus ? e.campus.replace(/\s*campus$/i, "") : city,
    title: e.degree,
    lines: [`${e.institution}${e.campus ? `, ${e.campus}` : ""}`, e.status],
  })),
  ...certifications.map((c) => ({
    big: c.name,
    kicker: "Certification",
    title: c.organization,
    lines: c.date ? [c.date] : [],
    href: c.credentialUrl,
  })),
];

export function Education() {
  const [ref, inView] = useInView<HTMLDivElement>("0px 0px -20% 0px");

  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="wrap">
        <h2 id="education-title" className="display section-title">
          Education
        </h2>

        <div ref={ref} className={`relative mt-16 ${inView ? "is-in" : ""}`}>
          {stops.length > 1 && (
            <svg
              className="route pointer-events-none absolute left-[38%] top-[9rem] hidden h-[26rem] w-[34%] lg:block"
              viewBox="0 0 400 300"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 40 C 150 10, 330 0, 380 70 C 420 130, 330 190, 250 240"
                stroke="#ffe2b4"
                strokeWidth="2.5"
                strokeLinecap="round"
                pathLength={1}
              />
            </svg>
          )}

          <ol className="space-y-24">
            {stops.map((stop, i) => (
              <li
                key={`${stop.big}-${i}`}
                className={`stop reveal ${i % 2 === 1 ? "lg:ml-[44%]" : ""}`}
                style={
                  {
                    transitionDelay: `${i * 0.35}s`,
                    "--n": Math.max(...stop.big.split(/\s+/).map((w) => w.length)),
                  } as CSSProperties
                }
              >
                <p className="place display">{stop.big}</p>
                {stop.kicker && <p className="mt-4">{stop.kicker}</p>}
                <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">{stop.title}</h3>
                {stop.lines.map((line) => (
                  <p key={line} className="mt-2">
                    {line}
                  </p>
                ))}
                {stop.href && (
                  <a href={stop.href} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-block">
                    View credential
                  </a>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
