import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { RollLabel } from "@/components/ui/roll-label";

/**
 * Button link with an arrow circle: 10px corners (redesign, 2026-12-27 23:36).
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
  "group/arrow smooth-btn inline-flex shrink-0 items-center rounded-md font-semibold whitespace-nowrap outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      tone: {
        lime: "smooth-sheen bg-primary text-primary-foreground",
        ink: "bg-brand-ink text-white",
        header:
          "smooth-sheen bg-brand-ink text-white before:opacity-0 group-data-[tone=ink]/header:bg-primary group-data-[tone=ink]/header:text-primary-foreground group-data-[tone=ink]/header:before:opacity-100",
      },
      size: {
        sm: "h-10 gap-2.5 pr-2 pl-4.5 text-small",
        md: "h-11 gap-2.5 pr-2.5 pl-5 text-small",
        lg: "h-12 gap-2.5 pr-3 pl-5 text-small",
      },
    },
    defaultVariants: { tone: "lime", size: "sm" },
  },
);

const circleSize = { sm: "size-6.5", md: "size-6.5", lg: "size-6.5" } as const;

// On the ink pill, lime is a colour on ink: a lime circle with an ink arrow.
const circleTone = {
  lime: "bg-brand-ink text-brand-lime group-hover/arrow:bg-white group-hover/arrow:text-brand-ink",
  ink: "bg-brand-lime text-brand-ink group-hover/arrow:bg-white",
  header:
    "bg-brand-lime text-brand-ink group-hover/arrow:bg-white group-data-[tone=ink]/header:bg-brand-ink group-data-[tone=ink]/header:text-brand-lime group-data-[tone=ink]/header:group-hover/arrow:bg-white group-data-[tone=ink]/header:group-hover/arrow:text-brand-ink",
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
