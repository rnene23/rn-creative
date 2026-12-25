import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** White pill link without an arrow, as used for "Explore my work". */
const pillLinkVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-full bg-secondary font-medium whitespace-nowrap text-secondary-foreground transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      size: {
        sm: "h-10 px-5 text-small",
        lg: "h-12 px-8 text-small",
      },
    },
    defaultVariants: { size: "sm" },
  },
);

type PillLinkProps = React.ComponentProps<typeof Link> &
  VariantProps<typeof pillLinkVariants>;

export function PillLink({ className, size, ...props }: PillLinkProps) {
  return <Link className={cn(pillLinkVariants({ size }), className)} {...props} />;
}
