import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { RollLabel } from "@/components/ui/roll-label";

/**
 * Button link without an arrow, 10px corners (redesign, 2026-12-27 23:36). White ("Explore my work"), lime
 * ("Case study details") or outline: a 1px white border and white label, for dark surfaces only
 * ("Request my resume" on the home hero, 2026-12-28 03:14), or outline-ink, its ink twin for light surfaces. Sizes: sm 40px, md 44px, lg 48px.
 * Hover (CSS, globals.css): lifts with a soft shadow and the label rolls;
 * the lime pill also gets the light sheen.
 */
const pillLinkVariants = cva(
  "smooth-btn inline-flex shrink-0 items-center justify-center rounded-md font-semibold whitespace-nowrap outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      tone: {
        white: "bg-secondary text-secondary-foreground",
        lime: "smooth-sheen bg-primary text-primary-foreground",
        outline: "border border-white bg-transparent text-white hover:bg-white/8",
        // A 1px ink border on light surfaces ("Request my resume" on the home contact card, 2026-12-28 16:09).
        "outline-ink": "border border-brand-ink bg-transparent text-foreground hover:bg-muted",
      },
      size: {
        sm: "h-10 px-5 text-small",
        md: "h-11 px-6 text-small",
        lg: "h-12 px-5 text-small",
      },
    },
    defaultVariants: { tone: "white", size: "sm" },
  },
);

type PillLinkProps = Omit<React.ComponentProps<typeof Link>, "children"> &
  VariantProps<typeof pillLinkVariants> & { children: React.ReactNode };

export function PillLink({ className, tone, size, children, ...props }: PillLinkProps) {
  return (
    <Link className={cn(pillLinkVariants({ tone, size }), className)} {...props}>
      <RollLabel>{children}</RollLabel>
    </Link>
  );
}
