"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { setTheme, useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

/**
 * Theme toggle from the design: a 40px round white button with the raised shadow (Frost site, 2027-01-02). It switches
 * between the light theme (Frost) and the dark one (Graphite, 2027-01-02). It shows the theme a click gives: a moon
 * in light, a sun in dark. It is a switch for screen readers, on when dark. On hover it lifts and the icon turns.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const dark = useTheme() === "dark";
  const Icon = dark ? SunIcon : MoonIcon;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(dark ? "light" : "dark")}
      className={cn(
        "group smooth-chip grid size-10 shrink-0 place-items-center rounded-full bg-white text-foreground shadow-dash-raised outline-none focus-visible:ring-3 focus-visible:ring-ring",
        className,
      )}
    >
      <Icon className="size-4.5 transition-[rotate] duration-1200 ease-smooth group-hover:rotate-45 motion-reduce:transition-none" aria-hidden="true" />
    </button>
  );
}
