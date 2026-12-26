"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/components/motion/gsap";
import { motionOk, motionTokens } from "@/components/motion/tokens";
import { cn } from "@/lib/utils";

/**
 * Work page panel, option B5 "Component peek" (chosen 2026-12-27): three
 * cursors share one file. A developer selects the work card and its code slides
 * out; the designer switches the card to its Featured variant, and the card and
 * the code change together; the second developer checks the code.
 *
 * The scene is drawn at 520 x 400 and scaled to the panel. The markup is the
 * finished frame, which is what reduced motion shows; GSAP plays the loop from
 * the start state, only while the panel is on screen.
 */
const SCENE = { w: 520, h: 400 };
const LOOP = 12; // seconds

type Who = "designer" | "dev" | "dev2";
const TAG: Record<Who, string> = {
  designer: "bg-brand-lime text-brand-ink",
  dev: "bg-brand-ink text-white",
  dev2: "bg-card text-brand-ink ring-1 ring-brand-ink ring-inset",
};

function Cursor({ who, label, x, y, name }: { who: Who; label: string; x: number; y: number; name: string }) {
  return (
    <div data-cp={name} className="absolute top-0 left-0 z-20 flex items-start will-change-transform" style={{ transform: `translate(${x}px, ${y}px)` }}>
      <svg width="18" height="20" viewBox="0 0 18 20" className="fill-brand-ink stroke-card" aria-hidden>
        <path d="M2 1.5 L2 16 L6.2 12.2 L9 18.5 L11.6 17.4 L8.9 11.2 L14.6 11.2 Z" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <span className={cn("mt-3.5 -ml-0.5 rounded-full px-2 py-0.5 text-caption font-medium whitespace-nowrap", TAG[who])}>{label}</span>
    </div>
  );
}

function Avatar({ who, letter }: { who: Who; letter: string }) {
  return (
    <span className={cn("-ml-1 grid size-5.5 place-items-center rounded-full text-caption font-semibold ring-2 ring-card first:ml-0", TAG[who])}>
      {letter}
    </span>
  );
}

const Line = ({ className }: { className: string }) => <span className={cn("block rounded-full", className)} />;

