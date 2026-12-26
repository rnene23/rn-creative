"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/components/motion/gsap";
import { motionOk, motionTokens } from "@/components/motion/tokens";

/** Lens radius in px. */
const RADIUS = 150;
// Only where there is a precise pointer to follow and motion is welcome.
const QUERY = `(hover: hover) and (pointer: fine) and ${motionOk}`;

type HeroLensProps = {
  /** The hero text as rendered on the page. */
  children: React.ReactNode;
  /** The same hero text drawn as a spec, shown inside the lens. Same layout as children. */
  spec: React.ReactNode;
};

/**
 * Fidelity lens: a circle follows the cursor over the hero and shows the
 * design's spec underneath. The spec copy is laid exactly over the page copy
 * and clipped to the circle. Touch screens and reduced motion get no lens.
 */
export function HeroLens({ children, spec }: HeroLensProps) {
  const root = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(QUERY);
    const update = () => setEnabled(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useGSAP(
    () => {
      const el = root.current;
      if (!enabled || !el) return;
      const ease = motionTokens.gsapEase;
      gsap.set(el, { "--lens-x": "50%", "--lens-y": "50%", "--lens-r": "0px", "--lens-a": 0 });
      // quickTo smooths a plain point; each update writes it to the CSS variables.
      // It tracks the cursor, so it stays quick (0.5s) rather than playing at 2x.
      const point = { x: 0, y: 0 };
      const apply = () => {
        el.style.setProperty("--lens-x", `${point.x}px`);
        el.style.setProperty("--lens-y", `${point.y}px`);
      };
      const toX = gsap.quickTo(point, "x", { duration: 0.5, ease, onUpdate: apply });
      const toY = gsap.quickTo(point, "y", { duration: 0.5, ease, onUpdate: apply });
      let inside = false;

      const move = (event: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        if (!inside) {
          // Start at the cursor rather than sliding in from the last spot.
          point.x = x;
          point.y = y;
          toX(x, x);
          toY(y, y);
          apply();
          gsap.to(el, { "--lens-r": `${RADIUS}px`, "--lens-a": 1, duration: motionTokens.duration.button, ease, overwrite: "auto" });
          inside = true;
        }
        toX(x);
        toY(y);
      };
      const leave = () => {
        inside = false;
        gsap.to(el, { "--lens-r": "0px", "--lens-a": 0, duration: motionTokens.duration.button * 0.6, ease: "power2.in", overwrite: "auto" });
      };

      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    },
    { scope: root, dependencies: [enabled] },
  );

  return (
    <div ref={root} className="relative">
      {children}
      {enabled ? (
        <div aria-hidden="true" inert className="pointer-events-none absolute inset-0">
          {/* The spec, on ink with a fine lime grid (one eighth of the hero grid), clipped to the lens.
              The ink reaches 6rem past the text above and below, so the lens is never cut flat. */}
          <div className="absolute inset-x-0 -inset-y-24 bg-brand-ink bg-[linear-gradient(to_right,color-mix(in_srgb,var(--brand-lime)_14%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--brand-lime)_14%,transparent)_1px,transparent_1px)] bg-[size:24.25px_24.25px] bg-[position:center_top] [clip-path:circle(var(--lens-r)_at_var(--lens-x)_calc(var(--lens-y)+6rem))]">
            <div className="absolute inset-x-0 top-24">{spec}</div>
          </div>
          {/* Ring and label. */}
          <div className="absolute top-(--lens-y) left-(--lens-x) size-[calc(var(--lens-r)*2)] -translate-1/2 rounded-full opacity-(--lens-a) shadow-xl ring-2 ring-brand-ink" />
          <span
            className="absolute top-[calc(var(--lens-y)+var(--lens-r)+12px)] left-(--lens-x) -translate-x-1/2 rounded-full bg-brand-ink px-2.5 py-1 text-caption font-medium whitespace-nowrap text-white opacity-(--lens-a)"
          >
            Spec view
          </span>
        </div>
      ) : null}
    </div>
  );
}
