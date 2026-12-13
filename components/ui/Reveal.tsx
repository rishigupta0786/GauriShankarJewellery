"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  className?: string;
  once?: boolean;
  as?: "div" | "section" | "li" | "p" | "span";
};

/** Fade + rise when scrolled into view. */
export function Reveal({ children, delay = 0, y = 40, x = 0, className, once = true, as = "div" }: Props) {
  const M = motion[as] as typeof motion.div;
  return (
    <M
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
    >
      {children}
    </M>
  );
}

/** Headline that rises word by word (masked), à la editorial sites. */
export function SplitWords({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  wordClassName = "",
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  /** Applied to each word (needed for background-clip:text gradients, which break on a parent of transformed children). */
  wordClassName?: string;
}) {
  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const word: Variants = {
    hidden: { y: "110%", rotate: 4 },
    show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease: EASE } },
  };
  return (
    <motion.span
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className={className}
      aria-label={text}
    >
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]" aria-hidden>
          <motion.span variants={word} className={`inline-block will-change-transform ${wordClassName}`}>
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
