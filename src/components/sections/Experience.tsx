"use client";

import { experience } from "@/data/experience";
import type { ExperienceEntry } from "@/types";
import { useInView } from "@/hooks/useInView";

function Job({ job }: { job: ExperienceEntry }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`grid gap-8 border-t border-foam/30 pt-10 lg:grid-cols-2 lg:gap-16 ${inView ? "is-in" : ""}`}
    >
      <div>
        <h3 className="company display text-[clamp(2.6rem,1.6rem+3vw,4.5rem)] text-lamp">
          {job.companyUrl ? (
            <a href={job.companyUrl} target="_blank" rel="noopener noreferrer">
              {job.company}
            </a>
          ) : (
            job.company
          )}
        </h3>
        <p className="mt-4 text-lg font-semibold">{job.role}</p>
        <p className="mt-1">
          {job.start} – {job.end}, {job.location}
        </p>
      </div>
      <div className="reveal space-y-5 text-xl leading-relaxed">
        <p>{job.summary}</p>
        <ul className="space-y-3 text-lg">
          {job.highlights.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.8em] h-[2px] w-4 shrink-0 bg-lamp" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="wrap">
        <h2 id="experience-title" className="display section-title">
          Experience
        </h2>
        <div className="mt-16 space-y-20">
          {experience.map((job) => (
            <Job key={`${job.company}-${job.role}`} job={job} />
          ))}
        </div>
      </div>
    </section>
  );
}
