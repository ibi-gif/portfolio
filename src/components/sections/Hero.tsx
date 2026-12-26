"use client";

import { DownloadIcon } from "@/components/ui/icons";
import { profile } from "@/data/portfolio";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import Image from "next/image";
import { useCallback, useRef, type CSSProperties } from "react";

const words = [profile.firstName, profile.name.split(" ").slice(-1)[0]];
const longest = Math.max(...words.map((w) => w.length));

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLSpanElement>(null);
  const rightRef = useRef<HTMLSpanElement>(null);
  const personRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  // As the visitor scrolls, the two halves of the name slide together and
  // the portrait sinks below the water line.
  const onProgress = useCallback((p: number) => {
    const wide = window.innerWidth >= 1024;
    const ease = 1 - Math.pow(1 - p, 2);
    if (leftRef.current && rightRef.current) {
      const shift = wide ? ease * 9 : 0;
      leftRef.current.style.transform = `translateX(${shift}vw)`;
      rightRef.current.style.transform = `translateX(${-shift}vw)`;
    }
    if (personRef.current) {
      personRef.current.style.transform = `translateY(${ease * 75}%)`;
    }
    if (infoRef.current) {
      infoRef.current.style.opacity = String(1 - Math.min(1, p * 3));
      infoRef.current.style.transform = `translateY(${p * 4}rem)`;
    }
  }, []);

  useScrollProgress(sectionRef, onProgress);

  return (
    <section id="home" ref={sectionRef} className="hero" aria-label="Introduction">
      <div className="hero-stage">
        <h1 className="hero-name display" style={{ "--n": longest } as CSSProperties}>
          <span className="sr-only">{profile.name}</span>
          {words.map((word, w) => (
            <span key={word} ref={w === 0 ? leftRef : rightRef} aria-hidden="true">
              {word.split("").map((letter, i) => (
                <i key={i} style={{ "--i": i + w * word.length } as CSSProperties}>
                  {letter}
                </i>
              ))}
            </span>
          ))}
        </h1>

        <div className="pointer-events-none absolute inset-0">
          <div ref={personRef} className="absolute inset-0">
            <div className="hero-person">
              <Image
                src="/images/profile/ibrahim-hero-cutout.png"
                alt={`Portrait of ${profile.name}`}
                width={541}
                height={749}
                priority
                sizes="(min-width: 1024px) 600px, 90vw"
              />
            </div>
          </div>
        </div>

        <div className="hero-deep" />

        <div className="hero-info">
          <div
            ref={infoRef}
            className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-[27rem]">
              <p className="display text-2xl sm:text-3xl">{profile.positioning}</p>
              <p className="mt-3 text-lg leading-snug text-balance">
                {profile.valuePropositionShort}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="#projects" className="btn btn-main">
                See projects
              </a>
              <a href={profile.resumeUrl} className="btn btn-line" download>
                <DownloadIcon className="h-4 w-4" />
                Get CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
