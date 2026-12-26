"use client";

import { motion, stagger, type Variants } from "motion/react";
import { cn } from "@/lib/utils";
import { motionTokens, smooth } from "@/components/motion/tokens";

const { ease, duration, rise } = motionTokens;

/** Fade and rise in. Used by every scroll reveal so they all move alike. */
export const riseIn: Variants = {
  hidden: { opacity: 0, y: rise },
  show: { opacity: 1, y: 0, transition: { duration: duration.reveal, ease } },
};

const container: Variants = {
  hidden: {},
  show: { transition: { delayChildren: stagger(motionTokens.stagger) } },
};

// Reveal once, when a third of the element is in view.
const viewport = { once: true, amount: 0.3 } as const;

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

/** Fades and rises its content in when it scrolls into view. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={riseIn}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

const lists = { ul: motion.ul, ol: motion.ol } as const;

type StaggerListProps = {
  as?: keyof typeof lists;
  children: React.ReactNode;
  className?: string;
};

/** List whose StaggerItem children reveal one after another. */
export function StaggerList({ as = "ul", children, className }: StaggerListProps) {
  const List = lists[as];
  return (
    <List
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={container}
    >
      {children}
    </List>
  );
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.li className={className} variants={riseIn}>
      {children}
    </motion.li>
  );
}

/**
 * Card that lifts 4px on hover as a soft shadow blooms (CSS smooth-card), and
 * passes a "hover" state to HoverTile inside it. With press, it also presses
 * in softly on tap: use it when the card is a link.
 */
export function HoverCard({
  children,
  className,
  press = false,
}: {
  children: React.ReactNode;
  className?: string;
  press?: boolean;
}) {
  return (
    <motion.article className={cn("smooth-card", press && "smooth-press", className)} whileHover="hover">
      {children}
    </motion.article>
  );
}

/** Icon tile that tilts and grows slightly while its HoverCard is hovered, on the smooth curve. */
export function HoverTile({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={{ hover: { rotate: -6, scale: 1.06, transition: smooth(duration.card) } }}
      transition={smooth(duration.card)}
    >
      {children}
    </motion.div>
  );
}
