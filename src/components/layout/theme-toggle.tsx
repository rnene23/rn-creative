import { SunIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { ComingSoonButton } from "@/components/ui/coming-soon";

/**
 * Theme toggle from the design: a 40px round white button with the raised shadow (Frost site, 2027-01-02) and a sun icon.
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
        "group smooth-chip grid size-10 shrink-0 place-items-center rounded-full bg-white text-foreground shadow-dash-raised outline-none focus-visible:ring-3 focus-visible:ring-ring",
        className,
      )}
    >
      <SunIcon className="size-4.5 transition-[rotate] duration-1200 ease-smooth group-hover:rotate-45 motion-reduce:transition-none" aria-hidden="true" />
    </ComingSoonButton>
  );
}
