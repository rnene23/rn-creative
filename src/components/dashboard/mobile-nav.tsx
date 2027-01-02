"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { activeNav, dashNav } from "@/components/dashboard/nav";
import { cn } from "@/lib/utils";

/** Below lg the sidebar is hidden: the places scroll across the top of the page instead. */
export function MobileNav() {
  const active = activeNav(usePathname());
  return (
    <nav aria-label="Dashboard" className="scroll-fade-x -mx-1 mb-5 flex gap-1 overflow-x-auto px-1 pb-1 lg:hidden">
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
    </nav>
  );
}
