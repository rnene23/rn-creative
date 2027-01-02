"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { gsap, useGSAP } from "@/components/motion/gsap";
import { motionOk, motionTokens, smooth } from "@/components/motion/tokens";

type CompareImage = { src: string; alt: string; name: string };

/** A note naming one part of the "before" image. x and y are its top-left corner, in % of the frame. */
type CompareNote = { label: string; x: number; y: number };

type CompareSliderProps = {
  label: string;
  /** Pixel size shared by both images. The frame takes this shape, so nothing is cropped. */
  width: number;
  height: number;
  before: CompareImage;
  after: CompareImage;
  /** Load the images early when the slider is above the fold. */
  preload?: boolean;
  /** Sweep the divider once after load, to show that it can be dragged. */
  introSweep?: boolean;
  /** Notes shown on the "before" side once the divider has passed them (from md up). */
  notes?: readonly CompareNote[];
};

/** Gap kept between a note or side label and the divider, in px. */
const NOTE_GAP = 16;

const clamp = (value: number) => Math.min(100, Math.max(0, value));

/**
 * Before/after image comparison, annotated: as the divider passes a part of
 * the "before" image, a note names it, and the side labels fade out as the
 * divider nears their edge. Drag anywhere on the image, or focus the
 * handle and use the arrow keys, Page Up/Down, Home and End.
 */
