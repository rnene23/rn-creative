import type { IconItem } from "@/content/home";
import { StaggerItem, StaggerList } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

/**
 * The four services in one white panel (redesign, 2026-12-27 23:36; the same
 * on Home and About): 20px padding, four equal columns split by hairlines, a
 * 48px ink icon tile (lime icon), a 24px title and 14px copy. The last
 * service, Front-end, is an ink card with a white tile and an ink icon.
 * The columns rise in one after another; the Front-end card lifts on hover.
 */
export function ServicesPanel({ items, className }: { items: IconItem[]; className?: string }) {
  return (
    <StaggerList
      className={cn(
        "grid gap-y-2 rounded-xl bg-card p-5 sm:grid-cols-2 lg:grid-cols-4",
        className,
      )}
    >
      {items.map((item, index) => {
        const Icon = item.icon;
        const ink = index === items.length - 1;
        return (
          <StaggerItem
            key={item.title}
            className={cn(
              "p-5 lg:min-h-64",
              ink
                ? "smooth-card rounded-lg bg-brand-ink text-white"
                : "lg:border-r lg:border-border/60 lg:[&:nth-last-child(2)]:border-r-0",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "grid size-12 place-items-center rounded-tile",
                ink ? "bg-card text-brand-ink" : "bg-brand-ink text-brand-lime",
              )}
            >
              <Icon className="size-6" strokeWidth={1.75} />
            </span>
            <h3 className={cn("text-title", ink ? "mt-6" : "mt-5")}>{item.title}</h3>
            <p className={cn("text-small", ink ? "mt-3 text-white/85" : "mt-2 text-muted-foreground")}>{item.body}</p>
          </StaggerItem>
        );
      })}
    </StaggerList>
  );
}
