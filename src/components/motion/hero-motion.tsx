"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/components/motion/gsap";
import { motionOk, motionTokens } from "@/components/motion/tokens";

/**
 * GSAP intro for the hero. Children mark their parts with data attributes:
 * - data-hero-title: the h1, split into words that rise out of a mask
 * - data-hero-highlight: lime blocks that wipe in from the left
 * - data-hero-item: intro, buttons and slider, which rise in after the title
 * - data-hero-grid: the background grid, which drifts as the hero scrolls away
 * Parts marked data-hero-reveal stay hidden in CSS until this runs (globals.css).
 */
export function HeroMotion({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(motionOk, () => {
        const q = gsap.utils.selector(scope);
        const ease = motionTokens.gsapEase;
        const { intro, reveal } = motionTokens.duration;
        const k = motionTokens.speed;
        const title = q("[data-hero-title]")[0];
        if (!title) return;

        gsap.set(q("[data-hero-reveal]"), { autoAlpha: 1 });

        const tl = gsap.timeline({ defaults: { ease } });
        // Split after fonts load, and again on resize, so lines stay right.
        SplitText.create(title, {
          type: "words",
          mask: "words",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.words, {
              yPercent: 110,
              duration: intro,
              stagger: motionTokens.stagger,
              ease,
            });
          },
        });
        tl.fromTo(
          q("[data-hero-highlight]"),
          { clipPath: "inset(0% 100% 0% 0%)" },
          // Cleared once shown, so the clip does not cut the lime block when the parallax slips it.
          { clipPath: "inset(0% 0% 0% 0%)", duration: reveal, stagger: 0.15 * k, clearProps: "clipPath" },
          0.35 * k,
        ).from(
          q("[data-hero-item]"),
          { autoAlpha: 0, y: 40, duration: intro, stagger: 0.12 * k },
          0.7 * k,
        );

        const grid = q("[data-hero-grid]")[0];
        if (grid) {
          gsap.to(grid, {
            yPercent: 18,
            ease: "none",
            scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: true },
          });
        }
      });
    },
    { scope },
  );

  return (
    <div ref={scope} className="relative">
      {children}
    </div>
  );
}
