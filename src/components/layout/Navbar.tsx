"use client";

import { profile } from "@/data/portfolio";
import { useEffect, useState } from "react";

const LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

const shortName = `${profile.firstName} ${profile.name.split(" ").slice(-1)[0]}`;

export function Navbar() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const probe = window.innerHeight * 0.4;
      let current = "";
      for (const { id } of LINKS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= probe) current = id;
      }
      setActive(current);
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="btn btn-main fixed left-2 top-2 z-[60] -translate-y-20 focus:translate-y-0"
      >
        Skip to content
      </a>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="nav-veil" />
        <div className="relative z-10 flex items-center justify-between px-[clamp(1.25rem,5vw,5rem)] py-3">
          <a href="/#home" className="display py-2 text-lg">
            {shortName}
          </a>
          <nav aria-label="Main" className="hidden gap-7 lg:flex">
            {LINKS.map(({ id, label }) => (
              <a
                key={id}
                href={`/#${id}`}
                className="nav-link"
                aria-current={active === id ? "true" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            className="-mr-2 min-h-11 px-2 font-semibold lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            Menu
          </button>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[70] flex flex-col bg-harbour/95 px-[clamp(1.25rem,5vw,5rem)] py-3 backdrop-blur-lg lg:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="display py-2 text-lg">{shortName}</span>
            <button
              type="button"
              className="-mr-2 min-h-11 px-2 font-semibold"
              onClick={() => setOpen(false)}
              autoFocus
            >
              Close
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-10 flex flex-col gap-2">
            {LINKS.map(({ id, label }) => (
              <a
                key={id}
                href={`/#${id}`}
                onClick={() => setOpen(false)}
                className="display py-2 text-5xl"
                aria-current={active === id ? "true" : undefined}
              >
                <span className={active === id ? "text-lamp" : undefined}>{label}</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
