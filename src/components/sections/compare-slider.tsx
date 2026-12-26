"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";
import { motion } from "motion/react";
import { gsap, useGSAP } from "@/components/motion/gsap";
import { motionOk, motionTokens, smooth } from "@/components/motion/tokens";

type CompareImage = { src: string; alt: string; name: string };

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
};

const clamp = (value: number) => Math.min(100, Math.max(0, value));

/**
 * Before/after image comparison. Drag anywhere on the image, or focus the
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
}: CompareSliderProps) {
  const [position, setPosition] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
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
        .to(value, { position: 28, duration: 0.9 * k })
        .to(value, { position: 72, duration: 1.2 * k })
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
  const sizes = "(min-width: 1152px) 1088px, calc(100vw - 4rem)";

  return (
    <div
      ref={frameRef}
      style={{ aspectRatio: `${width} / ${height}` }}
      className="relative cursor-ew-resize touch-pan-y overflow-hidden rounded-md bg-brand-ink select-none"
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
        sizes={sizes}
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
          sizes={sizes}
          preload={preload}
          draggable={false}
          className="object-cover"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-brand-lime"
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
        className="absolute top-1/2 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand-lime text-brand-ink shadow-sm transition-shadow duration-700 ease-smooth outline-none hover:shadow-halo focus-visible:ring-3 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink"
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
