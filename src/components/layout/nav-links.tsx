"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { motionTokens, smooth } from "@/components/motion/tokens";

/** Whether a nav link points at the current page or one of its children (/work/recova marks Work). */
export function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Header links as the dashboard reference's segmented control ("Today · 7 days · 30 days", Frost site 2027-01-02):
 * a grey track with a soft raised edge, and the current page on a white pill with the raised shadow. On a page change
 * the pill slides sideways to the new link (the smooth curve). It is placed from the links' offsets inside the track,
 * not their place on screen, so it never drifts up or down as the header moves (2027-01-02: with Motion's layoutId it
 * rose from below when the header's height changed). Before the first measure, and with no current link, the pill sits
 * in the current link itself; reduced motion moves it without the slide.
 */
export function NavLinks() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const track = useRef<HTMLUListElement>(null);
  const [pill, setPill] = useState<{ x: number; width: number } | null>(null);
  const currentIndex = siteConfig.nav.findIndex((item) => isCurrent(pathname, item.href));

  useLayoutEffect(() => {
    const list = track.current;
    if (!list) return;
    const measure = () => {
      const link = currentIndex === -1 ? null : list.querySelectorAll<HTMLElement>(":scope > li")[currentIndex];
      setPill(link ? { x: link.offsetLeft, width: link.offsetWidth } : null);
    };
    measure();
    // Webfonts and window resizes change the links' widths.
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [currentIndex]);

  return (
    <ul ref={track} className="relative flex items-center gap-0.5 rounded-full bg-dash-panel/95 p-1 shadow-dash-raised backdrop-blur-md">
      {pill ? (
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ x: pill.x, width: pill.width }}
          transition={reduce ? { duration: 0 } : smooth(motionTokens.duration.settle)}
          className="absolute top-1 bottom-1 left-0 rounded-full bg-white shadow-dash-raised"
        />
      ) : null}
      {siteConfig.nav.map((item, index) => {
        const current = index === currentIndex;
        return (
          <li key={item.href} className="relative flex">
            {current && !pill ? <span aria-hidden="true" className="absolute inset-0 rounded-full bg-white shadow-dash-raised" /> : null}
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              className={cn(
                "relative flex h-8 items-center rounded-full px-4 text-ui font-medium outline-none transition-colors duration-600 ease-smooth focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
                current ? "text-brand-ink" : "text-subtle-foreground hover:text-brand-ink",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
