"use client";

import { CornerDownLeft, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Kbd, MonoLabel } from "@/components/dashboard/ui";
import { confirmLeave } from "@/components/dashboard/unsaved";
import { cn } from "@/lib/utils";

export const openSearchEvent = "dashboard:search";

export type CommandItem = { id: string; label: string; group: string; href: string; hint?: string };

/**
 * Search (⌘K or Ctrl K): jump to any page, tab or project. Arrow keys move, Enter opens, Esc closes. A native
 * <dialog>, so focus stays inside it and the page behind is inert.
 */
export function CommandMenu({ open, onOpenChange, items }: { open: boolean; onOpenChange: (open: boolean) => void; items: CommandItem[] }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(true);
      }
    };
    // The phone and tablet bar has no sidebar search box: its search button asks through this event.
    const onAsk = () => onOpenChange(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(openSearchEvent, onAsk);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(openSearchEvent, onAsk);
    };
  }, [onOpenChange]);

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (open && !node.open) {
      setQuery("");
      setIndex(0);
      node.showModal();
    } else if (!open && node.open) node.close();
  }, [open]);

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return items.filter((item) => words.every((word) => `${item.label} ${item.group} ${item.hint ?? ""}`.toLowerCase().includes(word))).slice(0, 12);
  }, [items, query]);

  const go = (item: CommandItem | undefined) => {
    if (!item) return;
    onOpenChange(false);
    if (!confirmLeave()) return;
    router.push(item.href);
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Search the dashboard"
      onClose={() => onOpenChange(false)}
      onClick={(event) => event.target === dialog.current && onOpenChange(false)}
      className="m-auto mt-[12vh] w-[min(36rem,calc(100%-2rem))] rounded-card bg-white p-0 text-brand-ink shadow-soft-lg backdrop:bg-brand-ink/25 backdrop:backdrop-blur-[2px]"
    >
      <div className="flex items-center gap-3 border-b border-dash-line px-4">
        <Search className="size-4 text-subtle-foreground" strokeWidth={1.75} />
        <input
          autoFocus
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setIndex(0);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setIndex((value) => Math.min(value + 1, results.length - 1));
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setIndex((value) => Math.max(value - 1, 0));
            } else if (event.key === "Enter") {
              event.preventDefault();
              go(results[index]);
            }
          }}
          placeholder="Search pages and projects"
          role="combobox"
          aria-expanded="true"
          aria-autocomplete="list"
          aria-controls="command-results"
          aria-activedescendant={results[index] ? `command-${results[index].id}` : undefined}
          className="h-12 flex-1 bg-transparent text-body outline-none placeholder:text-subtle-foreground"
        />
        {/* A real close button (2027-01-02): touch screens have no Esc key. */}
        <button type="button" aria-label="Close" onClick={() => onOpenChange(false)} className="grid shrink-0 place-items-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <Kbd className="max-sm:hidden">Esc</Kbd>
          <X className="size-5 text-muted-foreground sm:hidden" />
        </button>
      </div>
      <ul id="command-results" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
        {results.length === 0 ? <li className="px-3 py-6 text-center text-ui text-subtle-foreground">Nothing matches “{query}”.</li> : null}
        {results.map((item, itemIndex) => (
          <li
            key={item.id}
            id={`command-${item.id}`}
            role="option"
            aria-selected={itemIndex === index}
            onMouseEnter={() => setIndex(itemIndex)}
            onClick={() => go(item)}
            className={cn("flex cursor-pointer items-center gap-3 rounded-md px-3 py-2", itemIndex === index && "bg-dash-panel")}
          >
            <span className="min-w-0 flex-1">
              <span className="block truncate text-ui font-medium">{item.label}</span>
              {item.hint ? <span className="block truncate font-mono text-micro text-subtle-foreground">{item.hint}</span> : null}
            </span>
            <MonoLabel>{item.group}</MonoLabel>
            {itemIndex === index ? <CornerDownLeft className="size-3.5 text-subtle-foreground" /> : null}
          </li>
        ))}
      </ul>
    </dialog>
  );
}
