"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { animate, motion, useReducedMotion, type AnimationPlaybackControls } from "motion/react";
import { MapPin, Maximize, Minus, Plus, ZoomIn } from "lucide-react";
import { philippines } from "@/content/philippines-map";
import { motionTokens } from "@/components/motion/tokens";

type View = { z: number; cx: number; cy: number };
type Size = { w: number; h: number };

const { width: W, height: H, manila, path } = philippines;
// Opening view, read from Contact.jpg: Luzon at the top of the panel, Manila left of centre.
const START: View = { z: 1.36, cx: 307, cy: 478 };
const MANILA: View = { z: 9, cx: manila.x, cy: manila.y };
const Z_MIN = 0.9;
const Z_MAX = 16;
const STEP = 1.8;

const clamp = (v: View): View => ({
  z: Math.min(Z_MAX, Math.max(Z_MIN, v.z)),
  cx: Math.min(W, Math.max(0, v.cx)),
  cy: Math.min(H, Math.max(0, v.cy)),
});

/** The visible box, in map units. */
function box(v: View, size: Size) {
  const h = H / v.z;
  const w = (h * size.w) / size.h;
  return { x: v.cx - w / 2, y: v.cy - h / 2, w, h };
}

/** Zoom by factor, keeping the point at (fx, fy) (0 to 1 across the panel) still. */
function zoomAt(v: View, factor: number, fx: number, fy: number, size: Size): View {
  const b = box(v, size);
  const px = b.x + fx * b.w;
  const py = b.y + fy * b.h;
  const next = clamp({ ...v, z: v.z * factor });
  const n = box(next, size);
  return clamp({ z: next.z, cx: px - (fx - 0.5) * n.w, cy: py - (fy - 0.5) * n.h });
}

function useLocalTime(timeZone: string) {
  // Empty on the server and the first paint, so the prerendered page never shows a stale time.
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit" });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const timer = setInterval(tick, 20_000);
    return () => clearInterval(timer);
  }, [timeZone]);
  return time;
}

type LocationCardProps = {
  title: string;
  description: string;
  timeZone: string;
  /** A null value shows the live local time in timeZone. */
  details: { label: string; value: string | null }[];
  fly: string;
};

/**
 * Location card (Contact.jpg, option E "Split details" from the map canvas):
 * details on the left, a zoomable map of the Philippines on the right with
 * Metro Manila pinned, in a dark panel. Our own SVG, no map service.
 * - Buttons: zoom out, zoom in, show the whole country; "Zoom to Metro Manila" flies in.
 * - Mouse: drag to pan, double-click to zoom in, Ctrl/Cmd + scroll (and trackpad pinch) to zoom.
 *   A plain scroll still scrolls the page.
 * - Touch: two fingers pinch and pan; one finger scrolls the page.
 * - Keyboard, on the focused map: arrows pan, + and - zoom, 0 resets.
 * Moves on the smooth curve with Motion; under reduced motion it jumps.
 */
