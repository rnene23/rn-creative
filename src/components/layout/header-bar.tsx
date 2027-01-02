"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { cn } from "@/lib/utils";
import { motionTokens } from "@/components/motion/tokens";

/**
 * The full-width header bar (home redesign, 2026-12-28 03:14). It drops in on load.
 *
 * Frost site (2027-01-02, after the dashboard): the bar itself is clear and its capsules (the nav track, the theme
 * toggle, the CTA) carry the surfaces, so they read over both the grey bands and the ink half of the About hero. Once
 * the page scrolls past 24px the solid panel grey and a hairline fade in behind them, as the dashboard's panels are solid (1s, smooth curve), marked data-scrolled. The dark
 * tone it used to take over the ink bands (data-header-ink) is gone with the bands.
 *
 * At the top of the page the bar sits 12px lower, inside the hero window (2027-01-02, the user's request); once the
 * page scrolls it glides back up to the top edge with the panel wash (1s, smooth curve; instant with reduced motion).
 */
export function HeaderBar({ children, className }: { children: React.ReactNode; className?: string }) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <motion.div
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: motionTokens.duration.intro, ease: motionTokens.ease }}
      data-scrolled={scrolled || undefined}
      className={cn("translate-y-3 border-b border-transparent bg-transparent transition-[background-color,border-color,translate] duration-1000 ease-smooth data-scrolled:translate-y-0 data-scrolled:border-frost-line data-scrolled:bg-dash-panel motion-reduce:transition-[background-color,border-color]", className)}
    >
      {children}
    </motion.div>
  );
}
