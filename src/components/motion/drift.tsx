"use client";

import { useEffect, useRef } from "react";

/** Up to 6px per layer at depth 1: the "subtle" strength approved in the preview. */
const AMPLITUDE = 6;

/**
 * Cursor drift (approved 2026-12-26, subtle): while the mouse moves over this
 * area, every child marked data-depth drifts toward the cursor by
 * depth x 6px (negative depths drift the other way), then eases back to rest
 * when the mouse leaves. It uses the CSS translate property, so it adds to
 * any transform GSAP or Motion sets.
 * Only with a mouse or trackpad, and never with reduced motion.
 */
export function Drift({ children, className }: { children: React.ReactNode; className?: string }) {
  const area = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = area.current;
    if (!root) return;
    const allowed = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const layers = () => [...root.querySelectorAll<HTMLElement>("[data-depth]")];
    const place = (x: number, y: number) => {
      for (const layer of layers()) {
        const depth = Number(layer.dataset.depth) || 0;
        layer.style.translate = `${(x * depth * AMPLITUDE).toFixed(2)}px ${(y * depth * AMPLITUDE).toFixed(2)}px`;
      }
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !allowed.matches) return;
      const rect = root.getBoundingClientRect();
      place(((event.clientX - rect.left) / rect.width - 0.5) * 2, ((event.clientY - rect.top) / rect.height - 0.5) * 2);
    };
    const onLeave = () => place(0, 0);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      place(0, 0);
    };
  }, []);

  return (
    <div ref={area} className={className}>
      {children}
    </div>
  );
}