export function LocationCard({ title, description, timeZone, details, fly }: LocationCardProps) {
  const time = useLocalTime(timeZone);
  const reduce = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<Size>({ w: 737, h: 374 });
  const [view, setView] = useState<View>(START);
  const viewRef = useRef(view);
  const sizeRef = useRef(size);
  const anim = useRef<AnimationPlaybackControls | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());

  const set = useCallback((v: View) => {
    viewRef.current = v;
    setView(v);
  }, []);

  const stop = () => anim.current?.stop();

  const flyTo = useCallback(
    (target: View, duration: number = motionTokens.duration.settle) => {
      anim.current?.stop();
      const to = clamp(target);
      if (reduce) return set(to);
      const from = viewRef.current;
      anim.current = animate(0, 1, {
        duration,
        ease: motionTokens.ease,
        // Zoom moves on a log scale so every doubling takes the same time.
        onUpdate: (t) =>
          set({
            z: Math.exp(Math.log(from.z) + (Math.log(to.z) - Math.log(from.z)) * t),
            cx: from.cx + (to.cx - from.cx) * t,
            cy: from.cy + (to.cy - from.cy) * t,
          }),
      });
    },
    [reduce, set],
  );

  // Track the panel's size, so the map keeps its proportions at every width.
  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width && height) {
        sizeRef.current = { w: width, h: height };
        setSize(sizeRef.current);
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Ctrl/Cmd + wheel zooms toward the cursor. Native and non-passive so it can stop the page zoom.
  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      anim.current?.stop();
      const r = el.getBoundingClientRect();
      const factor = Math.exp(-e.deltaY * 0.01);
      set(zoomAt(viewRef.current, factor, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, sizeRef.current));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [set]);

  useEffect(() => () => anim.current?.stop(), []);

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    e.currentTarget.setPointerCapture(e.pointerId);
    stop();
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const all = pointers.current;
    const last = all.get(e.pointerId);
    if (!last) return;
    const r = e.currentTarget.getBoundingClientRect();
    const b = box(viewRef.current, sizeRef.current);
    const unit = b.h / r.height;

    if (e.pointerType !== "touch" && all.size === 1) {
      set(clamp({ ...viewRef.current, cx: viewRef.current.cx - (e.clientX - last.x) * unit, cy: viewRef.current.cy - (e.clientY - last.y) * unit }));
      all.set(e.pointerId, { x: e.clientX, y: e.clientY });
      return;
    }
    if (all.size !== 2) {
      all.set(e.pointerId, { x: e.clientX, y: e.clientY });
      return;
    }
    // Two fingers: pinch to zoom around their midpoint, move them together to pan.
    const other = [...all.entries()].find(([id]) => id !== e.pointerId)![1];
    const before = { mx: (last.x + other.x) / 2, my: (last.y + other.y) / 2, d: Math.hypot(last.x - other.x, last.y - other.y) };
    const after = { mx: (e.clientX + other.x) / 2, my: (e.clientY + other.y) / 2, d: Math.hypot(e.clientX - other.x, e.clientY - other.y) };
    const panned = clamp({ ...viewRef.current, cx: viewRef.current.cx - (after.mx - before.mx) * unit, cy: viewRef.current.cy - (after.my - before.my) * unit });
    const factor = before.d > 0 ? after.d / before.d : 1;
    set(zoomAt(panned, factor, (after.mx - r.left) / r.width, (after.my - r.top) / r.height, sizeRef.current));
    all.set(e.pointerId, { x: e.clientX, y: e.clientY });
  }

  function onPointerUp(e: React.PointerEvent<HTMLDivElement>) {
    pointers.current.delete(e.pointerId);
  }

  function onDoubleClick(e: React.MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const target = zoomAt(viewRef.current, STEP, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, sizeRef.current);
    flyTo(target);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const v = viewRef.current;
    const b = box(v, sizeRef.current);
    const moves: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (moves[e.key]) {
      const [dx, dy] = moves[e.key];
      flyTo({ ...v, cx: v.cx + dx * b.w * 0.15, cy: v.cy + dy * b.h * 0.15 });
    } else if (e.key === "+" || e.key === "=") flyTo({ ...v, z: v.z * STEP });
    else if (e.key === "-" || e.key === "_") flyTo({ ...v, z: v.z / STEP });
    else if (e.key === "0") flyTo(START);
    else return;
    e.preventDefault();
  }

  const b = box(view, size);
  const viewBox = `${b.x.toFixed(1)} ${b.y.toFixed(1)} ${b.w.toFixed(1)} ${b.h.toFixed(1)}`;
  const pin = { left: `${((manila.x - b.x) / b.w) * 100}%`, top: `${((manila.y - b.y) / b.h) * 100}%` };
  const rows = details.map((row) => ({ label: row.label, value: row.value ?? (time || "–") }));

  return (
    <section aria-labelledby="location-title" className="grid gap-4 rounded-frame bg-white p-3 shadow-dash-card md:grid-cols-[22rem_minmax(0,1fr)] md:gap-0">
      <div className="flex flex-col items-start p-3 md:pr-6">
        {/* Frost site (2027-01-02): the icon on a grey 44px tile, as the other cards. */}
        <span className="grid size-11 place-items-center rounded-tile bg-dash-panel text-brand-ink">
          <MapPin className="size-5.5" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h2 id="location-title" className="mt-7 font-heading text-panel text-balance">
          {title}
        </h2>
        <p className="mt-3 text-small text-muted-foreground">{description}</p>
        <dl className="mt-5 grid md:mb-6 grid-cols-[6rem_minmax(0,1fr)] gap-y-1.5 text-small leading-5">
          {rows.map((row) => (
            <div key={row.label} className="contents">
              <dt className="font-mono text-micro leading-5 tracking-[0.08em] text-subtle-foreground uppercase">{row.label}</dt>
              <dd className="font-mono text-ui leading-5">{row.value}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          onClick={() => flyTo(MANILA, motionTokens.duration.reveal)}
          className="smooth-btn mt-8 inline-flex h-10 items-center gap-2.5 rounded-full bg-white pr-4 pl-4 text-small font-medium shadow-dash-raised text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card md:mt-auto"
        >
          <ZoomIn className="size-5" aria-hidden="true" />
          {fly}
        </button>
      </div>

      {/* Dark map panel (the rest of the card stays light): ink sea, faint white land, lime pin. From md it fills the
          card's height, so the card's 12px padding shows the same above and below it (2027-01-02). */}
      <div className="keep-light relative h-80 overflow-hidden rounded-card bg-brand-ink md:h-auto md:min-h-93.5">
        <div
          ref={panel}
          role="group"
          aria-roledescription="map"
          aria-label="Map of the Philippines with Metro Manila pinned. Focus it to move with the arrow keys and zoom with plus and minus."
          tabIndex={0}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onDoubleClick={onDoubleClick}
          onKeyDown={onKeyDown}
          className="absolute inset-0 cursor-grab touch-pan-y outline-none select-none focus-visible:ring-3 focus-visible:ring-white focus-visible:ring-inset active:cursor-grabbing"
        >
          <svg viewBox={viewBox} preserveAspectRatio="xMidYMid meet" className="absolute inset-0 size-full" aria-hidden="true">
            <path d={path} className="fill-white/10 stroke-white/20" strokeWidth={0.8} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="pointer-events-none absolute size-0" style={pin} aria-hidden="true">
            {/* Always rendered, hidden by CSS under reduced motion: useReducedMotion is unknown on the server, so a
                conditional pulse made the first render differ (hydration mismatch, fixed 2027-01-02). */}
            <motion.span
              className="absolute -top-5.5 -left-5.5 size-11 rounded-full border-2 border-brand-lime/60 motion-reduce:hidden"
              initial={{ scale: 0.4, opacity: 0.9 }}
              animate={{ scale: 1.6, opacity: 0 }}
              transition={{ duration: motionTokens.duration.intro, ease: motionTokens.ease, repeat: Infinity }}
            />
            <span className="absolute -top-5.5 -left-5.5 size-11 rounded-full border border-white/20 bg-white/10" />
            <span className="absolute -top-2.5 -left-2.5 size-5 rounded-full border-3 border-brand-ink bg-brand-lime" />
          </span>
        </div>

        <div className="absolute right-5 bottom-5 flex gap-2">
          <MapButton label="Zoom out" onClick={() => flyTo({ ...viewRef.current, z: viewRef.current.z / STEP })}>
            <Minus className="size-4.5" />
          </MapButton>
          <MapButton label="Zoom in" onClick={() => flyTo({ ...viewRef.current, z: viewRef.current.z * STEP })}>
            <Plus className="size-4.5" />
          </MapButton>
          <MapButton label="Show the whole country" onClick={() => flyTo(START)}>
            <Maximize className="size-4.5" />
          </MapButton>
        </div>
      </div>
    </section>
  );
}

function MapButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="smooth-chip grid size-11 place-items-center rounded-full border border-white/10 bg-ink-raised text-white outline-none hover:bg-ink-band focus-visible:ring-3 focus-visible:ring-white [&_svg]:pointer-events-none"
    >
      <span aria-hidden="true">{children}</span>
    </button>
  );
}
