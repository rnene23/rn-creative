import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Lime pill link with an ink arrow circle, as used for "Start a project".
 * Sizes from the design: sm 40px (header), md 44px (CTA panel), lg 48px (hero).
 */
const arrowLinkVariants = cva(
  "group/arrow inline-flex shrink-0 items-center rounded-full bg-primary font-semibold whitespace-nowrap text-primary-foreground transition-colors outline-none hover:bg-primary/85 focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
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

type ArrowLinkProps = React.ComponentProps<typeof Link> &
  VariantProps<typeof arrowLinkVariants> & {
    /** circle: arrow in an ink circle (header, hero). inline: plain arrow (CTA panel). */
    arrow?: "circle" | "inline";
  };

export function ArrowLink({ className, size, arrow = "circle", children, ...props }: ArrowLinkProps) {
  if (arrow === "inline") {
    return (
      <Link className={cn(arrowLinkVariants({ size }), "pr-5", className)} {...props}>
        {children}
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform group-hover/arrow:translate-x-0.5 motion-reduce:transition-none"
        />
      </Link>
    );
  }
  return (
    <Link className={cn(arrowLinkVariants({ size }), className)} {...props}>
      {children}
      <span
        aria-hidden="true"
        className={cn(
          "grid place-items-center rounded-full bg-brand-ink text-brand-lime",
          circleSize[size ?? "sm"],
        )}
      >
        <ArrowRight className="size-4 transition-transform group-hover/arrow:translate-x-0.5 motion-reduce:transition-none" />
      </span>
    </Link>
  );
}
