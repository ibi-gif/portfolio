"use client";

import { ArrowUpRightIcon, CodeIcon } from "@/components/ui/icons";
import { projects } from "@/data/projects";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ProjectScreen } from "./ProjectScreen";

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export function Projects() {
  const flightRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);
  const [still, setStill] = useState(false);
  const count = projects.length;

  // Each project holds the stage for a while, then flies past the camera
  // while the next one approaches out of the night.
  const update = useCallback(() => {
    const flight = flightRef.current;
    if (!flight) return;
    const rect = flight.getBoundingClientRect();
    const total = rect.height - window.innerHeight;
    const q = total > 0 ? clamp(-rect.top / total) : 0;
    const raw = q * (count - 1);
    const base = Math.min(count - 1, Math.floor(raw));
    const at = base + smooth(0.3, 0.75, raw - base);

    panelRefs.current.forEach((panel, i) => {
      if (!panel) return;
      const d = at - i;
      const screen = panel.querySelector<HTMLElement>("[data-screen]");
      const text = panel.querySelector<HTMLElement>("[data-text]");
      let z: number;
      let o: number;
      if (d < 0) {
        z = d * 4000;
        o = clamp(1.6 + d);
      } else {
        z = Math.min(d * 900, 1000);
        o = clamp(1 - d * 1.6);
      }
      if (screen) {
        screen.style.transform = `translateZ(${z}px)`;
        screen.style.opacity = o.toFixed(3);
      }
      if (text) {
        text.style.opacity = clamp(1 - Math.abs(d) * 2.2).toFixed(3);
        text.style.transform = `translateY(${-d * 3}rem)`;
      }
      const live = Math.abs(d) < 0.5;
      panel.style.pointerEvents = live ? "auto" : "none";
      panel.style.visibility = o <= 0.001 ? "hidden" : "visible";
      panel.setAttribute("aria-hidden", live ? "false" : "true");
      panel.style.zIndex = String(live ? 2 : 1);
    });
  }, [count]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return;
    }
    let frame = 0;
    const request = () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          update();
        });
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [update]);

  return (
    <section
      id="projects"
      className="section"
      style={{ paddingBottom: 0 }}
      aria-labelledby="projects-title"
    >
      <div className="wrap">
        <h2 id="projects-title" className="display section-title text-center">
          Projects
        </h2>
      </div>

      <div
        ref={flightRef}
        className={`flight -mx-[clamp(1.25rem,5vw,5rem)] ${still ? "is-still" : ""}`}
        style={still ? undefined : { height: `${(count + 0.6) * 100}svh` }}
      >
        <div className="flight-stage">
          {projects.map((project, i) => {
            const links = project.demo || project.github;
            return (
              <article
                key={project.slug}
                ref={(el) => {
                  panelRefs.current[i] = el;
                }}
                className={`panel ${i % 2 === 1 ? "is-flip" : ""}`}
                aria-labelledby={`project-${project.slug}`}
              >
                <div data-screen="" className="panel-screen screen">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`Screenshot of ${project.title}`}
                      width={1280}
                      height={800}
                      sizes="(min-width: 1024px) 60vw, 92vw"
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <ProjectScreen slug={project.slug} title={project.title} />
                  )}
                </div>

                <div data-text="" className="max-w-[34rem]">
                  <p className="text-sm font-semibold uppercase tracking-[0.14em] text-aqua">
                    {project.category}
                  </p>
                  <h3
                    id={`project-${project.slug}`}
                    className="display mt-3 text-[clamp(2.4rem,1.4rem+3vw,4.4rem)] text-balance"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-5 text-lg leading-relaxed">{project.description}</p>
                  <p className="mt-3 text-aqua">{project.stack.join(", ")}</p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-main">
                        Open live site
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                        <CodeIcon className="h-4 w-4" />
                        View code
                      </a>
                    )}
                    <Link
                      href={`/projects/${project.slug}`}
                      className={`btn ${links ? "btn-line" : "btn-main"}`}
                    >
                      Read more
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
