"use client";

import { Check, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Kbd, MonoLabel } from "@/components/dashboard/ui";
import { cn } from "@/lib/utils";

export type ImageFile = { src: string; folder: string; name: string };

/**
 * Picks a picture from public/images (listed by the server, lib/dashboard/store.ts). To add a new one, put the file
 * in public/images and reload. Folders filter the grid; search matches the file name.
 */
export function ImagePicker({ open, onOpenChange, images, value, onPick }: { open: boolean; onOpenChange: (open: boolean) => void; images: ImageFile[]; value: string; onPick: (src: string) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [folder, setFolder] = useState<string | null>(null);

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (open && !node.open) node.showModal();
    else if (!open && node.open) node.close();
  }, [open]);

  const folders = useMemo(() => [...new Set(images.map((image) => image.folder))], [images]);
  const shown = images.filter((image) => (!folder || image.folder === folder) && image.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <dialog
      ref={dialog}
      aria-label="Choose an image"
      onClose={() => onOpenChange(false)}
      onClick={(event) => event.target === dialog.current && onOpenChange(false)}
      className="m-auto w-[min(56rem,calc(100%-2rem))] rounded-card bg-white p-0 text-brand-ink shadow-soft-lg backdrop:bg-brand-ink/25 backdrop:backdrop-blur-[2px]"
    >
      <div className="flex items-center gap-x-3 border-b border-dash-line px-5 py-3">
        <h2 className="font-heading text-body font-semibold whitespace-nowrap">Choose an image</h2>
        <MonoLabel className="truncate max-sm:hidden">{images.length} in public/images</MonoLabel>
        {/* A real close button (2027-01-02): touch screens have no Esc key. */}
        <button type="button" aria-label="Close" onClick={() => onOpenChange(false)} className="ml-auto grid shrink-0 place-items-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <Kbd className="max-sm:hidden">Esc</Kbd>
          <X className="size-5 text-muted-foreground sm:hidden" />
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-2 px-5 pt-4">
        <label className="flex h-9 min-w-48 flex-1 items-center gap-2 rounded-md bg-dash-inset px-3 focus-within:ring-2 focus-within:ring-ring">
          <Search className="size-4 text-subtle-foreground" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by file name" className="h-full flex-1 bg-transparent text-ui outline-none placeholder:text-subtle-foreground" />
        </label>
        {[null, ...folders].map((name) => (
          <button
            key={name ?? "all"}
            type="button"
            aria-pressed={folder === name}
            onClick={() => setFolder(name)}
            className={cn("h-8 rounded-full px-3 text-ui font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring", folder === name ? "bg-brand-ink text-white" : "bg-dash-inset text-muted-foreground hover:text-brand-ink")}
          >
            {name ?? "All"}
          </button>
        ))}
      </div>
      <ul className="grid max-h-[60vh] grid-cols-2 gap-3 overflow-y-auto p-5 sm:grid-cols-3 md:grid-cols-4">
        {shown.map((image) => {
          const chosen = image.src === value;
          return (
            <li key={image.src}>
              <button
                type="button"
                onClick={() => {
                  onPick(image.src);
                  onOpenChange(false);
                }}
                className={cn("group block w-full rounded-xl p-1.5 text-left outline-none hover:bg-dash-panel focus-visible:ring-2 focus-visible:ring-ring", chosen && "bg-dash-panel ring-2 ring-brand-ink")}
              >
                <span className="relative block aspect-[4/3] overflow-hidden rounded-md bg-dash-inset">
                  {/* eslint-disable-next-line @next/next/no-img-element -- previews of any file under public */}
                  <img src={image.src} alt="" loading="lazy" className="size-full object-cover" />
                  {chosen ? (
                    <span className="absolute top-1.5 right-1.5 grid size-6 place-items-center rounded-full bg-brand-ink text-brand-lime">
                      <Check className="size-3.5" />
                    </span>
                  ) : null}
                </span>
                <span className="mt-1.5 block truncate text-micro font-medium">{image.name}</span>
                <span className="block truncate font-mono text-micro text-subtle-foreground">{image.folder}</span>
              </button>
            </li>
          );
        })}
        {shown.length === 0 ? <li className="col-span-full py-10 text-center text-ui text-subtle-foreground">No images match.</li> : null}
      </ul>
    </dialog>
  );
}