export function ComponentPeek({ className }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  // Fit the 520px scene to the panel's width.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / SCENE.w));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(motionOk, () => {
        const q = gsap.utils.selector(scene);
        const el = (n: string) => q(`[data-cp="${n}"]`);
        const ease = motionTokens.gsapEase;
        const variant = (v: "default" | "featured") => () =>
          q("[data-variant]").forEach((n) => n.setAttribute("data-on", String(n.getAttribute("data-variant") === v)));

        const tl = gsap.timeline({ repeat: -1, paused: true, defaults: { ease } });
        // Start state
        tl.call(variant("default"), [], 0)
          .set(el("dev"), { x: 300, y: 40 }, 0)
          .set(el("designer"), { x: 260, y: 400 }, 0)
          .set(el("dev2"), { x: 540, y: 360 }, 0)
          .set(el("select"), { autoAlpha: 0 }, 0)
          .set(el("code"), { autoAlpha: 0, x: 30 }, 0)
          .set(el("props"), { autoAlpha: 0, y: 6 }, 0)
          .set(el("pill"), { x: 0 }, 0)
          .set(el("featured"), { autoAlpha: 0 }, 0)
          .set(el("val-featured"), { autoAlpha: 0 }, 0)
          .set(el("val-default"), { autoAlpha: 1 }, 0)
          // A developer selects the card, its code and props open
          .to(el("dev"), { x: 190, y: 110, duration: 1 }, 0.6)
          .to(el("select"), { autoAlpha: 1, duration: 0.4 }, 1.5)
          .to(el("code"), { autoAlpha: 1, x: 0, duration: 0.8 }, 1.8)
          .to(el("props"), { autoAlpha: 1, y: 0, duration: 0.6 }, 2.3)
          // The designer switches the variant
          .to(el("designer"), { x: 212, y: 296, duration: 1.1 }, 3.8)
          .call(variant("featured"), [], 5.3)
          .to(el("pill"), { x: 64, duration: 0.5 }, 5.2)
          .to(el("featured"), { autoAlpha: 1, duration: 0.5 }, 5.3)
          .to(el("val-default"), { autoAlpha: 0, duration: 0.25 }, 5.4)
          .to(el("val-featured"), { autoAlpha: 1, duration: 0.25 }, 5.6)
          // The second developer checks the code
          .to(el("dev2"), { x: 420, y: 260, duration: 1.1 }, 6.4)
          // Fade out and start again
          .to([el("select"), el("code"), el("props"), el("featured")], { autoAlpha: 0, duration: 0.6 }, LOOP - 0.8)
          .to(el("dev2"), { x: 540, y: 360, duration: 0.8 }, LOOP - 0.8)
          .to(el("designer"), { x: 260, y: 400, duration: 0.8 }, LOOP - 0.8)
          .to(el("dev"), { x: 300, y: 40, duration: 0.8 }, LOOP - 0.8);

        // Only play while the panel is on screen.
        const st = ScrollTrigger.create({ trigger: box.current, start: "top bottom", end: "bottom top", onToggle: (self) => (self.isActive ? tl.play() : tl.pause()) });
        if (st.isActive) tl.play();
      });
    },
    { scope: scene },
  );

  const mono = "font-mono text-caption leading-5 whitespace-pre text-white/80";

  return (
    <div
      ref={box}
      role="img"
      aria-label="Three cursors share one file. A developer selects a work card and its code opens beside it; the designer switches the card to its Featured variant, and the card and code change together."
      className={cn("relative aspect-[520/400] w-full overflow-hidden rounded-xl bg-muted", className)}
    >
      <div ref={scene} aria-hidden className="absolute top-0 left-0 origin-top-left font-sans text-foreground" style={{ width: SCENE.w, height: SCENE.h, scale }}>
        {/* File bar: who's here */}
        <div className="absolute inset-x-0 top-0 flex h-10 items-center justify-between border-b border-border bg-card px-4">
          <span className="text-caption font-medium">
            work-card <span className="text-muted-foreground">· component</span>
          </span>
          <span className="flex items-center gap-2.5">
            <span className="flex">
              <Avatar who="designer" letter="D" />
              <Avatar who="dev" letter="V" />
              <Avatar who="dev2" letter="W" />
            </span>
            <span className="size-2.5 rounded-full bg-brand-ink" />
          </span>
        </div>

        {/* The file */}
        <div className="absolute top-14 left-5 h-82 w-75 rounded-lg bg-card" />
        <div className="absolute top-23 left-11 h-42.5 w-37.5 rounded-md bg-card p-2 ring-1 ring-border">
          <div className="relative h-21 overflow-hidden rounded-sm bg-muted">
            <div data-cp="featured">
              <span className="absolute top-1.5 left-1.5 rounded-sm bg-brand-lime px-1.5 py-0.5 text-caption leading-none font-medium text-brand-ink">Featured</span>
              <span className="absolute inset-x-0 bottom-0 h-5.5 bg-brand-ink" />
            </div>
          </div>
          <Line className="mt-3 h-2 w-18 bg-brand-ink" />
          <Line className="mt-2 h-1.5 w-25 bg-border" />
          <Line className="mt-1.5 h-1.5 w-21 bg-border" />
        </div>
        <div data-cp="select" className="absolute top-22 left-10 h-44.5 w-39.5 rounded-lg ring-[1.5px] ring-brand-ink">
          <span className="absolute -top-5 left-0 rounded-sm bg-brand-ink px-1.5 py-0.5 text-caption leading-none font-medium text-white">WorkCard</span>
        </div>
        <div data-cp="props" className="absolute top-71 left-10 flex items-center gap-2 text-caption font-medium">
          variant
          <span className="relative flex rounded-full bg-muted p-0.5">
            <span data-cp="pill" className="absolute top-0.5 left-0.5 h-6 w-16 rounded-full bg-brand-ink" style={{ transform: "translateX(64px)" }} />
            {(["default", "featured"] as const).map((v) => (
              <span key={v} data-variant={v} data-on={v === "featured"} className="relative grid h-6 w-16 place-items-center capitalize transition-colors data-[on=true]:text-white">
                {v}
              </span>
            ))}
          </span>
        </div>

        {/* Its code */}
        <div data-cp="code" className="absolute top-14 left-82.5 h-82 w-44 rounded-lg bg-brand-ink px-3 py-3.5">
          <div className="mb-2.5 text-caption font-medium text-white/60">work-card.tsx</div>
          <div className={mono}>{"<WorkCard"}</div>
          <div className={mono}>{"  title={p.title}"}</div>
          <div className={mono}>
            {"  variant="}
            <span className="inline-grid text-brand-lime">
              <span data-cp="val-default" className="col-start-1 row-start-1 opacity-0">{'"default"'}</span>
              <span data-cp="val-featured" className="col-start-1 row-start-1">{'"featured"'}</span>
            </span>
          </div>
          <div className={mono}>{"/>"}</div>
          <div className="mt-4 rounded-md bg-white/10 px-2.5 py-2 text-caption text-white/60">
            <b className="font-semibold text-white">Props</b>
            <br />
            title · summary · image
            <br />
            variant · href
          </div>
        </div>

        <Cursor name="dev" who="dev" label="Developer" x={190} y={110} />
        <Cursor name="designer" who="designer" label="Designer" x={212} y={296} />
        <Cursor name="dev2" who="dev2" label="Developer" x={420} y={260} />
      </div>
    </div>
  );
}
