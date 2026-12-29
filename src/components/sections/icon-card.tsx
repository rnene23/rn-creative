import type { IconItem } from "@/content/home";
import { HoverCard, HoverTile } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type IconCardProps = {
  item: IconItem;
  /** white (default), or ink: the Front-end card among the home services (Home.jpg, 2026-12-28 03:14). */
  tone?: "white" | "ink";
  className?: string;
};

/**
 * Card (14px corners, 20px padding) with a large 52px line icon, a 24px title
 * and 14px copy. Home redesign (2026-12-28 04:21): the icon stands on its own,
 * with no tile: ink on the white card, lime on the ink card (lime as a colour
 * on ink). Lifts with a soft shadow on hover; the icon tilts.
 */
export function IconCard({ item, tone = "white", className }: IconCardProps) {
  const Icon = item.icon;
  const ink = tone === "ink";
  return (
    <HoverCard className={cn("h-full rounded-lg p-5", ink ? "bg-brand-ink text-white" : "bg-card", className)}>
      <HoverTile className={cn("size-13 origin-center", ink ? "text-brand-lime" : "text-brand-ink")}>
        {/* 52px (asked for 2026-12-28, down from 56px); a 1.2 stroke keeps the ~2.6px line. */}
        <Icon className="size-13" strokeWidth={1.2} aria-hidden="true" />
      </HoverTile>
      <h3 className="mt-4 text-title">{item.title}</h3>
      <p className={cn("mt-2.5 text-small", ink ? "text-white/85" : "text-muted-foreground")}>{item.body}</p>
    </HoverCard>
  );
}
