import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { RollLabel } from "@/components/ui/roll-label";

/**
 * Button link with an arrow circle. Frost site (2027-01-02, after the dashboard): a full pill; ink is the primary, with
 * the dashboard's ink shadow and a lime circle (lime as a colour on ink), and every tone is ink on light surfaces.
 * Earlier: 10px corners (redesign, 2026-12-27 23:36).
 * - lime (default): lime pill, ink circle ("Start a project").
 * - ink: ink button, lime circle ("Request my resume" on the contact page).
 * - header: follows the header's tone (2026-12-28): ink with a lime circle on
 *   the light header, lime with an ink circle on the dark one. The sheen only
 *   shows on lime.
 * Sizes from the design: sm 40px (header), md 44px (CTA panel), lg 48px (hero).
 * Hover (CSS, globals.css): lifts with a soft shadow, the label rolls, and the
 * arrow circle turns white as the arrow nudges forward. The lime pill also gets a light sheen.
 */
const arrowLinkVariants = cva(
  "group/arrow smooth-btn inline-flex shrink-0 items-center rounded-full font-medium whitespace-nowrap outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      tone: {
        lime: "bg-brand-ink text-white shadow-dash-ink hover:bg-ink-raised",
        ink: "bg-brand-ink text-white shadow-dash-ink hover:bg-ink-raised",
        // A faint light ring, so it still reads over the ink half of the About hero.
        header: "bg-brand-ink text-white shadow-dash-ink ring-1 ring-white/15 hover:bg-ink-raised",
      },
      size: {
        sm: "h-10 gap-2.5 pr-1.5 pl-4.5 text-small",
        md: "h-11 gap-2.5 pr-2 pl-5 text-small",
        lg: "h-12 gap-3 pr-2 pl-5.5 text-small",
      },
    },
    defaultVariants: { tone: "lime", size: "sm" },
  },
);

const circleSize = { sm: "size-7", md: "size-7", lg: "size-8" } as const;

// On the ink pill, lime is a colour on ink: a lime circle with an ink arrow.
const circleTone = {
  lime: "bg-brand-lime text-brand-ink group-hover/arrow:bg-white",
  ink: "bg-brand-lime text-brand-ink group-hover/arrow:bg-white",
  header: "bg-brand-lime text-brand-ink group-hover/arrow:bg-white",
} as const;

const arrowMove =
  "transition-transform duration-600 ease-smooth group-hover/arrow:translate-x-0.5 group-focus-visible/arrow:translate-x-0.5 motion-reduce:transition-none";

type ArrowLinkProps = Omit<React.ComponentProps<typeof Link>, "children"> &
  VariantProps<typeof arrowLinkVariants> & {
    /** circle: arrow in a circle (header, hero). inline: plain arrow (CTA panel). */
    arrow?: "circle" | "inline";
    /** Icon in the circle. Default: an arrow. The contact page's "Send an email" uses SendHorizontal. */
    icon?: LucideIcon;
    children: React.ReactNode;
  };

export function ArrowLink({ className, tone, size, arrow = "circle", icon: Icon = ArrowRight, children, ...props }: ArrowLinkProps) {
  if (arrow === "inline") {
    return (
      <Link className={cn(arrowLinkVariants({ tone, size }), "pr-5", className)} {...props}>
        <RollLabel>{children}</RollLabel>
        <Icon className={cn("size-4", arrowMove)} aria-hidden="true" />
      </Link>
    );
  }
  return (
    <Link className={cn(arrowLinkVariants({ tone, size }), className)} {...props}>
      <RollLabel>{children}</RollLabel>
      <span
        aria-hidden="true"
        className={cn(
          "grid place-items-center rounded-full transition-colors duration-600 ease-smooth",
          circleTone[tone ?? "lime"],
          circleSize[size ?? "sm"],
        )}
      >
        <Icon className={cn("size-4", arrowMove)} />
      </span>
    </Link>
  );
}

type ArrowButtonProps = Omit<React.ComponentProps<"button">, "children"> &
  VariantProps<typeof arrowLinkVariants> & { icon?: LucideIcon; children: React.ReactNode };

/** The ArrowLink look on a button (2027-01-02): the Contact cards' triggers for the Start a project and resume dialogs. */
export function ArrowButton({ className, tone, size, icon: Icon = ArrowRight, type = "button", children, ...props }: ArrowButtonProps) {
  return (
    <button type={type} className={cn(arrowLinkVariants({ tone, size }), "cursor-pointer", className)} {...props}>
      <RollLabel>{children}</RollLabel>
      <span
        aria-hidden="true"
        className={cn(
          "grid place-items-center rounded-full transition-colors duration-600 ease-smooth",
          circleTone[tone ?? "lime"],
          circleSize[size ?? "sm"],
        )}
      >
        <Icon className={cn("size-4", arrowMove)} />
      </span>
    </button>
  );
}
