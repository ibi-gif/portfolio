"use client";

import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { profile } from "@/data/portfolio";
import { useEffect, useRef } from "react";

const words = profile.aboutSummary.split(" ");
const school = education[0];
const job = experience[0];

const facts = [
  { label: "Based in", value: profile.location },
  {
    label: "Studying at",
    value: school ? `${school.institution}${school.campus ? `, ${school.campus}` : ""}` : "",
  },
  { label: "Working at", value: job ? `${job.company}, ${job.role}` : "" },
].filter((f) => f.value);

export function About() {
  const textRef = useRef<HTMLParagraphElement>(null);

  // Words brighten one after another as the paragraph moves up the screen.
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>("span[data-w]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.85 - rect.top) / (vh * 0.45 + rect.height * 0.5);
      const lit = Math.min(1, Math.max(0, p)) * spans.length;
      spans.forEach((span, i) => {
        const o = 0.32 + 0.68 * Math.min(1, Math.max(0, lit - i));
        span.style.setProperty("--o", o.toFixed(3));
      });
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      spans.forEach((span) => span.style.setProperty("--o", "1"));
      return;
    }
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap">
        <h2 id="about-title" className="sr-only">
          About
        </h2>
        <p className="sr-only">{profile.aboutSummary}</p>
        <p ref={textRef} className="about-text max-w-[58rem]" aria-hidden="true">
          {words.map((word, i) => (
            <span key={i} data-w="">
              {word}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>

        <dl className="mt-24 grid gap-10 sm:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-sm text-foam/75">{fact.label}</dt>
              <dd className="mt-2 font-semibold">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
