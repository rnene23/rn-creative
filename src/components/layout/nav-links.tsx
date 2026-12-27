"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { motionTokens, smooth } from "@/components/motion/tokens";

/** Whether a nav link points at the current page or one of its children (/work/recova marks Work). */
export function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Header links. Ink glide (chosen 2026-12-27 from the nav options preview):
 * one ink pill marks the current page and glides to the next link on the
 * smooth curve, and the label turns white. On the home page no link is
 * current, so the pill fades out. Other links show a quiet grey pill on hover.
 * Reduced motion: MotionProvider turns the glide off; the pill only fades.
 */
export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-1">
      {siteConfig.nav.map((item) => {
        const current = isCurrent(pathname, item.href);
        return (
          <li key={item.href} className="relative isolate">
            <AnimatePresence>
              {current ? (
                <motion.span
                  layoutId="nav-current"
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={smooth(motionTokens.duration.settle)}
                  className="absolute inset-0 -z-10 rounded-full bg-brand-ink transition-colors duration-1000 ease-smooth group-data-[tone=ink]/header:bg-white"
                />
              ) : null}
            </AnimatePresence>
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              className={cn(
                "block rounded-full px-4 py-2 text-small font-medium outline-none transition-[color,background-color] duration-600 ease-smooth focus-visible:ring-3 focus-visible:ring-ring motion-reduce:transition-none",
                current ? "text-white group-data-[tone=ink]/header:text-brand-ink" : "text-foreground hover:bg-muted group-data-[tone=ink]/header:text-white group-data-[tone=ink]/header:hover:bg-white/10",
                "group-data-[tone=ink]/header:focus-visible:ring-white",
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
