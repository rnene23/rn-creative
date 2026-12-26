"use client";

import { MotionConfig } from "motion/react";
import { motionTokens } from "@/components/motion/tokens";

/**
 * Site-wide Motion settings. reducedMotion "user" turns transform and layout
 * animations off when the visitor prefers reduced motion; fades still run.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: motionTokens.duration.reveal, ease: motionTokens.ease }}
    >
      {children}
    </MotionConfig>
  );
}
