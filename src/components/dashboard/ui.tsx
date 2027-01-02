import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/*
 * Dashboard parts (2027-01-02, after the Frost reference in public/images/Dashboard). The rules:
 * - Grey is structure, white is what is on top or selected, ink is what acts. Colour only means status.
 * - Lime is a fill with ink text (one per area), or a colour on ink. Lime dots on light get an ink ring.
 * - Red (signal-red) is a dot or a single bar, never a fill.
 * - Mono (Google Sans Code) is the system's voice: labels, paths, IDs and numbers.
 */

/** Uppercase mono label: sidebar groups, column headers, breadcrumbs. */
export function MonoLabel({ className, ...props }: ComponentProps<"span">) {
  return <span className={cn("font-mono text-micro tracking-[0.08em] text-subtle-foreground uppercase", className)} {...props} />;
}

export function Kbd({ className, ...props }: ComponentProps<"kbd">) {
  return (
    <kbd
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center rounded-sm px-1 font-mono text-micro font-medium tracking-normal",
        "bg-white text-muted-foreground ring-1 ring-brand-ink/10",
        className,
      )}
      {...props}
    />
  );
}

/** Ink-on-ink key hint, for ink buttons. */
export function InkKbd({ className, ...props }: ComponentProps<"kbd">) {
  return <Kbd className={cn("bg-ink-raised text-white/70 shadow-none", className)} {...props} />;
}

export type Tone = "ok" | "bad" | "idle" | "ink";

/** Status dot. ok is lime with an ink ring (lime alone is invisible on light), bad is red, idle a hollow ring. */
export function Dot({ tone, className }: { tone: Tone; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block size-2 shrink-0 rounded-full",
        tone === "ok" && "bg-brand-lime ring-[1.5px] ring-brand-ink",
        tone === "bad" && "bg-signal-red",
        tone === "idle" && "ring-[1.5px] ring-subtle-foreground ring-inset",
        tone === "ink" && "bg-brand-ink",
        className,
      )}
    />
  );
}

/** Status chip: grey pill with a dot. attention is the one lime fill of an area ("Waiting on you"). */
export function StatusPill({ tone, children, attention, className }: { tone?: Tone; children: ReactNode; attention?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-micro font-medium whitespace-nowrap",
        attention ? "bg-brand-lime text-brand-ink" : "bg-dash-inset/70 text-muted-foreground",
        className,
      )}
    >
      {tone && !attention ? <Dot tone={tone} className="size-1.5" /> : null}
      {children}
    </span>
  );
}

