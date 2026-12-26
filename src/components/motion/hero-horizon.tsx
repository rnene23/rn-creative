"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/components/motion/gsap";
import { motionOk } from "@/components/motion/tokens";

/** Floor cell size in px. */
const CELL = 97;
/** Floor drift when the cursor is still, in px a second. */
const IDLE_SPEED = 24;
/** Extra drift at full cursor speed, in px a second. */
const RUSH_SPEED = 520;
// The vanishing point follows only a precise pointer.
const POINTER_QUERY = "(hover: hover) and (pointer: fine)";

/**
 * Horizon grid (option O, chosen 2026-12-27): a grid floor running from the
 * top of its box to a horizon. With motion welcome the floor drifts toward the
 * viewer; with a mouse the vanishing point follows the cursor across the hero
 * and the floor speeds up as the cursor moves. Reduced motion gets the still floor.
 * Place it in a relative box whose top edge is the horizon.
 */
export function HeroHorizon() {
  const wrap = useRef<HTMLDivElement>(null);
  const floor = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = wrap.current;
    const plane = floor.current;
    if (!el || !plane) return;
    const mm = gsap.matchMedia();

    mm.add(motionOk, () => {
      const hero = el.closest("section") ?? el;
      const fine = window.matchMedia(POINTER_QUERY).matches;
      // Vanishing point as a share of the width; 0.5 is the centre.
      const point = { x: 0.5 };
      // Pointer tracking stays quick (0.6s) rather than playing at 2x.
      const toX = gsap.quickTo(point, "x", { duration: 0.6, ease: "power3.out" });
      let offset = 0;
      let speed = IDLE_SPEED;
      let lastX: number | null = null;
      let rush = 0;

      const move = (event: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        toX(Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)));
        if (lastX !== null) rush += Math.abs(event.clientX - lastX);
        lastX = event.clientX;
      };
      const leave = () => {
        toX(0.5);
        lastX = null;
      };

      const tick = (_time: number, deltaMs: number) => {
        const dt = Math.min(0.05, deltaMs / 1000);
        // Cursor speed, 0 to 1, from the distance moved this frame.
        const move = dt > 0 ? Math.min(1, rush / (dt * 1600)) : 0;
        rush = 0;
        speed += (IDLE_SPEED + move * RUSH_SPEED - speed) * (1 - Math.pow(0.02, dt));
        offset = (offset + speed * dt) % CELL;
        const width = el.offsetWidth;
        el.style.perspectiveOrigin = `${(point.x * 100).toFixed(2)}% 0px`;
        plane.style.backgroundPosition = `${((0.5 - point.x) * width * 0.3).toFixed(1)}px ${offset.toFixed(2)}px`;
      };

      // Run only while the floor is on screen.
      let running = false;
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && !running) gsap.ticker.add(tick);
        if (!entry.isIntersecting && running) gsap.ticker.remove(tick);
        running = entry.isIntersecting;
      });
      observer.observe(el);
      if (fine) {
        hero.addEventListener("pointermove", move);
        hero.addEventListener("pointerleave", leave);
      }

      return () => {
        observer.disconnect();
        gsap.ticker.remove(tick);
        hero.removeEventListener("pointermove", move);
        hero.removeEventListener("pointerleave", leave);
        el.style.perspectiveOrigin = "";
        plane.style.backgroundPosition = "";
      };
    });

    return () => mm.revert();
  });

  return (
    <div
      ref={wrap}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[36rem] overflow-hidden [mask-image:linear-gradient(to_bottom,black_55%,transparent)] [perspective-origin:50%_0px] [perspective:520px]"
    >
      {/* The floor: 1px lines every 97px (half the old 194px grid), tipped back to the horizon,
          fading out toward it. Its depth (about 385px) stays under the 520px perspective: lines magnify at most about 4x near the viewer, so the closest lines stay crisp. */}
      <div
        ref={floor}
        className="absolute top-0 -left-[150%] h-[25rem] w-[400%] origin-top [transform:rotateX(74deg)] bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:97px_97px] bg-[position:0_0] [mask-image:linear-gradient(to_bottom,transparent,black_22%)]"
      />
    </div>
  );
}
