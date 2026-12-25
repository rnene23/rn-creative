"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ArrowLink } from "@/components/ui/arrow-link";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

/** Menu for screens below md. The design has no mobile layout yet. */
export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger
        className="grid size-10 place-items-center rounded-full bg-muted text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring md:hidden"
        aria-label="Open menu"
      >
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent side="right" className="gap-0 bg-card p-6 pt-16">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <nav aria-label="Main">
          <ul className="flex flex-col gap-1">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <SheetClose asChild>
                  <Link
                    href={item.href}
                    className="block rounded-md py-3 font-heading text-title outline-none focus-visible:ring-3 focus-visible:ring-ring"
                  >
                    {item.label}
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>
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
