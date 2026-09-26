"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const KEYWORDS = ["AI", "CODE", "AUTOMATION", "COMMERCE"];

export function Preloader() {
  const [phase, setPhase] = useState<"name" | "keywords" | "done">("name");
  const [keywordIndex, setKeywordIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    document.body.style.overflow = "hidden";

    const nameTimer = setTimeout(() => setPhase("keywords"), 650);

    return () => {
      clearTimeout(nameTimer);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (phase !== "keywords") return;

    if (keywordIndex >= KEYWORDS.length) {
      const doneTimer = setTimeout(() => {
        setPhase("done");
        document.body.style.overflow = "";
      }, 200);
      return () => clearTimeout(doneTimer);
    }

    const timer = setTimeout(() => setKeywordIndex((i) => i + 1), 260);
    return () => clearTimeout(timer);
  }, [phase, keywordIndex]);

  if (prefersReducedMotion || phase === "done") return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[200] flex items-center justify-center bg-background"
        exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }}
      >
        <div className="relative flex flex-col items-center gap-6">
          <AnimatePresence mode="wait">
            {phase === "name" && (
              <motion.span
                key="name"
                initial={{ opacity: 0, letterSpacing: "0.4em" }}
                animate={{ opacity: 1, letterSpacing: "0.15em" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono text-sm uppercase text-muted"
              >
                Ibrahim
              </motion.span>
            )}
            {phase === "keywords" && keywordIndex < KEYWORDS.length && (
              <motion.span
                key={KEYWORDS[keywordIndex]}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
              >
                {KEYWORDS[keywordIndex]}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
