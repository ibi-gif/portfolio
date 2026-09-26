"use client";

import { Magnetic } from "@/components/animations/MagneticButton";
import { RotatingText } from "@/components/animations/RotatingText";
import { TextReveal } from "@/components/animations/TextReveal";
import { Container } from "@/components/ui/Container";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { profile, socialLinks } from "@/data/portfolio";
import { useMousePosition } from "@/hooks/useMousePosition";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const ICONS = { github: GithubIcon, linkedin: LinkedinIcon, email: Mail };
const TAGS = ["Python", "React", "RAG", "LLMs", "Automation"];

export function Hero() {
  const mouse = useMousePosition();
  const prefersReducedMotion = useReducedMotion();
  const [viewport, setViewport] = useState({ w: 0, h: 0 });
  const links = socialLinks.filter((link) => link.url);

  useEffect(() => {
    const update = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const parallaxX = prefersReducedMotion || !viewport.w ? 0 : (mouse.x / viewport.w - 0.5) * 20;
  const parallaxY = prefersReducedMotion || !viewport.h ? 0 : (mouse.y / viewport.h - 0.5) * 20;

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20"
    >
      {/* Background grid + glow */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_30%,black,transparent)]" />
        <motion.div
          className="absolute left-1/2 top-[-10%] h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
          animate={prefersReducedMotion ? undefined : { opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute right-[-10%] bottom-[-10%] h-[420px] w-[420px] rounded-full bg-accent-2/10 blur-[110px]" />
        <div className="noise-overlay absolute inset-0" />
      </div>

      <Container className="relative grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/70 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-muted backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {profile.location}
          </motion.div>

          <p className="mb-2 text-lg text-muted sm:text-xl">Hi, I&apos;m</p>

          <h1 className="text-[13vw] font-semibold leading-[0.95] tracking-tight text-foreground sm:text-6xl md:text-7xl">
            <TextReveal text="IBRAHIM" as="span" className="block" />
            <TextReveal
              text="JAVED ABBASI"
              as="span"
              delay={0.15}
              className="block text-gradient"
            />
          </h1>

          <div className="mt-6 flex h-9 items-center text-xl font-medium text-foreground sm:text-2xl">
            <RotatingText words={profile.descriptors} className="text-accent" />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.valueProposition}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <button
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                data-cursor-hover
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-colors hover:bg-accent hover:text-white"
              >
                Explore My Work
              </button>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.resumeUrl}
                download
                data-cursor-hover
                className="inline-flex items-center gap-2 rounded-full border border-border-strong px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Download Resume
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-10 flex items-center gap-3"
          >
            {links.map((link) => {
              const Icon = ICONS[link.icon];
              return (
                <a
                  key={link.label}
                  href={link.url}
                  target={link.icon !== "email" ? "_blank" : undefined}
                  rel={link.icon !== "email" ? "noopener noreferrer" : undefined}
                  aria-label={link.label}
                  data-cursor-hover
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </motion.div>
        </div>

        {/* Portrait — background removed, floating directly in the scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[340px] lg:max-w-[420px]"
        >
          <motion.div
            style={{ x: parallaxX, y: parallaxY }}
            transition={{ type: "spring", stiffness: 60, damping: 20 }}
            className="relative"
          >
            {/* Ambient glow behind the subject, roughly aligned to the silhouette */}
            <div className="absolute left-1/2 top-[8%] h-[72%] w-[85%] -translate-x-1/2 rounded-full bg-gradient-to-b from-accent/35 via-accent-2/15 to-transparent blur-[70px]" />
            {/* Grounding glow beneath the feet */}
            <div className="absolute bottom-[2%] left-1/2 h-10 w-2/3 -translate-x-1/2 rounded-full bg-accent/25 blur-2xl" />

            <div className="relative aspect-[541/1136]">
              <Image
                src="/images/profile/ibrahim-portrait-cutout.png"
                alt="Portrait of Ibrahim Javed Abbasi"
                fill
                priority
                sizes="(min-width: 1024px) 420px, 340px"
                className="object-contain object-bottom drop-shadow-[0_40px_50px_rgba(0,0,0,0.5)]"
              />
            </div>

            {TAGS.map((tag, i) => (
              <motion.span
                key={tag}
                className="absolute rounded-full border border-border-strong bg-surface-elevated/90 px-3 py-1.5 font-mono text-xs text-foreground shadow-lg backdrop-blur-md"
                style={{
                  top: `${[6, 26, 48, 70, 90][i]}%`,
                  left: i % 2 === 0 ? "-10%" : undefined,
                  right: i % 2 !== 0 ? "-10%" : undefined,
                }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, i % 2 === 0 ? -10 : 10, 0] }
                }
                transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </Container>

      <motion.button
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted sm:flex"
        aria-label="Scroll to About section"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.button>
    </section>
  );
}
