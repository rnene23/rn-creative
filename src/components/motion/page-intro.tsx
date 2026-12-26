"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/components/motion/gsap";
import { motionOk, motionTokens } from "@/components/motion/tokens";

type PageIntroProps = { children: React.ReactNode; className?: string };

/**
 * GSAP intro for a page header, matching the home hero:
 * - data-intro-title: split into words that rise out of a mask
 * - data-intro-item: rises in after the title, one after another
 * Parts marked data-intro-reveal stay hidden in CSS until this runs (globals.css).
 */
export function PageIntro({ children, className }: PageIntroProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(motionOk, () => {
        const q = gsap.utils.selector(scope);
        const ease = motionTokens.gsapEase;
        gsap.set(q("[data-intro-reveal]"), { autoAlpha: 1 });
        const title = q("[data-intro-title]")[0];
        if (title) {
          SplitText.create(title, {
            type: "words",
            mask: "words",
            autoSplit: true,
            // Words rise out of a mask and untilt slightly as they land.
            onSplit: (self) =>
              gsap.from(self.words, {
                yPercent: 110,
                rotate: 4,
                opacity: 0.2,
                duration: motionTokens.duration.intro,
                stagger: 0.09 * motionTokens.speed,
                ease,
              }),
          });
        }
        const items = q("[data-intro-item]");
        if (items.length) {
          gsap.from(items, { autoAlpha: 0, y: motionTokens.rise, duration: motionTokens.duration.intro, stagger: 0.1 * motionTokens.speed, ease, delay: 0.35 * motionTokens.speed });
        }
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
