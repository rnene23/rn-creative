import { cn } from "@/lib/utils";

/**
 * Visible placeholder for a fact not supplied yet, such as "[Add year]".
 * It keeps pages honest: nothing is invented to fill a gap.
 */
export function Missing({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-dashed border-subtle-foreground/50 px-2 py-0.5 text-caption text-subtle-foreground",
        className,
      )}
    >
      [Add {children}]
    </span>
  );
}
