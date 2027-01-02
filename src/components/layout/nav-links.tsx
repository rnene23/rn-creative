"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { motionTokens, smooth } from "@/components/motion/tokens";

/** Whether a nav link points at the current page or one of its children (/work/recova marks Work). */
export function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Header links as the dashboard reference's segmented control ("Today · 7 days · 30 days", Frost site 2027-01-02):
 * a grey track with a soft raised edge, and the current page on a white pill with the raised shadow. The pill glides
 * to the new link on a page change (Motion layoutId, the smooth curve); reduced motion moves it without the glide.
 */
export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-0.5 rounded-full bg-dash-panel/95 p-1 shadow-dash-raised backdrop-blur-md">
      {siteConfig.nav.map((item) => {
        const current = isCurrent(pathname, item.href);
        return (
          <li key={item.href} className="relative flex">
            {current ? (
              <motion.span
                layoutId="nav-pill"
                transition={smooth(motionTokens.duration.settle)}
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-white shadow-dash-raised"
              />
            ) : null}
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
