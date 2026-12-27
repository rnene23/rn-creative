"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { motion, stagger } from "motion/react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { isCurrent } from "@/components/layout/nav-links";
import { ArrowLink } from "@/components/ui/arrow-link";
import { riseIn } from "@/components/motion/reveal";
import { motionTokens } from "@/components/motion/tokens";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

/**
 * Menu for screens below md. The design has no mobile layout yet. Links rise in one by one when it opens.
 * The current page sits in an ink pill, as in the header (no glide: the menu closes on tap).
 */
export function MobileNav() {
  const pathname = usePathname();
  return (
    <Sheet>
      <SheetTrigger
        className="smooth-chip grid size-10 place-items-center rounded-full bg-muted text-foreground outline-none hover:bg-card focus-visible:ring-3 focus-visible:ring-ring group-data-[tone=ink]/header:bg-white/8 group-data-[tone=ink]/header:text-white group-data-[tone=ink]/header:hover:bg-white/15 group-data-[tone=ink]/header:focus-visible:ring-white md:hidden"
        aria-label="Open menu"
      >
        <Menu className="size-5" />
      </SheetTrigger>
      {/* Glides in on the smooth curve (1.1s at 2x) and leaves faster (0.6s). */}
      <SheetContent
        side="right"
        className="gap-0 bg-card p-6 pt-16 duration-1100 ease-smooth data-closed:duration-600 data-[side=right]:data-open:slide-in-from-right-full data-[side=right]:data-closed:slide-out-to-right-full"
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <nav aria-label="Main">
          <motion.ul
            className="flex flex-col gap-1"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { delayChildren: stagger(0.06 * motionTokens.speed, { startDelay: 0.15 * motionTokens.speed }) } } }}
          >
            {siteConfig.nav.map((item) => (
              <motion.li key={item.href} variants={riseIn}>
                <SheetClose asChild>
                  <Link
                    href={item.href}
                    aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                    className={cn(
                      "block rounded-full px-5 py-3 font-heading text-title outline-none focus-visible:ring-3 focus-visible:ring-ring",
                      isCurrent(pathname, item.href) ? "bg-brand-ink text-white" : "text-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                </SheetClose>
              </motion.li>
            ))}
          </motion.ul>
        </nav>
        <SheetClose asChild>
          <ArrowLink href={siteConfig.cta.href} className="mt-8 self-start">
            {siteConfig.cta.label}
          </ArrowLink>
        </SheetClose>
      </SheetContent>
    </Sheet>
  );
}
