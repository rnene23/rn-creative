import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { RollLabel } from "@/components/ui/roll-label";

/**
 * Button link without an arrow. Frost site (2027-01-02): a full pill; white, outline and outline-ink are all the
 * dashboard's raised white pill now that every surface is light; lime is a lime fill with ink text.
 * Earlier: 10px corners (redesign, 2026-12-27 23:36). White ("Explore my work"), lime
 * ("Case study details") or outline: a 1px white border and white label, for dark surfaces only
 * ("Request my resume" on the home hero, 2026-12-28 03:14), or outline-ink, its ink twin for light surfaces. Sizes: sm 40px, md 44px, lg 48px.
 * Hover (CSS, globals.css): lifts with a soft shadow and the label rolls;
 * the lime pill also gets the light sheen.
 */
const pillLinkVariants = cva(
  "smooth-btn inline-flex shrink-0 items-center justify-center rounded-full font-medium whitespace-nowrap outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      tone: {
        white: "bg-white text-brand-ink shadow-dash-raised",
        lime: "smooth-sheen bg-primary text-primary-foreground shadow-dash-raised",
        outline: "bg-white text-brand-ink shadow-dash-raised",
        // A 1px ink border on light surfaces ("Request my resume" on the home contact card, 2026-12-28 16:09).
        "outline-ink": "bg-white text-brand-ink shadow-dash-raised",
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
