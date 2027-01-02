import type { IconItem } from "@/content/home";
import { HoverCard, HoverTile } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type IconCardProps = {
  item: IconItem;
  /** white (default), or ink: the Front-end card among the home services, marked by an ink tile with a lime icon. */
  tone?: "white" | "ink";
  className?: string;
};

/**
 * Frost site (2027-01-02, after the dashboard cards): a white card with 20px corners and the dashboard's soft card
 * shadow, no border, 20px padding (2027-01-02). The icon sits on a 44px tile: grey with an ink icon, or, for the one highlighted card, ink with
 * a lime icon (lime as a colour on ink, as the dashboard's banner mark). A 24px medium title and 14px copy. Lifts as
 * a larger shadow blooms on hover; the tile tilts.
 */
export function IconCard({ item, tone = "white", className }: IconCardProps) {
  const Icon = item.icon;
  const ink = tone === "ink";
  return (
    <HoverCard className={cn("h-full rounded-card bg-white p-5 shadow-dash-card", className)}>
      <HoverTile
        className={cn(
          "grid size-11 origin-center place-items-center rounded-tile",
          ink ? "bg-brand-ink text-brand-lime shadow-dash-ink" : "bg-dash-panel text-brand-ink",
        )}
      >
        <Icon className="size-5.5" strokeWidth={1.6} aria-hidden="true" />
      </HoverTile>
      <h3 className="mt-6 text-title text-brand-ink">{item.title}</h3>
      <p className="mt-2.5 text-small leading-5 text-muted-foreground">{item.body}</p>
    </HoverCard>
  );
}
