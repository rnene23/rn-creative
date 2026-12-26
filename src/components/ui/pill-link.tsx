import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { RollLabel } from "@/components/ui/roll-label";

/**
 * Pill link without an arrow. White ("Explore my work") or lime
 * ("Case study details"). Sizes: sm 40px, md 44px, lg 48px.
 * Hover (CSS, globals.css): lifts with a soft shadow and the label rolls;
 * the lime pill also gets the light sheen.
 */
const pillLinkVariants = cva(
  "smooth-btn inline-flex shrink-0 items-center justify-center rounded-full font-semibold whitespace-nowrap outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      tone: {
        white: "bg-secondary text-secondary-foreground",
        lime: "smooth-sheen bg-primary text-primary-foreground",
      },
      size: {
        sm: "h-10 px-5 text-small",
        md: "h-11 px-6 text-small",
        lg: "h-12 px-8 text-small",
      },
    },
    defaultVariants: { tone: "white", size: "sm" },
  },
);

type PillLinkProps = Omit<React.ComponentProps<typeof Link>, "children"> &
  VariantProps<typeof pillLinkVariants> & { children: React.ReactNode };

export function PillLink({ className, tone, size, children, ...props }: PillLinkProps) {
  return (
    <Link
      data-inspect={tone === "lime" ? "Lime button" : "Secondary button"}
      className={cn(pillLinkVariants({ tone, size }), className)}
      {...props}
    >
      <RollLabel>{children}</RollLabel>
    </Link>
  );
}
