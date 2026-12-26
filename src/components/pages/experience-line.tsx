"use client";

import { motion } from "motion/react";
import { motionTokens } from "@/components/motion/tokens";

/** Vertical timeline rule that draws from the top when it scrolls into view. */
export function ExperienceLine() {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.2 * motionTokens.speed, ease: motionTokens.ease }}
      className="absolute top-2 bottom-2 left-[calc(0.375rem-0.5px)] w-px origin-top bg-border"
    />
  );
}
