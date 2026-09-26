"use client";

import { Badge } from "@/components/ui/Badge";
import { GithubIcon } from "@/components/ui/icons";
import type { Project } from "@/types";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight, Bot, Layers, Workflow } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

const ICONS = {
  "rag-system": Bot,
  "full-stack-web-applications": Layers,
  "workflow-automations": Workflow,
};

const ACCENT_STYLES = {
  violet: { grad: "from-accent/30 via-accent/5", text: "text-accent", border: "hover:border-accent/50" },
  cyan: { grad: "from-accent-2/30 via-accent-2/5", text: "text-accent-2", border: "hover:border-accent-2/50" },
  amber: { grad: "from-amber-400/25 via-amber-400/5", text: "text-amber-300", border: "hover:border-amber-400/40" },
};

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const Icon = ICONS[project.slug as keyof typeof ICONS] ?? Layers;
  const accent = ACCENT_STYLES[project.accent];

  const rotateX = useSpring(0, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 200, damping: 20 });
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const background = useMotionTemplate`radial-gradient(400px circle at ${glowX}% ${glowY}%, rgba(255,255,255,0.06), transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 10);
    rotateX.set((0.5 - py) * 10);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={prefersReducedMotion ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/60 transition-colors duration-300 ${accent.border}`}
      >
        <motion.div
          className="pointer-events-none absolute inset-0 z-10"
          style={{ background }}
        />

        {/* Visual */}
        <div className={`relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br ${accent.grad} to-transparent`}>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:28px_28px] opacity-60" />
          <motion.div
            className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-border-strong bg-surface-elevated/80 backdrop-blur-sm"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.08, rotate: 3 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Icon className={`h-9 w-9 ${accent.text}`} />
          </motion.div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-6">
          <span className={`font-mono text-xs uppercase tracking-[0.15em] ${accent.text}`}>
            {project.category}
          </span>
          <h3 className="mt-2 text-xl font-semibold text-foreground">{project.title}</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-4 border-t border-border pt-5">
            <Link
              href={`/projects/${project.slug}`}
              data-cursor-hover
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
            >
              View Case Study
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                aria-label={`${project.title} on GitHub`}
                className="ml-auto text-muted transition-colors hover:text-foreground"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
