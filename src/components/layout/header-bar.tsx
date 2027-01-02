"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { cn } from "@/lib/utils";
import { motionTokens } from "@/components/motion/tokens";

/**
 * The full-width header bar (home redesign, 2026-12-28 03:14). It drops in on
 * load, and once the page scrolls a soft shadow blooms (1s, smooth curve), so
 * it reads over the content below.
 *
 * Tone (2026-12-28, reversed back at the user's request to match Home.jpg):
 * over a dark band (any element marked data-header-ink, such as the home hero)
 * the bar is dark, data-tone="ink", which the children read as
 * group-data-[tone=ink]/header; over the light page it is light. Pages that
 * open on a dark band start dark, so the first paint matches before anything is measured.
 */
export function HeaderBar({ children, className }: { children: React.ReactNode; className?: string }) {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  // Pages that open on a dark band (home hero, the Work, Contact and About headers) start with the dark bar, so the first paint matches.
  const [onInk, setOnInk] = useState(false);

  // Dark while the bar's middle line is inside a band.
  const measure = useCallback(() => {
    const bar = ref.current;
    if (!bar) return;
    const box = bar.getBoundingClientRect();
    const middle = box.top + box.height / 2;
    const over = Array.from(document.querySelectorAll("[data-header-ink]")).some((band) => {
      const rect = band.getBoundingClientRect();
      return rect.top <= middle && rect.bottom >= middle;
    });
    setOnInk(over);
  }, []);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 24);
    measure();
  });

  // Measure again after a page change (the new page swaps in during the view transition) and on resize.
  useEffect(() => {
    const frame = requestAnimationFrame(measure);
    const late = window.setTimeout(measure, 500);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(late);
      window.removeEventListener("resize", measure);
    };
  }, [pathname, measure]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: motionTokens.duration.intro, ease: motionTokens.ease }}
      data-scrolled={scrolled || undefined}
      data-tone={onInk ? "ink" : undefined}
      className={cn(
        // Frost site (2027-01-02): the bar itself is clear; its capsules carry the surfaces, and a soft panel wash fades in on scroll.
        "group/header bg-transparent transition-[background-color] duration-1000 ease-smooth data-scrolled:bg-dash-panel/70",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
