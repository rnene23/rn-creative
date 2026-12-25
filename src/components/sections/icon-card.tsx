import { cn } from "@/lib/utils";
import type { IconItem } from "@/content/home";

type IconCardProps = {
  item: IconItem;
  /** compact: service cards (24px padding). roomy: process cards (32px top and bottom). */
  variant?: "compact" | "roomy";
};

/** White card with an ink icon tile (64px, lime icon), title and body. */
export function IconCard({ item, variant = "compact" }: IconCardProps) {
  const Icon = item.icon;
  const roomy = variant === "roomy";
  return (
    <article className={cn("h-full rounded-lg bg-card px-6", roomy ? "py-8" : "py-6")}>
      <div className="grid size-16 place-items-center rounded-lg bg-brand-ink text-brand-lime">
        <Icon className="size-7" strokeWidth={1.75} aria-hidden="true" />
      </div>
      <h3 className={cn("text-title", roomy ? "mt-7" : "mt-5")}>{item.title}</h3>
      <p className="mt-2 text-small text-muted-foreground">{item.body}</p>
    </article>
  );
}
