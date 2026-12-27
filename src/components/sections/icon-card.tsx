import type { IconItem } from "@/content/home";
import { HoverCard, HoverTile } from "@/components/motion/reveal";

/**
 * White card (14px corners, 20px padding) with a 48px ink icon tile (lime
 * icon), a 24px title and 14px copy, as in the redesign's process cards
 * (2026-12-27 23:36). Lifts with a soft shadow on hover; the tile tilts.
 */
export function IconCard({ item }: { item: IconItem }) {
  const Icon = item.icon;
  return (
    <HoverCard className="h-full rounded-lg bg-card p-5 lg:min-h-55">
      <HoverTile className="grid size-12 place-items-center rounded-tile bg-brand-ink text-brand-lime">
        <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
      </HoverTile>
      <h3 className="mt-6 text-title">{item.title}</h3>
      <p className="mt-2.5 text-small text-muted-foreground">{item.body}</p>
    </HoverCard>
  );
}
