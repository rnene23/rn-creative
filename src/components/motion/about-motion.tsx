"use client";

import { motion, stagger, useReducedMotion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";
import { motionTokens } from "@/components/motion/tokens";

/**
 * About page motion (public/images/About.jpg, 2026-12-27). Motion only.
 * With reduced motion (MotionConfig "user", plus useReducedMotion for the
 * clip and blink effects) everything is simply shown.
 */

const { ease, duration, speed } = motionTokens;
const once = { once: true, amount: 0.4 } as const;

/** The lime line on the hero seam: draws down from the top as the page opens. */
export function SeamLine({ className }: { className?: string }) {
  return (
    <motion.span
      aria-hidden="true"
      className={cn("origin-top", className)}
      initial={{ scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ duration: duration.intro, ease, delay: 0.15 * speed }}
    />
  );
}

export type CodeLine = { text: string; tone?: "comment" | "tag" };

const typing: Variants = {
  hidden: {},
  show: { transition: { delayChildren: stagger(0.12 * speed, { startDelay: 0.2 * speed }) } },
};
const typedLine: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  show: { clipPath: "inset(0 0% 0 0)", transition: { duration: duration.settle, ease } },
};

/** The Front-end code sample: types in line by line once in view, then a caret blinks. */
export function CodeLines({ lines, className }: { lines: CodeLine[]; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.pre
      aria-hidden="true"
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={once}
      variants={typing}
    >
      {lines.map((line, index) => (
        <motion.span
          key={index}
          variants={typedLine}
          className={cn(
            "block whitespace-pre",
            line.tone === "comment" && "text-white/55",
            line.tone === "tag" && "text-brand-lime",
          )}
        >
          {line.text}
          {index === lines.length - 1 ? (
            <motion.span
              className="ml-1 inline-block h-[1.1em] w-[0.55ch] translate-y-[0.15em] bg-brand-lime"
              animate={reduce ? undefined : { opacity: [1, 1, 0, 0] }}
              transition={{ duration: 1.1, repeat: Infinity, times: [0, 0.5, 0.5, 1], ease: "linear" }}
            />
          ) : null}
        </motion.span>
      ))}
    </motion.pre>
  );
}

const wipe: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  // order < 0: reduced motion, open at once.
  show: (order: number) => ({
    clipPath: "inset(0 0% 0 0)",
    transition: order < 0 ? { duration: 0 } : { duration: duration.reveal, ease, delay: 0.2 * speed + order * 0.1 * speed },
  }),
};

/**
 * An Experience bar: wipes open from its start year, rows one after another.
 * It follows the "show" of the Reveal around the table, so it must sit inside one.
 */
export function GrowBar({
  children,
  className,
  style,
  order = 0,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  order?: number;
}) {
  const reduce = useReducedMotion();
  return (
    // The same variants on the server and the client (useReducedMotion is unknown on the server, so switching them off
    // made the first render differ: hydration mismatch, fixed 2027-01-02). Reduced motion only makes the wipe instant.
    <motion.span className={className} style={style} variants={wipe} custom={reduce ? -1 : order}>
      {children}
    </motion.span>
  );
}

/** A tool layer: rises from below and settles onto the layer above it. */
export function StackLayer({
  children,
  className,
  order = 0,
}: {
  children: React.ReactNode;
  className?: string;
  order?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 64 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: duration.reveal, ease, delay: order * 0.15 * speed }}
    >
      {children}
    </motion.div>
  );
}

/**
 * The grid on the ink half of the About hero (redesign, 2026-12-27 23:36):
 * 1px lines in --ink-line, 160px apart from the seam (so a line sits under
 * the lime seam line) and 6 rows that divide the band evenly. Fades in as the
 * page opens.
 */
export function HeroGrid({ className }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      className={cn(
        "bg-[linear-gradient(to_right,var(--ink-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--ink-line)_1px,transparent_1px)] bg-[size:160px_calc(100%/6)] bg-[position:left_center]",
        className,
      )}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: duration.intro, ease, delay: 0.3 * speed }}
    />
  );
}
