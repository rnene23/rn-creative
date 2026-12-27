"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { gsap } from "@/components/motion/gsap";

/**
 * Inspect mode (option K, chosen 2026-12-27). Hovering a part marked
 * data-inspect="Name" (the hero's headline, highlights and intro)
 * selects it as in a design tool: a box with corner handles, its name
 * and style, its size, and the spacing to its nearest neighbours. Everything
 * is read live from the page. The hero buttons and the demo slider are not
 * marked (both removed on 2026-12-27, after the site-wide version was reverted).
 *
 * - Links and buttons are described by their shape ("48px pill"), other parts by their font.
 * - Spacing is measured to other marked parts inside the nearest
 *   data-inspect-scope, else inside the part's parent.
 * - data-inspect-plain shows the name only, without the font.
 * Mouse and trackpad only. With reduced motion the box jumps instead of gliding.
 */
const TARGETS = "[data-inspect]";
const BUTTONS = "a, button";
const POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
const SIDES = ["up", "down", "left", "right"] as const;

type Box = { x: number; y: number; w: number; h: number };
/** The drawn selection: the part's box plus its corner radius, so the outline hugs pills and rounded cards. */
type Frame = Box & { r: number };
type Side = (typeof SIDES)[number];

function rectOf(el: Element): Box {
  const r = el.getBoundingClientRect();
  return { x: r.left, y: r.top, w: r.width, h: r.height };
}

/** The part's corner radius, capped at half its shorter side (a pill). */
function radiusOf(el: Element, box: Box) {
  const radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
  return Math.min(radius, box.h / 2, box.w / 2);
}