export function CompareSlider({
  label,
  width,
  height,
  before,
  after,
  preload = false,
  introSweep = false,
  notes = [],
}: CompareSliderProps) {
  const [position, setPosition] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const noteRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const sideRefs = useRef<(HTMLSpanElement | null)[]>([]);
  // Frame, note and side label widths in px, so each note shows only once it fits beside the divider.
  const [sizes, setSizes] = useState({ frame: 0, notes: [] as number[], sides: [0, 0] });

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const measure = () =>
      setSizes({
        frame: frame.clientWidth,
        notes: noteRefs.current.map((el) => el?.offsetWidth ?? 0),
        sides: sideRefs.current.map((el) => el?.offsetWidth ?? 0),
      });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);
  const dragging = useRef(false);
  const sweep = useRef<gsap.core.Timeline | null>(null);

  // GSAP drives a plain number and hands it to React state. It waits for the
  // hero intro, and stops for good as soon as the visitor takes over.
  useGSAP(() => {
    if (!introSweep) return;
    const mm = gsap.matchMedia();
    mm.add(motionOk, () => {
      const value = { position: 50 };
      const k = motionTokens.speed;
      const update = () => setPosition(value.position);
      sweep.current = gsap
        .timeline({ delay: 1.8 * k, defaults: { ease: "power2.inOut", onUpdate: update } })
        // Wide enough to pass every note, so the sweep shows them off.
        .to(value, { position: 16, duration: 1 * k })
        .to(value, { position: 86, duration: 1.5 * k })
        .to(value, { position: 50, duration: 0.9 * k, ease: motionTokens.gsapEase });
    });
    return () => mm.revert();
  });

  function takeOver() {
    sweep.current?.kill();
    sweep.current = null;
  }

  function moveTo(clientX: number) {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    setPosition(clamp(((clientX - rect.left) / rect.width) * 100));
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    takeOver();
    const steps: Record<string, number> = {
      ArrowLeft: -5,
      ArrowDown: -5,
      ArrowRight: 5,
      ArrowUp: 5,
      PageDown: -20,
      PageUp: 20,
    };
    if (event.key in steps) {
      setPosition((value) => clamp(value + steps[event.key]));
    } else if (event.key === "Home") {
      setPosition(0);
    } else if (event.key === "End") {
      setPosition(100);
    } else {
      return;
    }
    event.preventDefault();
  }

  const rounded = Math.round(position);
  const imageSizes = "(min-width: 1152px) 1088px, calc(100vw - 4rem)";
  /** Pixels between the divider and a point at x% of the frame. */
  const room = (x: number) => ((position - x) / 100) * sizes.frame;
  const measured = sizes.frame > 0;
  const showBefore = measured && room(0) > sizes.sides[0] + NOTE_GAP * 2;
  const showAfter = measured && -room(100) > sizes.sides[1] + NOTE_GAP * 2;

  return (
    <div
      ref={frameRef}
      // The background follows the divider (2027-01-03): ink behind the dark wireframe, white behind the light design. The
      // browser softens the rounded edges, and one ink background showed through as a thin black line around the design.
      style={{
        aspectRatio: `${width} / ${height}`,
        backgroundImage: `linear-gradient(to right, var(--color-brand-ink) ${position}%, var(--color-white) ${position}%)`,
      }}
      className="keep-light relative cursor-ew-resize touch-pan-y overflow-hidden rounded-card select-none"
      onPointerDown={(event) => {
        takeOver();
        dragging.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        moveTo(event.clientX);
      }}
      onPointerMove={(event) => {
        if (dragging.current) moveTo(event.clientX);
      }}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <Image
        src={after.src}
        alt={after.alt}
        fill
        sizes={imageSizes}
        preload={preload}
        draggable={false}
        className="object-cover"
      />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={before.src}
          alt={before.alt}
          fill
          sizes={imageSizes}
          preload={preload}
          draggable={false}
          className="object-cover"
        />
      </div>

      {/* The notes and labels repeat what the alt text and slider value say, so screen readers skip them. */}
      <div aria-hidden="true">
        {notes.map((note, i) => {
          const shown = measured && room(note.x) > (sizes.notes[i] ?? 0) + NOTE_GAP;
          return (
            <span
              key={note.label}
              ref={(el) => {
                noteRefs.current[i] = el;
              }}
              data-shown={shown}
              className="pointer-events-none absolute hidden h-7 origin-left scale-90 items-center gap-2 rounded-full bg-white pr-3 pl-2 text-caption font-medium whitespace-nowrap text-brand-ink opacity-0 shadow-chip transition-[opacity,scale] duration-800 ease-smooth data-[shown=true]:scale-100 data-[shown=true]:opacity-100 md:flex"
              style={{ left: `${note.x}%`, top: `${note.y}%` }}
            >
              {/* Light tags on the dark wireframe (2026-12-28): lime only as a colour on ink, so the dot is lime inside an ink ring. */}
              <span className="grid size-3 place-items-center rounded-full bg-brand-ink">
                <span className="size-1.5 rounded-full bg-brand-lime" />
              </span>
              {note.label}
            </span>
          );
        })}

        {[
          { name: before.name, shown: showBefore, side: "left-3 sm:left-4 bg-white text-brand-ink ring-1 ring-border" },
          { name: after.name, shown: showAfter, side: "right-3 sm:right-4 bg-brand-ink text-white" },
        ].map((label, i) => (
          <span
            key={label.name}
            ref={(el) => {
              sideRefs.current[i] = el;
            }}
            data-shown={label.shown}
            className={cn(
              "pointer-events-none absolute top-3 flex h-7 items-center rounded-full px-3 text-caption font-medium whitespace-nowrap opacity-0 transition-opacity duration-800 ease-smooth data-[shown=true]:opacity-100 sm:top-4",
              label.side,
            )}
          >
            {label.name}
          </span>
        ))}
      </div>

      {/* Ink, not lime: lime is never a line on a light background. */}
      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-brand-ink"
        style={{ left: `${position}%` }}
        aria-hidden="true"
      />
      <motion.div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={rounded}
        aria-valuetext={`${rounded}% ${before.name.toLowerCase()}, ${100 - rounded}% ${after.name.toLowerCase()}`}
        onKeyDown={onKeyDown}
        className="absolute top-1/2 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand-lime text-brand-ink shadow-sm ring-2 ring-brand-ink transition-shadow duration-700 ease-smooth outline-none hover:shadow-halo focus-visible:ring-3 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink"
        style={{ left: `${position}%` }}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 1.05 }}
        whileFocus={{ scale: 1.15 }}
        transition={smooth(motionTokens.duration.button * 1.17)}
      >
        <ChevronsLeftRight className="size-4" aria-hidden="true" />
      </motion.div>
    </div>
  );
}
