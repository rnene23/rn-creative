import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { RollLabel } from "@/components/ui/roll-label";

/**
 * Lime pill link with an ink arrow circle, as used for "Start a project".
 * Sizes from the design: sm 40px (header), md 44px (CTA panel), lg 48px (hero).
 * Hover (CSS, globals.css): lifts with a soft shadow, a light sheen sweeps
 * across, the label rolls, and the arrow circle turns white as the arrow nudges forward.
 */
const arrowLinkVariants = cva(
  "group/arrow smooth-btn smooth-sheen inline-flex shrink-0 items-center rounded-full bg-primary font-semibold whitespace-nowrap text-primary-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      size: {
        sm: "h-10 gap-2 pr-1.5 pl-5 text-small",
        md: "h-11 gap-2.5 pr-2 pl-5 text-small",
        lg: "h-12 gap-3 pr-2 pl-6 text-small",
      },
    },
    defaultVariants: { size: "sm" },
  },
);

const circleSize = { sm: "size-7", md: "size-7", lg: "size-8" } as const;

const arrowMove =
  "transition-transform duration-600 ease-smooth group-hover/arrow:translate-x-0.5 group-focus-visible/arrow:translate-x-0.5 motion-reduce:transition-none";

type ArrowLinkProps = Omit<React.ComponentProps<typeof Link>, "children"> &
  VariantProps<typeof arrowLinkVariants> & {
    /** circle: arrow in an ink circle (header, hero). inline: plain arrow (CTA panel). */
    arrow?: "circle" | "inline";
    children: React.ReactNode;
  };

export function ArrowLink({ className, size, arrow = "circle", children, ...props }: ArrowLinkProps) {
  if (arrow === "inline") {
    return (
      <Link data-inspect="Primary button" className={cn(arrowLinkVariants({ size }), "pr-5", className)} {...props}>
        <RollLabel>{children}</RollLabel>
        <ArrowRight className={cn("size-4", arrowMove)} aria-hidden="true" />
      </Link>
    );
  }
  return (
    <Link data-inspect="Primary button" className={cn(arrowLinkVariants({ size }), className)} {...props}>
      <RollLabel>{children}</RollLabel>
      <span
        aria-hidden="true"
        className={cn(
          "grid place-items-center rounded-full bg-brand-ink text-brand-lime transition-colors duration-600 ease-smooth group-hover/arrow:bg-white group-hover/arrow:text-brand-ink",
          circleSize[size ?? "sm"],
        )}
      >
        <ArrowRight className={cn("size-4", arrowMove)} />
      </span>
    </Link>
  );
}
