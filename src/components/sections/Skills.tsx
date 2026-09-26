"use client";

import { StaggerGroup, staggerItem } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillGroups } from "@/data/skills";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  Bot,
  Code2,
  Database,
  Megaphone,
  ShoppingBag,
  Terminal,
  Workflow,
} from "lucide-react";

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  Programming: Terminal,
  Frontend: Code2,
  Backend: Database,
  "AI & Data": Bot,
  Automation: Workflow,
  "E-commerce": ShoppingBag,
  "Digital Marketing": Megaphone,
};

const SPAN_CLASSES = [
  "sm:col-span-2",
  "sm:col-span-1",
  "sm:col-span-1",
  "sm:col-span-2",
  "sm:col-span-1",
  "sm:col-span-1",
  "sm:col-span-2",
];

export function Skills() {
  return (
    <section id="skills" className="relative py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="Capabilities"
          title="Skills & Tech Stack"
          description="Grouped by domain — from core programming to the business tools I use to ship real products."
        />

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = CATEGORY_ICONS[group.category] ?? Code2;
            return (
              <motion.div
                key={group.category}
                variants={staggerItem}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border border-border bg-surface/60 p-6 transition-colors hover:border-accent/40",
                  SPAN_CLASSES[i % SPAN_CLASSES.length]
                )}
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-strong bg-surface-elevated text-accent transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-foreground">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-border-strong bg-surface px-3.5 py-1.5 text-sm text-muted transition-all duration-300 hover:border-accent hover:text-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}
