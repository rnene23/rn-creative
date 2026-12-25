import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Pill link without an arrow. White ("Explore my work") or lime
 * ("Case study details"). Sizes: sm 40px, md 44px, lg 48px.
 */
const pillLinkVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-full font-semibold whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      tone: {
        white: "bg-secondary text-secondary-foreground hover:bg-muted",
        lime: "bg-primary text-primary-foreground hover:bg-primary/85",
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

type PillLinkProps = React.ComponentProps<typeof Link> &
  VariantProps<typeof pillLinkVariants>;

export function PillLink({ className, tone, size, ...props }: PillLinkProps) {
  return <Link className={cn(pillLinkVariants({ tone, size }), className)} {...props} />;
}
