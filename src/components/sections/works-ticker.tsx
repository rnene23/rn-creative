"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { motion } from "motion/react";
import type { HomeCover } from "@/content/home";
import { motionTokens } from "@/components/motion/tokens";
import { ProjectCard } from "@/components/sections/project-card";
import { cn } from "@/lib/utils";

/** Speeds in px a second: the names run faster than the covers, so the two strips feel layered. */
const NAMES_SPEED = 60;
const COVERS_SPEED = 30;
/** How long a strip takes to ease to a stop or back to speed: 0.25s at 2x (motionTokens.speed). */
const EASE_TIME = 0.25 * motionTokens.speed;
/** How long a flick keeps gliding after a drag, in seconds. */
const GLIDE_TIME = 0.35;
/** A press has to move this far, in px, before it counts as a drag rather than a click. */
const DRAG_START = 6;
/** Each strip holds three copies of its content, so there is always a copy either side of the one in view. */
const COPIES = [0, 1, 2] as const;

type Strip = { x: number; velocity: number; dragging: boolean };

/** The strip's position, kept between -2 and -1 copy widths so a copy always fills both edges. */
function place(el: HTMLElement, strip: Strip, wrap = true) {
  const copy = el.scrollWidth / COPIES.length;
  if (wrap && copy > 0) {
    while (strip.x > -copy) strip.x -= copy;
    while (strip.x <= -2 * copy) strip.x += copy;
  }
  el.style.transform = `translate3d(${strip.x}px, 0, 0)`;
}

/**
 * Moves an endless strip with a rAF loop: direction 1 runs left, -1 right.
 * When held it eases to a stop and back up, instead of stopping dead. After a
 * drag it glides on and settles. With reduced motion it never moves by
 * itself, but it can still be dragged.
 */
function useStrip(direction: 1 | -1, speed: number, held: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const strip = useRef<Strip>({ x: 0, velocity: 0, dragging: false });
  const heldRef = useRef(held);
  useEffect(() => {
    heldRef.current = held;
  }, [held]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const s = strip.current;
    s.x = -el.scrollWidth / COPIES.length;
    place(el, s);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let last = performance.now();
    let pace = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!s.dragging) {
        pace += ((heldRef.current || still ? 0 : 1) - pace) * (1 - Math.exp(-dt / EASE_TIME));
        s.x -= speed * pace * dt * direction;
        s.x += s.velocity * dt;
        s.velocity *= Math.exp(-dt / GLIDE_TIME);
        if (Math.abs(s.velocity) < 1) s.velocity = 0;
        // While held, the strip rests where it is, so a focused card stays put.
        if (pace > 0.001 || s.velocity !== 0) place(el, s, !heldRef.current || s.velocity !== 0);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [direction, speed]);

  return { ref, stripRef: strip };
}

/**
 * Selected works as an outline ticker (option 8 of the carousel preview,
 * chosen 2026-12-28): the project names in huge 2px outline type, with lime
 * diamonds between them, run left across a ruled strip, while the covers run
 * right above them (page redesign, 2026-12-28 16:09: the covers come first).
 *
 * The covers are links to their case studies, and the strip can be dragged
 * with a mouse or a finger (a flick glides on); a press that moves under 6px
 * is still a click. A label with the title rises on hover (ProjectCard
 * caption). Both strips ease to a stop on hover, keyboard focus or with the
 * pause button; tabbing to a cover slides it into view. With reduced motion
 * nothing moves by itself.
 */
