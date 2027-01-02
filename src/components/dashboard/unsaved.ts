"use client";

import { useEffect } from "react";

/*
 * Unsaved changes, across the dashboard (2027-01-02). An editor with changes registers here. Leaving the page then
 * asks first: a link click inside the app, a search jump, or closing and reloading the tab. Before this, only closing
 * the tab asked, and a sidebar click dropped the changes without a word.
 */
const sources = new Set<string>();
const question = "You have unsaved changes. Leave this page and lose them?";

/** True when nothing is unsaved, or the person agrees to drop it. */
export function confirmLeave() {
  return sources.size === 0 || window.confirm(question);
}

export function useUnsavedGuard(id: string, dirty: boolean) {
  useEffect(() => {
    if (!dirty) return;
    sources.add(id);
    const onBeforeUnload = (event: BeforeUnloadEvent) => event.preventDefault();
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank" || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      // Another page of this app: a tab link (same page, new ?tab=) keeps the editor and its changes.
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      if (!window.confirm(question)) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    document.addEventListener("click", onClick, true);
    return () => {
      sources.delete(id);
      window.removeEventListener("beforeunload", onBeforeUnload);
      document.removeEventListener("click", onClick, true);
    };
  }, [id, dirty]);
}
