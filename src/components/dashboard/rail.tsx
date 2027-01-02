"use client";

import { Globe } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { activeNav, dashNav } from "@/components/dashboard/nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { cn } from "@/lib/utils";

/**
 * The icon rail: an ink capsule of places (the selected one raised, with a lime mark inside the ink), a light capsule
 * with the content meter and the rotated studio name, the theme toggle (from lg: below that the phone bar has it), and
 * an ink button that opens the site. The rail and that button stay ink in the dark theme (keep-light), as in Graphite.
 */
export function Rail({ fill }: { fill: { filled: number; empty: number } | null }) {
  const active = activeNav(usePathname());
  const total = fill ? fill.filled + fill.empty : 0;
  const ticks = 24;
  const on = fill && total > 0 ? Math.round((fill.filled / total) * ticks) : 0;

  return (
    <div className="hidden w-12 shrink-0 flex-col items-center gap-2 md:flex">
      <nav aria-label="Dashboard" className="keep-light flex w-12 flex-col items-center gap-1 rounded-frame bg-brand-ink py-2 shadow-dash-ink">
        <span aria-hidden="true" className="mb-1 grid size-8 place-items-center">
          {/* eslint-disable-next-line @next/next/no-img-element -- a fixed 20px SVG mark */}
          <img src="/images/logo-icon-on-dark.svg" alt="" className="size-5" />
        </span>
        <span aria-hidden="true" className="mb-1 h-px w-6 bg-ink-raised" />
        {dashNav.map((item) => {
          const Icon = item.icon;
          const current = item.id === active;
          return (
            <Link
              key={item.id}
              href={item.href}
              aria-label={item.label}
              title={item.label}
              aria-current={current ? "page" : undefined}
              className={cn(
                "relative grid size-9 place-items-center rounded-md text-white/55 outline-none transition-colors duration-500 ease-smooth hover:text-white focus-visible:ring-2 focus-visible:ring-brand-lime",
                current && "bg-ink-raised text-white shadow-dash-ink",
              )}
            >
              {current ? <span aria-hidden="true" className="absolute top-2 -left-1 h-5 w-[3px] rounded-full bg-brand-lime" /> : null}
              <Icon className="size-4" strokeWidth={1.75} />
            </Link>
          );
        })}
      </nav>

      <div className="flex min-h-0 w-12 flex-1 flex-col items-center gap-3 overflow-hidden rounded-frame bg-white/60 py-3" title={fill ? `${fill.filled} of ${total} fields filled` : undefined}>
        <span className="font-mono text-micro text-subtle-foreground">FILL</span>
        <span aria-hidden="true" className="flex flex-col gap-[3px]">
          {Array.from({ length: ticks }, (_, index) => (
            <span key={index} className={cn("h-[2px] w-3.5 rounded-full", index < ticks - on ? "bg-dash-frame" : "bg-brand-ink")} />
          ))}
        </span>
        <span className="sr-only">{fill ? `${fill.filled} of ${total} content fields filled` : ""}</span>
        <span aria-hidden="true" className="mt-auto font-mono text-micro tracking-[0.2em] whitespace-nowrap text-subtle-foreground uppercase [writing-mode:vertical-rl] rotate-180">
          RN Creative · Content studio
        </span>
      </div>

      <ThemeToggle className="hidden size-12 lg:grid" />
      <Link
        href="/"
        target="_blank"
        aria-label="Open the site in a new tab"
        title="Open the site"
        className="keep-light smooth-chip grid size-12 shrink-0 place-items-center rounded-full bg-brand-ink text-white shadow-dash-ink outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <Globe className="size-4" strokeWidth={1.75} />
      </Link>
    </div>
  );
}

/** The rail's place while the address and numbers load (it reads the path, so it streams in inside Suspense). */
export function RailSkeleton() {
  return (
    <div aria-hidden="true" className="hidden w-12 shrink-0 flex-col items-center gap-2 md:flex">
      <span className="keep-light h-72 w-12 rounded-frame bg-brand-ink shadow-dash-ink" />
      <span className="w-12 flex-1 rounded-frame bg-white/60" />
      <span className="hidden size-12 rounded-full bg-white lg:block" />
      <span className="keep-light size-12 rounded-full bg-brand-ink" />
    </div>
  );
}