export function WorksTicker({ projects }: { projects: HomeCover[] }) {
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [dragging, setDragging] = useState(false);
  const held = paused || hover || focus || dragging;
  const { ref: namesRef } = useStrip(1, NAMES_SPEED, held);
  const { ref: coversRef, stripRef: coversStripRef } = useStrip(-1, COVERS_SPEED, held);
  const press = useRef<{ id: number; startX: number; startOffset: number; lastX: number; lastT: number; velocity: number; moved: boolean } | null>(null);
  const swallowClick = useRef(false);

  function endPress() {
    const p = press.current;
    const s = coversStripRef.current;
    if (p?.moved) {
      s.velocity = Math.max(-2500, Math.min(2500, p.velocity));
      swallowClick.current = true;
    }
    s.dragging = false;
    press.current = null;
    setDragging(false);
  }

  return (
    <div>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: motionTokens.duration.intro, ease: motionTokens.ease }}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
        onPointerLeave={() => setHover(false)}
      >
        <div
          role="region"
          aria-label="Projects"
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            const now = performance.now();
            press.current = { id: e.pointerId, startX: e.clientX, startOffset: coversStripRef.current.x, lastX: e.clientX, lastT: now, velocity: 0, moved: false };
            coversStripRef.current.velocity = 0;
          }}
          onPointerMove={(e) => {
            const p = press.current;
            const el = coversRef.current;
            if (!p || p.id !== e.pointerId || !el) return;
            const dx = e.clientX - p.startX;
            if (!p.moved) {
              if (Math.abs(dx) < DRAG_START) return;
              p.moved = true;
              coversStripRef.current.dragging = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              setDragging(true);
            }
            const now = performance.now();
            const dt = Math.max(1, now - p.lastT) / 1000;
            p.velocity = p.velocity * 0.6 + ((e.clientX - p.lastX) / dt) * 0.4;
            p.lastX = e.clientX;
            p.lastT = now;
            coversStripRef.current.x = p.startOffset + dx;
            place(el, coversStripRef.current);
            // After a wrap, measure the rest of the drag from the new position.
            p.startOffset = coversStripRef.current.x - dx;
          }}
          onPointerUp={endPress}
          onPointerCancel={endPress}
          onClickCapture={(e) => {
            // The click that ends a drag does not open the project.
            if (!swallowClick.current) return;
            swallowClick.current = false;
            e.preventDefault();
            e.stopPropagation();
          }}
          className={cn("touch-pan-y overflow-hidden select-none", dragging ? "cursor-grabbing [&_a]:cursor-grabbing" : "cursor-grab")}
        >
          {/* 40px above and 30px below: room for the hover shadow. */}
          <div ref={coversRef} className="flex w-max pt-10 pb-7.5 will-change-transform">
            {COPIES.map((copy) =>
              projects.map((project) => {
                // Only the middle copy is read out and reached with the keyboard; the others are its echoes.
                const echo = copy !== 1;
                return (
                  <div key={`${copy}-${project.slug}`} aria-hidden={echo ? true : undefined} className="shrink-0 pr-7.5">
                    <Link
                      href={project.href}
                      tabIndex={echo ? -1 : undefined}
                      draggable={false}
                      aria-label={`${project.title}, ${project.category}`}
                      onFocus={(e) => {
                        // Slide a focused cover fully into view.
                        const el = coversRef.current;
                        const region = el?.parentElement;
                        if (!el || !region) return;
                        const card = e.currentTarget.getBoundingClientRect();
                        const box = region.getBoundingClientRect();
                        const gap = 16;
                        let shift = 0;
                        if (card.left < box.left + gap) shift = box.left + gap - card.left;
                        else if (card.right > box.right - gap) shift = box.right - gap - card.right;
                        if (shift) {
                          coversStripRef.current.x += shift;
                          place(el, coversStripRef.current, false);
                        }
                      }}
                      className="group/link block rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      <ProjectCard project={project} caption className="w-[min(420px,72vw)]" sizes="(min-width: 584px) 420px, 72vw" />
                    </Link>
                  </div>
                );
              }),
            )}
          </div>
        </div>

        {/* The names repeat the covers' links, so screen readers skip them. */}
        <div aria-hidden="true" className="overflow-hidden border-y border-border py-4">
          <div ref={namesRef} className="flex w-max items-center whitespace-nowrap will-change-transform">
            {COPIES.map((copy) => (
              <Fragment key={copy}>
                {projects.map((project) => (
                  <span key={`${copy}-${project.slug}`} className="flex items-center">
                    {/* A 1.5px outline, as the section titles (page redesign, 2026-12-28 16:09; it was 2px). */}
                    <span className="px-8 text-section leading-none text-outline [--outline-width:1.5px]">
                      {project.title}
                    </span>
                    {/* Lime as a background, edged in ink so it holds on the light page. */}
                    <span className="size-4 shrink-0 rotate-45 bg-brand-lime ring-1 ring-brand-ink" />
                  </span>
                ))}
              </Fragment>
            ))}
          </div>
        </div>

      </motion.div>

      {/* The button sits 16px below the names strip. */}
      <div className="mx-auto mt-4 flex w-[calc(100%-2rem)] max-w-content justify-center">
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          className="smooth-chip inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-caption text-subtle-foreground outline-none hover:bg-card hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring"
        >
          {paused ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
          {paused ? "Play projects" : "Pause projects"}
        </button>
      </div>
    </div>
  );
}
