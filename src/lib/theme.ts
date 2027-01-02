"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY as KEY } from "@/lib/theme-script";

/**
 * Light (Frost) or dark (Graphite) theme (2027-01-02). The choice is kept in localStorage under "theme"; with no
 * choice the page is light (the default, whatever the system setting). themeScript (lib/theme-script.ts, run by app/layout.tsx) applies it before the first paint, so
 * a reload never flashes the wrong theme. The .dark class on <html> is the only switch the CSS reads.
 */
export type Theme = "light" | "dark";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Another tab changed the theme.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    document.documentElement.classList.toggle("dark", event.newValue === "dark");
    listener();
  };
  addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    removeEventListener("storage", onStorage);
  };
}

const read = (): Theme => (document.documentElement.classList.contains("dark") ? "dark" : "light");

export function setTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  try {
    localStorage.setItem(KEY, theme);
  } catch {}
  listeners.forEach((listener) => listener());
}

/** The current theme. The server does not know it, so the first render says light and corrects itself at once. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, read, () => "light");
}
