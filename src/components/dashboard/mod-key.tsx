"use client";

import { useSyncExternalStore } from "react";

const noSubscribe = () => () => {};

/**
 * The shortcut modifier for this computer (2027-01-02): ⌘ on a Mac, "Ctrl " elsewhere, where the hints read ⌘K and ⌘S
 * on Windows before. The server and the first render say ⌘, so the HTML matches; the browser then corrects it.
 */
export function ModKey() {
  const mac = useSyncExternalStore(noSubscribe, () => /Mac|iPhone|iPad/.test(navigator.platform), () => true);
  return mac ? "⌘" : "Ctrl ";
}
