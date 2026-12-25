"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { Project } from "@/content/projects";
import { ProjectCard } from "@/components/sections/project-card";

const SPEED = 30; // pixels per second

type RowProps = {
  projects: Project[];
  direction: 1 | -1;
  playing: boolean;
  label: string;
};

/**
 * One looping row. The cards are rendered twice so the scroll position can
 * wrap seamlessly at the halfway point. Auto-scroll stops on hover, focus,
 * drag, when paused, and when the user prefers reduced motion.
 */
function MarqueeRow({ projects, direction, playing, label }: RowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const held = useRef({ hover: false, focus: false, drag: false });
  const drag = useRef({ x: 0, scroll: 0 });
  const offset = useRef(0);

  // Start position, set once: rows moving right start at the halfway point.
  useEffect(() => {
    const row = rowRef.current;
    if (row && direction === -1) row.scrollLeft = row.scrollWidth / 2;
  }, [direction]);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const half = () => row.scrollWidth / 2;
    offset.current = row.scrollLeft;

    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      const { hover, focus, drag: dragging } = held.current;
      if (playing && !reduced.matches && !hover && !focus && !dragging) {
        offset.current += SPEED * dt * direction;
        if (offset.current >= half()) offset.current -= half();
        if (offset.current <= 0) offset.current += half();
        row.scrollLeft = offset.current;
      } else {
        offset.current = row.scrollLeft;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [direction, playing]);

  // Keep manual scrolling (drag, trackpad, keyboard) inside the loop.
  function onScroll() {
    const row = rowRef.current;
    if (!row) return;
    const half = row.scrollWidth / 2;
    if (row.scrollLeft >= half) row.scrollLeft -= half;
    else if (row.scrollLeft <= 0) row.scrollLeft += half;
  }

  return (
    <div
      ref={rowRef}
      role="region"
      aria-label={label}
      tabIndex={0}
      onScroll={onScroll}
      onPointerEnter={(e) => e.pointerType === "mouse" && (held.current.hover = true)}
      onPointerLeave={() => (held.current.hover = false)}
      onFocus={() => (held.current.focus = true)}
      onBlur={() => (held.current.focus = false)}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") return; // touch uses native scrolling
        held.current.drag = true;
        drag.current = { x: e.clientX, scroll: e.currentTarget.scrollLeft };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!held.current.drag) return;
        e.currentTarget.scrollLeft = drag.current.scroll - (e.clientX - drag.current.x);
      }}
      onPointerUp={() => (held.current.drag = false)}
      onPointerCancel={() => (held.current.drag = false)}
      className="flex cursor-grab overflow-x-auto outline-none select-none [scrollbar-width:none] focus-visible:ring-3 focus-visible:ring-ring active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
    >
      {[0, 1].map((copy) =>
        projects.map((project) => (
          <div
            key={`${copy}-${project.slug}`}
            className="shrink-0 pr-6"
            aria-hidden={copy === 1 ? true : undefined}
          >
            <ProjectCard project={project} />
          </div>
        )),
      )}
    </div>
  );
}

export function WorksMarquee({ projects }: { projects: Project[] }) {
  const [playing, setPlaying] = useState(true);

  return (
    <div>
      <div className="flex flex-col gap-6">
        <MarqueeRow projects={projects} direction={1} playing={playing} label="Projects, row 1" />
        <MarqueeRow projects={projects} direction={-1} playing={playing} label="Projects, row 2" />
      </div>
      <div className="mx-auto mt-6 flex w-[calc(100%-2rem)] max-w-content justify-center">
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-caption text-subtle-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring"
        >
          {playing ? (
            <Pause className="size-3.5" aria-hidden="true" />
          ) : (
            <Play className="size-3.5" aria-hidden="true" />
          )}
          {playing ? "Pause projects" : "Play projects"}
        </button>
      </div>
    </div>
  );
}
