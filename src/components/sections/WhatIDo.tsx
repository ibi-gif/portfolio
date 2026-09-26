"use client";

import { StaggerGroup, staggerItem } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";
import {
  BrainCircuit,
  Code2,
  Megaphone,
  Network,
  ShoppingBag,
  Workflow,
} from "lucide-react";
import { motion } from "framer-motion";

const ICONS: Record<string, React.ElementType> = {
  "brain-circuit": BrainCircuit,
  network: Network,
  "code-2": Code2,
  workflow: Workflow,
  "shopping-bag": ShoppingBag,
  megaphone: Megaphone,
};

export function WhatIDo() {
  return (
    <section id="what-i-do" className="relative py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="What I Do"
          title="Capabilities I bring to a project"
          description="A practical mix of AI, engineering, automation, and business execution."
        />

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = ICONS[service.icon] ?? Code2;
            return (
              <motion.div
                key={service.title}
                variants={staggerItem}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group rounded-2xl border border-border bg-surface/60 p-7 transition-colors hover:border-accent/40"
              >
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-border-strong bg-surface-elevated text-accent transition-transform duration-300 group-hover:scale-110 group-hover:text-accent-2">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="text-lg font-semibold text-foreground">{service.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{service.description}</p>
              </motion.div>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}