function family(value: string) {
  if (/google.?sans/i.test(value)) return "Google Sans";
  if (/inter/i.test(value)) return "Inter";
  return value.split(",")[0].replace(/["']/g, "").trim();
}

/** Name and style of a part, as a design tool's layer label. */
function describe(el: HTMLElement, box: Box) {
  const style = getComputedStyle(el);
  const text = el.textContent?.trim() ?? "";
  const isButton = el.matches(BUTTONS);
  const name = el.dataset.inspect || el.tagName.toLowerCase();
  if (el.hasAttribute("data-inspect-plain")) return name;

  const size = Math.round(parseFloat(style.fontSize));
  const weight = style.fontWeight;
  const fam = family(style.fontFamily);
  if (isButton) {
    const radius = parseFloat(style.borderTopLeftRadius) || 0;
    const shape = radius >= box.h / 2 - 0.5 ? `${Math.round(box.h)}px pill` : radius ? `radius ${Math.round(radius)}` : "";
    return [name, shape, text ? `${fam} ${weight}, ${size}` : ""].filter(Boolean).join(" · ");
  }
  const lineHeight = parseFloat(style.lineHeight);
  return `${name} · ${fam} ${weight}, ${size}${lineHeight ? ` / ${Math.round(lineHeight)}` : ""}`;
}

/** The nearest inspectable neighbour on each side, and the gap to it. */
function neighbours(el: HTMLElement, r: Box) {
  const scope = el.parentElement?.closest("[data-inspect-scope]") ?? el.parentElement;
  const result: Partial<Record<Side, { edge: number; gap: number }>> = {};
  if (!scope) return result;
  const others = [...scope.querySelectorAll<HTMLElement>(TARGETS)]
    .filter((o) => o !== el && !o.contains(el) && !el.contains(o) && o.getClientRects().length > 0)
    .map(rectOf);
  const overlapX = (o: Box) => o.x < r.x + r.w && o.x + o.w > r.x;
  const overlapY = (o: Box) => o.y < r.y + r.h && o.y + o.h > r.y;
  const nearest = (list: Box[], gap: (o: Box) => number, edge: (o: Box) => number) => {
    let best: { edge: number; gap: number } | undefined;
    for (const o of list) {
      const g = gap(o);
      if (g >= 0 && (!best || g < best.gap)) best = { edge: edge(o), gap: g };
    }
    return best;
  };
  result.up = nearest(others.filter(overlapX), (o) => r.y - (o.y + o.h), (o) => o.y + o.h);
  result.down = nearest(others.filter(overlapX), (o) => o.y - (r.y + r.h), (o) => o.y);
  result.left = nearest(others.filter(overlapY), (o) => r.x - (o.x + o.w), (o) => o.x + o.w);
  result.right = nearest(others.filter(overlapY), (o) => o.x - (r.x + r.w), (o) => o.x);
  return result;
}

function setText(el: HTMLElement, text: string) {
  if (el.textContent !== text) el.textContent = text;
}

function place(el: HTMLElement, x: number, y: number, opacity: number) {
  el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  el.style.opacity = opacity.toFixed(3);
}

export function InspectOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const sizeRef = useRef<HTMLSpanElement>(null);
  const gapRefs = useRef<Record<Side, HTMLSpanElement | null>>({ up: null, down: null, left: null, right: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    const label = labelRef.current;
    const sizeTag = sizeRef.current;
    if (!canvas || !label || !sizeTag) return;
    const pointer = window.matchMedia(POINTER_QUERY);
    const reduced = window.matchMedia(REDUCED_QUERY);
    const root = getComputedStyle(document.documentElement);
    const ink = root.getPropertyValue("--brand-ink").trim();
    const halo = root.getPropertyValue("--card").trim();

    let target: HTMLElement | null = null;
    let box: Frame | null = null;
    let alpha = 0;
    let running = false;

    const ctx = canvas.getContext("2d");
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const hideAll = () => {
      for (const el of [label, sizeTag, ...SIDES.map((s) => gapRefs.current[s])]) if (el) el.style.opacity = "0";
    };

    const tick = (_time: number, deltaMs: number) => {
      if (!ctx) return;
      const dt = Math.min(0.05, deltaMs / 1000);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const live = target && target.isConnected ? target : null;
      const r = live ? rectOf(live) : null;

      if (live && r && r.w > 0) {
        const goal: Frame = { ...r, r: radiusOf(live, r) };
        if (!box || alpha < 0.05 || reduced.matches) box = goal;
        else {
          const k = 1 - Math.pow(0.00002, dt);
          const ease = (from: number, to: number) => from + (to - from) * k;
          box = { x: ease(box.x, goal.x), y: ease(box.y, goal.y), w: ease(box.w, goal.w), h: ease(box.h, goal.h), r: ease(box.r, goal.r) };
        }
        alpha = reduced.matches ? 1 : Math.min(1, alpha + dt * 8);
      } else {
        alpha = reduced.matches ? 0 : Math.max(0, alpha - dt * 5);
      }

      if (alpha <= 0.01 || !box) {
        hideAll();
        if (!live) stop();
        return;
      }

      const b = box;
      ctx.globalAlpha = alpha;
      // Ink outline with a light halo, so it shows on light and ink backgrounds alike.
      // It follows the part's own corner radius, so it fits pills and rounded cards.
      const outline = () => {
        ctx.beginPath();
        ctx.roundRect(b.x, b.y, b.w, b.h, b.r);
        ctx.stroke();
      };
      ctx.lineWidth = 3;
      ctx.strokeStyle = halo;
      outline();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = ink;
      outline();
      ctx.fillStyle = halo;
      // Handles sit on the outline: at the corners, or on the curve (45°) where the corners are round.
      const inset = b.r * (1 - Math.SQRT1_2);
      const [left, top, right, bottom] = [b.x + inset, b.y + inset, b.x + b.w - inset, b.y + b.h - inset];
      for (const [hx, hy] of [[left, top], [right, top], [left, bottom], [right, bottom]]) {
        ctx.fillRect(hx - 3.5, hy - 3.5, 7, 7);
        ctx.strokeRect(hx - 3.5, hy - 3.5, 7, 7);
      }

      if (live && r) {
        setText(label, describe(live, r));
        setText(sizeTag, `${Math.round(r.w)} × ${Math.round(r.h)}`);
      }
      // The name sits above the box, or below the size when there is no room above.
      const labelBelow = b.y - label.offsetHeight - 8 < 4;
      const labelY = labelBelow ? b.y + b.h + 36 : b.y - label.offsetHeight - 8;
      place(label, b.x, labelY, alpha);
      place(sizeTag, b.x + b.w / 2 - sizeTag.offsetWidth / 2, b.y + b.h + 8, alpha);

      // Redlines to the nearest neighbours. Vertical ones run clear of the name and the size.
      const near = live && r ? neighbours(live, r) : {};
      ctx.lineWidth = 1;
      ctx.strokeStyle = ink;
      const centre = b.x + b.w / 2;
      const pastLabel = b.x + label.offsetWidth + 12;
      const pastSize = centre + sizeTag.offsetWidth / 2 + 12;
      const lineX = { up: labelBelow ? centre : Math.max(centre, pastLabel), down: labelBelow ? Math.max(pastSize, pastLabel) : pastSize };
      const midY = b.y + b.h / 2;
      for (const side of SIDES) {
        const tag = gapRefs.current[side];
        const n = near[side];
        if (!tag) continue;
        if (!n || n.gap < 4 || n.gap > 400) {
          tag.style.opacity = "0";
          continue;
        }
        const vertical = side === "up" || side === "down";
        const [x1, y1, x2, y2] =
          side === "up" ? [lineX.up, n.edge, lineX.up, b.y]
          : side === "down" ? [lineX.down, b.y + b.h, lineX.down, n.edge]
          : side === "left" ? [n.edge, midY, b.x, midY]
          : [b.x + b.w, midY, n.edge, midY];
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        if (vertical) {
          ctx.moveTo(x1 - 4, y1); ctx.lineTo(x1 + 4, y1);
          ctx.moveTo(x2 - 4, y2); ctx.lineTo(x2 + 4, y2);
        } else {
          ctx.moveTo(x1, y1 - 4); ctx.lineTo(x1, y1 + 4);
          ctx.moveTo(x2, y2 - 4); ctx.lineTo(x2, y2 + 4);
        }
        ctx.stroke();
        setText(tag, String(Math.round(n.gap)));
        // Vertical: beside the line. Horizontal: under it, clear of the corner handles.
        const cx = (x1 + x2) / 2 + (vertical ? 8 : -tag.offsetWidth / 2);
        const cy = (y1 + y2) / 2 + (vertical ? -tag.offsetHeight / 2 : 8);
        place(tag, cx, cy, alpha);
      }
      ctx.globalAlpha = 1;
    };

    const start = () => {
      if (running) return;
      running = true;
      resize();
      gsap.ticker.add(tick);
    };
    function stop() {
      if (!running) return;
      running = false;
      gsap.ticker.remove(tick);
      ctx?.clearRect(0, 0, window.innerWidth, window.innerHeight);
      hideAll();
      box = null;
    }

    const over = (event: PointerEvent) => {
      if (!pointer.matches || event.pointerType !== "mouse") return;
      const hit = event.target instanceof Element ? event.target.closest<HTMLElement>(TARGETS) : null;
      target = hit;
      if (hit) start();
    };
    const out = (event: PointerEvent) => {
      if (!event.relatedTarget) target = null;
    };

    document.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerout", out, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      stop();
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const tag = "absolute top-0 left-0 rounded-full px-1.5 py-0.5 text-caption font-semibold whitespace-nowrap opacity-0";
  // Ink tags get a thin light ring, so they still read on ink panels.
  const ink = "bg-brand-ink text-white ring-1 ring-card/60";

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] overflow-hidden print:hidden">
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
      <span ref={labelRef} className={cn(tag, ink, "rounded-sm")} />
      <span ref={sizeRef} className={cn(tag, "bg-brand-lime text-brand-ink")} />
      {SIDES.map((side) => (
        <span
          key={side}
          ref={(el) => {
            gapRefs.current[side] = el;
          }}
          className={cn(tag, ink)}
        />
      ))}
    </div>
  );
}
