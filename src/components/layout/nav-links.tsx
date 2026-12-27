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
 * one highlight marks the current page and glides to the next link on the
 * smooth curve. Redesign (2026-12-27 23:36): Home is a link too, and the
 * highlight is a quiet 10px-cornered box (white at 8% on the dark header, grey
 * on the light one) behind regular-weight labels. Other links show the same
 * box, fainter, on hover.
 * Reduced motion: MotionProvider turns the glide off; the pill only fades.
 */
export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-2">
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
                  className="absolute inset-0 -z-10 rounded-md bg-muted transition-colors duration-1000 ease-smooth group-data-[tone=ink]/header:bg-white/8"
                />
              ) : null}
            </AnimatePresence>
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              className={cn(
                "block rounded-md px-3 py-1.5 text-small outline-none transition-[color,background-color] duration-600 ease-smooth focus-visible:ring-3 focus-visible:ring-ring motion-reduce:transition-none",
                current ? "text-foreground group-data-[tone=ink]/header:text-white" : "text-foreground hover:bg-muted/60 group-data-[tone=ink]/header:text-white group-data-[tone=ink]/header:hover:bg-white/5",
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
