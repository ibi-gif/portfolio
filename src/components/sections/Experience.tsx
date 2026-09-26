"use client";

import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="relative py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Where I've applied this in practice"
          description="Hands-on work at the intersection of e-commerce, marketing, and web development."
        />

        <div className="relative mt-16 max-w-3xl">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border sm:left-[11px]" />

          {experience.map((entry, i) => (
            <Reveal key={i} delay={i * 0.1} className="relative mb-12 pl-8 sm:pl-12 last:mb-0">
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 + 0.2 }}
                className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-accent bg-background sm:h-[23px] sm:w-[23px] sm:top-0"
              >
                <span className="absolute inset-1 rounded-full bg-accent" />
              </motion.span>

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-semibold text-foreground sm:text-2xl">
                  {entry.role}
                </h3>
                <span className="font-mono text-xs text-accent">
                  {entry.start} — {entry.end}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-muted">
                {entry.company} · {entry.location}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {entry.summary}
              </p>

              <ul className="mt-4 flex flex-col gap-2.5">
                {entry.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-muted">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