/** Round count badge. lime: needs you (ink text on lime). */
export function CountBadge({ children, lime, className }: { children: ReactNode; lime?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 font-mono text-micro font-medium",
        lime ? "bg-brand-lime text-brand-ink" : "text-subtle-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

// relative: a label hidden on phones (sr-only, so absolute) stays inside its button instead of widening the page.
const pill = "relative inline-flex h-9 shrink-0 items-center gap-2 rounded-full px-4 text-ui font-medium whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-dash-panel disabled:pointer-events-none disabled:opacity-45";
const buttonTones = {
  ink: "smooth-chip bg-brand-ink text-white shadow-dash-ink hover:bg-ink-raised",
  white: "smooth-chip bg-white text-brand-ink shadow-dash-raised",
  outline: "smooth-chip bg-transparent text-brand-ink ring-1 ring-border ring-inset hover:bg-white",
  ghost: "text-muted-foreground hover:bg-white/70 hover:text-brand-ink",
} as const;

export type ButtonTone = keyof typeof buttonTones;

export function DashButton({ tone = "white", className, ...props }: ComponentProps<"button"> & { tone?: ButtonTone }) {
  return <button type="button" className={cn(pill, buttonTones[tone], className)} {...props} />;
}

export function DashLink({ tone = "white", className, ...props }: ComponentProps<typeof Link> & { tone?: ButtonTone }) {
  return <Link className={cn(pill, buttonTones[tone], className)} {...props} />;
}

/** The small outline link at a card's top right ("All 9 →"). */
export function CardLink({ className, children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "smooth-chip inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-ui font-medium text-brand-ink ring-1 ring-border ring-inset outline-none hover:bg-dash-panel focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}

export function Card({ className, ...props }: ComponentProps<"section">) {
  return <section className={cn("min-w-0 rounded-card bg-white p-5 shadow-dash-card sm:p-6", className)} {...props} />;
}

export function CardHeader({ title, count, countLime, action, description, className }: { title: ReactNode; count?: ReactNode; countLime?: boolean; action?: ReactNode; description?: ReactNode; className?: string }) {
  return (
    <header className={cn("mb-4 flex min-h-8 items-start justify-between gap-4", className)}>
      <div className="min-w-0">
        <h2 className="flex items-center gap-2 font-heading text-body font-semibold text-brand-ink">
          {title}
          {count !== undefined ? <CountBadge lime={countLime} className={countLime ? "" : "bg-dash-inset"}>{count}</CountBadge> : null}
        </h2>
        {description ? <p className="mt-1 text-ui text-subtle-foreground">{description}</p> : null}
      </div>
      {action}
    </header>
  );
}

/** The page's header: mono breadcrumb, title, one line of facts, and the actions on the right. */
export function PageHeader({ crumbs, title, meta, actions }: { crumbs: string[]; title: ReactNode; meta?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
      <div className="min-w-0">
        <MonoLabel>{["RN Creative", ...crumbs].join(" / ")}</MonoLabel>
        <h1 className="mt-2 text-dash-title text-brand-ink">{title}</h1>
        {meta ? <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-ui text-subtle-foreground">{meta}</div> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2 max-sm:w-full">{actions}</div> : null}
    </header>
  );
}

/** A run of thin bars, one per field: ink filled, faint empty, red missing (the reference's "last 24 runs"). */
export function MarkStrip({ marks, className }: { marks: ("filled" | "empty" | "missing")[]; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("flex h-5 items-stretch gap-[2px]", className)}>
      {marks.map((mark, index) => (
        <span
          key={index}
          className={cn(
            "w-[3px] shrink-0 rounded-[1px]",
            mark === "filled" && "bg-brand-ink",
            mark === "empty" && "bg-[repeating-linear-gradient(to_bottom,var(--subtle-foreground)_0_1px,transparent_1px_3px)] opacity-50",
            mark === "missing" && "bg-signal-red",
          )}
        />
      ))}
    </span>
  );
}

/** An ink tile with a lime icon: the banner's mark. */
export function InkTile({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("grid size-8 shrink-0 place-items-center rounded-md bg-brand-ink text-brand-lime [&_svg]:size-4", className)}>{children}</span>;
}

/** A sentence with actions, on an inset strip (the reference's alert banner). */
export function Banner({ icon, children, actions, tone = "inset", className }: { icon: ReactNode; children: ReactNode; actions?: ReactNode; tone?: "inset" | "white"; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3 rounded-xl px-3 py-2.5 sm:flex-nowrap", tone === "inset" ? "bg-dash-panel" : "bg-white shadow-dash-card", className)}>
      <InkTile>{icon}</InkTile>
      <p className="min-w-0 flex-1 text-ui text-brand-ink max-sm:basis-[calc(100%-2.75rem)]">{children}</p>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2 max-sm:w-full">{actions}</div> : null}
    </div>
  );
}

/** Underlined tabs with counts. Links, so a tab has its own address (?tab=…). */
export function TabLinks({ tabs, active, className }: { tabs: { id: string; label: string; href: string; count?: number; dirty?: boolean }[]; active: string; className?: string }) {
  return (
    <nav aria-label="Sections" className={cn("scroll-fade-x flex gap-5 overflow-x-auto border-b border-dash-line", className)}>
      {tabs.map((tab) => (
        <Link
          key={tab.id}
          href={tab.href}
          scroll={false}
          aria-current={tab.id === active ? "page" : undefined}
          className={cn(
            "relative -mb-px flex shrink-0 items-center gap-1 border-b-2 pt-1 pb-2.5 text-ui font-medium whitespace-nowrap outline-none focus-visible:text-brand-ink",
            tab.id === active ? "border-brand-ink text-brand-ink" : "border-transparent text-subtle-foreground hover:text-brand-ink",
          )}
        >
          {tab.label}
          {tab.count !== undefined ? <sup className="font-mono text-micro text-subtle-foreground">{tab.count}</sup> : null}
          {tab.dirty ? <Dot tone="ink" className="ml-0.5 size-1.5" /> : null}
        </Link>
      ))}
    </nav>
  );
}
