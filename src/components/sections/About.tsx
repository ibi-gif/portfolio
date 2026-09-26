"use client";

import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/portfolio";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const TERMINAL_LINES = [
  { prompt: "$", text: "whoami" },
  { text: "ibrahim_javed_abbasi", muted: true },
  { prompt: "$", text: "cat focus.json" },
  { text: "{", muted: true },
  { text: '  "ai": "RAG systems, LLM apps",', muted: true },
  { text: '  "dev": "Python + React, full-stack",', muted: true },
  { text: '  "automation": "Python workflows",', muted: true },
  { text: '  "business": "e-commerce + digital marketing"', muted: true },
  { text: "}", muted: true },
  { prompt: "$", text: "status" },
  { text: "building intelligent products — online.", muted: true },
];

function Terminal() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;
    if (visibleLines >= TERMINAL_LINES.length) return;
    const timer = setTimeout(() => setVisibleLines((v) => v + 1), 220);
    return () => clearTimeout(timer);
  }, [started, visibleLines]);

  return (
    <motion.div
      onViewportEnter={() => setStarted(true)}
      viewport={{ once: true, margin: "-100px" }}
      className="overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl shadow-black/40"
    >
      <div className="flex items-center gap-1.5 border-b border-border bg-surface-elevated px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-subtle">ibrahim@portfolio</span>
      </div>
      <div className="min-h-[280px] p-5 font-mono text-[13px] leading-relaxed">
        {TERMINAL_LINES.slice(0, visibleLines).map((line, i) => (
          <div key={i} className={line.muted ? "text-muted" : "text-foreground"}>
            {line.prompt && <span className="mr-2 text-accent">{line.prompt}</span>}
            {line.text}
          </div>
        ))}
        {visibleLines < TERMINAL_LINES.length && (
          <span className="inline-block h-4 w-2 animate-pulse bg-accent align-middle" />
        )}
      </div>
    </motion.div>
  );
}

export function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="About"
          title="AI, code, and the business behind them"
          description="How my background in artificial intelligence, development, and e-commerce fits together."
        />

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6">
            {profile.aboutStory.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p className="text-base leading-relaxed text-muted sm:text-lg">{paragraph}</p>
              </Reveal>
            ))}

            <Reveal delay={0.3}>
              <div className="mt-4 rounded-2xl border border-border bg-surface/60 p-6">
                <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  What makes me different?
                </h3>
                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  {profile.differentiator}
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal direction="right">
            <Terminal />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
