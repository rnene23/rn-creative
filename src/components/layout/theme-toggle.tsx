import { SunIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { ComingSoonButton } from "@/components/ui/coming-soon";

/**
 * Theme toggle from the design: a 40px grey button with 10px corners with a sun icon.
 * Placeholder only: dark mode is not built yet, so a click shows the "In build"
 * pop-up (ui/coming-soon.tsx), and its label says it is coming soon. On hover it lifts like the other
 * round buttons and the sun turns slightly.
 */
export function ThemeToggle({ className }: { className?: string }) {
  return (
    <ComingSoonButton
      message="Dark mode is coming soon."
      aria-label="Dark mode, coming soon"
      title="Dark mode, coming soon"
      className={cn(
        "group smooth-chip grid size-10 shrink-0 place-items-center rounded-md bg-muted text-foreground outline-none hover:bg-card focus-visible:ring-3 focus-visible:ring-ring",
        // On the dark band (header-bar.tsx).
        "group-data-[tone=ink]/header:bg-white/10 group-data-[tone=ink]/header:text-white group-data-[tone=ink]/header:hover:bg-white/15 group-data-[tone=ink]/header:focus-visible:ring-white",
        className,
      )}
    >
      <SunIcon className="size-4.5 transition-[rotate] duration-1200 ease-smooth group-hover:rotate-45 motion-reduce:transition-none" aria-hidden="true" />
    </ComingSoonButton>
  );
}
