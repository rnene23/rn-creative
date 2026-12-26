"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/components/motion/gsap";
import { motionOk } from "@/components/motion/tokens";

/** How far the lime blocks slip behind their words, in px at full reach. */
const SHIFT = 12;
/** Headline tilt at full reach, in degrees. */
const TILT_X = 6;
const TILT_Y = 8;
/** How far the background grid drifts, in px at full reach. */
const GRID_DRIFT = 10;
// Only where there is a precise pointer to follow.
const QUERY = `(hover: hover) and (pointer: fine) and ${motionOk}`;

/**
 * Highlight parallax (option I, chosen 2026-12-27). As the cursor moves over
 * the hero, the headline tilts toward it, the lime blocks slip behind their
 * words like print out of register, and the background grid drifts with it.
 * Children mark the parts: data-hero-title (the h1), data-hero-block (each
 * lime block) and data-hero-grid-drift (the grid's wrapper). Mouse and
 * trackpad only; nothing moves on touch or with reduced motion.
 */
export function HeroParallax({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(QUERY, () => {
        const el = scope.current;
        const q = gsap.utils.selector(scope);
        const title = q("[data-hero-title]")[0];
        const blocks = q("[data-hero-block]");
        const grid = q("[data-hero-grid-drift]")[0];
        if (!el || !title) return;

        gsap.set(title, { transformPerspective: 1000 });
        // Pointer tracking stays quick (0.6s) rather than playing at 2x.
        const to = (target: Element, prop: string) => gsap.quickTo(target, prop, { duration: 0.6, ease: "power3.out" });
        const tilt = { x: to(title, "rotationX"), y: to(title, "rotationY") };
        // The second block reaches a little further, so the two move apart.
        const slips = blocks.map((block, i) => ({ x: to(block, "x"), y: to(block, "y"), depth: i ? 1 : 0.8 }));
        const drift = grid ? { x: to(grid, "x"), y: to(grid, "y") } : null;

        const apply = (ux: number, uy: number) => {
          tilt.x(-uy * TILT_X);
          tilt.y(ux * TILT_Y);
          for (const s of slips) {
            s.x(-ux * SHIFT * s.depth);
            s.y(-uy * SHIFT * 0.6 * s.depth);
          }
          drift?.x(ux * GRID_DRIFT);
          drift?.y(uy * GRID_DRIFT);
        };

        const move = (event: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          const head = title.getBoundingClientRect();
          // -1 to 1 across the hero's width, and around the headline's middle.
          const ux = gsap.utils.clamp(-1, 1, ((event.clientX - rect.left) / rect.width) * 2 - 1);
          const uy = gsap.utils.clamp(-1, 1, (event.clientY - (head.top + head.height / 2)) / 360);
          apply(ux, uy);
        };
        const leave = () => apply(0, 0);

        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        return () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        };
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
