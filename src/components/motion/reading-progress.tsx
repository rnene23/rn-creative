"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin ink bar at the top of the window that fills as the page is read. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-brand-ink"
    />
  );
}
