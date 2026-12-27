"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/components/motion/gsap";
import { motionOk, motionTokens } from "@/components/motion/tokens";

type SplitPortraitProps = { children: React.ReactNode; className?: string };

/**
 * About portrait on the seam: the grey half (data-split="design") and the
 * colour half (data-split="build") open outward from the centre line. A
 * wrapper marked data-split-drift, if there is one, rises slowly as the hero
 * scrolls away. With reduced motion the halves are simply shown.
 */
export function SplitPortrait({ children, className }: SplitPortraitProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(motionOk, () => {
        const q = gsap.utils.selector(scope);
        const k = motionTokens.speed;
        const defaults = {
          duration: motionTokens.duration.intro,
          ease: motionTokens.gsapEase,
          delay: 0.3 * k,
        };
        gsap.fromTo(
          q('[data-split="design"]'),
          { clipPath: "inset(0% 50% 0% 50%)" },
          { clipPath: "inset(0% 50% 0% 0%)", ...defaults },
        );
        gsap.fromTo(
          q('[data-split="build"]'),
          { clipPath: "inset(0% 50% 0% 50%)" },
          { clipPath: "inset(0% 0% 0% 50%)", ...defaults },
        );
        const drift = q("[data-split-drift]");
        if (!drift.length) return;
        gsap.to(drift, {
          yPercent: -5,
          ease: "none",
          scrollTrigger: {
            trigger: scope.current,
            start: "top center",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope },
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
