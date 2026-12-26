"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/components/motion/gsap";
import { motionOk, motionTokens } from "@/components/motion/tokens";

type SceneProps = { children: React.ReactNode; className?: string };

/** Elements in scope matching selector, or null when there are none (so GSAP never warns). */
function pick(q: (selector: string) => Element[], selector: string) {
  const found = q(selector);
  return found.length ? found : null;
}

/**
 * Case study, driven by ScrollTrigger:
 * - data-scene-media: the image frame opens from an inset wipe while its
 *   content (data-scene-zoom) settles from a slight zoom, tied to scroll
 * - data-scene-item: the text column rises in, one item after another
 */
export function CaseStudyScene({ children, className }: SceneProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(motionOk, () => {
        const q = gsap.utils.selector(scope);
        const trigger = scope.current;
        const media = pick(q, "[data-scene-media]");
        const zoom = pick(q, "[data-scene-zoom]");
        if (media) {
          gsap.fromTo(
            media,
            { clipPath: "inset(12% 12% 12% 12% round 16px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 16px)",
              ease: "none",
              scrollTrigger: { trigger, start: "top 90%", end: "center 60%", scrub: 0.6 },
            },
          );
        }
        if (zoom) {
          gsap.fromTo(
            zoom,
            { scale: 1.2 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger, start: "top 90%", end: "bottom 40%", scrub: 0.6 },
            },
          );
        }
        const items = pick(q, "[data-scene-item]");
        if (items) gsap.from(items, {
          autoAlpha: 0,
          x: 40,
          duration: motionTokens.duration.intro,
          stagger: 0.1 * motionTokens.speed,
          ease: motionTokens.gsapEase,
          scrollTrigger: { trigger, start: "top 70%" },
        });
      });
    },
    { scope },
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}

/**
 * Contact panel, driven by ScrollTrigger:
 * - data-scene-back / data-scene-front: the R layers rise from below the panel
 * - data-scene-portrait: the portrait rises a little further, for depth
 * - data-scene-item: the heading, copy and buttons rise in
 */
export function ContactScene({ children, className }: SceneProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(motionOk, () => {
        const q = gsap.utils.selector(scope);
        const scrub = { trigger: scope.current, start: "top bottom", end: "top 35%", scrub: 0.8 };
        const mark = pick(q, "[data-scene-back], [data-scene-front]");
        const portrait = pick(q, "[data-scene-portrait]");
        if (mark) gsap.from(mark, { yPercent: 45, ease: "none", scrollTrigger: scrub });
        if (portrait) gsap.from(portrait, { yPercent: 30, ease: "none", scrollTrigger: scrub });
        const items = pick(q, "[data-scene-item]");
        if (items) gsap.from(items, {
          autoAlpha: 0,
          y: 40,
          duration: motionTokens.duration.intro,
          stagger: 0.12 * motionTokens.speed,
          ease: motionTokens.gsapEase,
          scrollTrigger: { trigger: scope.current, start: "top 75%" },
        });
      });
    },
    { scope },
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}

/**
 * About portrait: on load the R rises into the ink panel and the portrait
 * follows; as the page scrolls, the portrait drifts a little against the R.
 * - data-scene-back / data-scene-front: the R layers
 * - data-scene-portrait: the portrait
 */
export function PortraitScene({ children, className }: SceneProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(motionOk, () => {
        const q = gsap.utils.selector(scope);
        const mark = pick(q, "[data-scene-back], [data-scene-front]");
        const portrait = pick(q, "[data-scene-portrait]");
        const ease = motionTokens.gsapEase;
        const k = motionTokens.speed;
        const tl = gsap.timeline({ delay: 0.3 * k, defaults: { ease, duration: 1.2 * k } });
        if (mark) tl.from(mark, { yPercent: 40, autoAlpha: 0 });
        if (portrait) {
          tl.from(portrait, { yPercent: 25, autoAlpha: 0 }, 0.2 * k);
          gsap.to(portrait, {
            yPercent: -6,
            ease: "none",
            scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: true },
          });
        }
      });
    },
    { scope },
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
