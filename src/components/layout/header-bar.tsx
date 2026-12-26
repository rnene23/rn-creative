"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { cn } from "@/lib/utils";
import { motionTokens } from "@/components/motion/tokens";

/**
 * The header pill. It drops in on load, and once the page scrolls it turns
 * more opaque, settles a touch smaller and a soft shadow blooms (1s, smooth
 * curve), so it reads over the content below.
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
      className={cn(
        "transition-[background-color,box-shadow,scale] duration-1000 ease-smooth data-scrolled:scale-[0.985] data-scrolled:bg-white/92 data-scrolled:shadow-soft-lg motion-reduce:data-scrolled:scale-100",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
