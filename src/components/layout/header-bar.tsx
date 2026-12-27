"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { cn } from "@/lib/utils";
import { motionTokens } from "@/components/motion/tokens";

/**
 * The header pill. It drops in on load, and once the page scrolls it turns
 * more opaque, settles a touch smaller and a soft shadow blooms (1s, smooth
 * curve), so it reads over the content below.
 *
 * Reversed tones (2026-12-28, the user's request): over a dark band (any
 * element marked data-header-ink, such as the home hero) the bar is light,
 * and over the light page it takes the ink tone: data-tone="ink" on this bar,
 * which the children read as group-data-[tone=ink]/header. Pages that open on
 * a dark band start light, so the first paint matches before anything is measured.
 */
export function HeaderBar({ children, className }: { children: React.ReactNode; className?: string }) {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  // Pages that open on a dark band (home hero, the Work, Contact and About headers) start with the light bar, so the first paint matches.
  const [onInk, setOnInk] = useState(pathname === "/" || pathname === "/work" || pathname === "/contact" || pathname === "/about");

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
      data-tone={onInk ? undefined : "ink"}
      className={cn(
        "group/header bg-white/95 transition-[background-color,box-shadow,scale] duration-1000 ease-smooth data-scrolled:scale-[0.985] data-scrolled:shadow-soft-lg data-scrolled:not-data-[tone=ink]:bg-white/97 data-[tone=ink]:bg-ink-raised/92 motion-reduce:data-scrolled:scale-100",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
