"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  splitBy?: "word" | "char";
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

/** Word/character stagger reveal used for hero and section headlines. */
export function TextReveal({
  text,
  className,
  delay = 0,
  splitBy = "word",
  as: Tag = "span",
}: TextRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const units = splitBy === "word" ? text.split(" ") : text.split("");

  if (prefersReducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: splitBy === "word" ? 0.09 : 0.025, delayChildren: delay },
    },
  };

  const child: Variants = {
    hidden: { opacity: 0, y: "100%" },
    visible: {
      opacity: 1,
      y: "0%",
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const MotionTag = motion[Tag] as typeof motion.div;

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={container}
      aria-label={text}
    >
      {units.map((unit, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-top"
          aria-hidden="true"
        >
          <motion.span className="inline-block" variants={child}>
            {unit === "" ? " " : unit}
            {splitBy === "word" && i < units.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
