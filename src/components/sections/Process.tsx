"use client";

import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/services";
import { motion } from "framer-motion";

export function Process() {
  return (
    <section id="process" className="relative py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="How I Work"
          title="My development process"
          description="I approach every build from both a technical and a business perspective."
        />

        <div className="relative mt-16">
          <div className="absolute left-4 top-4 bottom-4 w-px bg-gradient-to-b from-accent via-border to-transparent sm:left-1/2 sm:hidden" />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="relative h-full overflow-hidden rounded-2xl border border-border bg-surface/60 p-7 pl-10 transition-colors hover:border-accent/40 sm:pl-7"
                >
                  <span className="absolute -right-2 -top-2 font-mono text-6xl font-bold text-foreground/5">
                    {step.step}
                  </span>
                  <span className="absolute left-4 top-8 h-2 w-2 rounded-full bg-accent sm:hidden" />
                  <span className="font-mono text-xs text-accent">{step.step}</span>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
