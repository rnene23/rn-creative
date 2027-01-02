"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { openSearchEvent } from "@/components/dashboard/command-menu";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { activeNav, dashNav } from "@/components/dashboard/nav";
import { cn } from "@/lib/utils";

/**
 * Below lg the sidebar is hidden: the places scroll across the top of the page instead, with search at the end
 * (2027-01-02: touch screens had no way to search). The current place is scrolled into view, so on About or Settings
 * it is not hidden past the edge.
 */
export function MobileNav() {
  const active = activeNav(usePathname());
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = row.current;
    const current = scroller?.querySelector<HTMLElement>("[aria-current=page]");
    if (!scroller || !current) return;
    const left = current.offsetLeft - (scroller.clientWidth - current.offsetWidth) / 2;
    scroller.scrollTo({ left: Math.max(0, left) });
  }, [active]);

  return (
    <nav aria-label="Dashboard" className="-mx-1 mb-5 flex items-center gap-2 lg:hidden">
      <div ref={row} className="scroll-fade-x flex min-w-0 flex-1 gap-1 overflow-x-auto px-1 pb-1">
        {dashNav.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              href={item.href}
              aria-current={item.id === active ? "page" : undefined}
              className={cn(
                "flex h-9 shrink-0 items-center gap-2 rounded-full px-3 text-ui font-medium text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring",
                item.id === active && "bg-white text-brand-ink shadow-dash-raised",
              )}
            >
              <Icon className="size-4" strokeWidth={1.75} />
              {item.label}
            </Link>
          );
        })}
      </div>
      <button
        type="button"
        aria-label="Search"
        onClick={() => window.dispatchEvent(new Event(openSearchEvent))}
        className="smooth-chip mb-1 grid size-9 shrink-0 place-items-center rounded-full bg-white text-brand-ink shadow-dash-raised outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Search className="size-4" strokeWidth={1.75} />
      </button>
      <ThemeToggle className="mr-1 mb-1 size-9" />
    </nav>
  );
}
