"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, LayoutGrid, List, Maximize2, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { motionTokens, smooth } from "@/components/motion/tokens";

const { duration, stagger } = motionTokens;

export type GalleryItem = {
  title: string;
  alt: string;
  src: string;
  width: number;
  height: number;
  /** A close-up: [x, y, width] in the picture's pixels; the tile shows that 4:3 window. */
  crop?: [number, number, number];
  /** Covers fill their tile; any other picture sits whole on a soft panel. */
  fit: "cover" | "contain";
  /** A related page (a case study): the item links there instead of opening in the viewer. */
  href?: string;
  /** A short label, such as "Case study". */
  tag?: string;
};

/** The sizes hint of the full cover, so every close-up reuses the copy of the cover the browser already has. */
const SIZES = "(min-width: 1152px) 1120px, 100vw";

const number = (index: number) => String(index + 1).padStart(2, "0");

function ItemPicture({ item, padded = true, priority = false }: { item: GalleryItem; padded?: boolean; priority?: boolean }) {
  if (item.crop) {
    const [x, y, width] = item.crop;
    return (
      <Image
        src={item.src}
        alt={item.alt}
        width={item.width}
        height={item.height}
        sizes={SIZES}
        draggable={false}
        className="absolute h-auto max-w-none select-none"
        style={{ width: `${(item.width / width) * 100}%`, left: `${(-x / width) * 100}%`, top: `${(-y / (width * 0.75)) * 100}%` }}
      />
    );
  }
  return (
    <Image
      src={item.src}
      alt={item.alt}
      fill
      sizes={SIZES}
      priority={priority}
      draggable={false}
      className={cn("select-none", item.fit === "cover" ? "object-cover" : cn("object-contain", padded && "p-4 md:p-6"))}
    />
  );
}

/** Grid or list item: a link for a related page, otherwise a button that opens the viewer. */
function ItemAction({
  item,
  onOpen,
  className,
  children,
}: {
  item: GalleryItem;
  onOpen: () => void;
  className: string;
  children: React.ReactNode;
}) {
  if (item.href) {
    return (
      <Link href={item.href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onOpen} aria-haspopup="dialog" className={cn("text-left", className)}>
      {children}
    </button>
  );
}

/** The round icon at the end of an item: an arrow for a link, an expand icon for the viewer. */
function ItemIcon({ item }: { item: GalleryItem }) {
  const Icon = item.href ? ArrowUpRight : Maximize2;
  return (
    <span
      aria-hidden="true"
      className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-ink text-brand-lime transition-[rotate,background-color,color] duration-900 ease-smooth group-hover:bg-brand-lime group-hover:text-brand-ink group-focus-visible:bg-brand-lime group-focus-visible:text-brand-ink motion-reduce:transition-none"
    >
      <Icon className={cn("size-4.5", item.href && "transition-transform duration-900 ease-smooth group-hover:rotate-45")} />
    </span>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full bg-brand-ink px-2.5 py-0.5 text-caption font-medium text-white">{children}</span>;
}

function GridView({ items, onOpen }: { items: GalleryItem[]; onOpen: (index: number) => void }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <motion.li
          key={item.title}
          initial={{ opacity: 0, y: motionTokens.rise }}
          animate={{ opacity: 1, y: 0 }}
          transition={smooth(duration.reveal, index * stagger * 0.6)}
        >
          <ItemAction
            item={item}
            onOpen={() => onOpen(index)}
            className="smooth-card smooth-press group flex h-full w-full flex-col rounded-card bg-white p-2 pb-4 shadow-dash-card outline-none focus-visible:ring-3 focus-visible:ring-ring"
          >
            <span className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-dash-panel">
              <span className="absolute inset-0 block transition-transform duration-1600 ease-smooth group-hover:scale-105 motion-reduce:transition-none">
                <ItemPicture item={item} />
              </span>
            </span>
            <span className="mt-4 flex items-center justify-between gap-4 px-1">
              <span className="min-w-0">
                <span className="flex items-center gap-2 font-mono text-micro text-subtle-foreground tabular-nums">
                  {number(index)}
                  {item.tag ? <Tag>{item.tag}</Tag> : null}
                </span>
                <span className="mt-1 block text-small font-medium">{item.title}</span>
              </span>
              <ItemIcon item={item} />
            </span>
          </ItemAction>
        </motion.li>
      ))}
    </ul>
  );
}

function ListView({ items, onOpen }: { items: GalleryItem[]; onOpen: (index: number) => void }) {
  return (
    <ul className="overflow-hidden rounded-card bg-white shadow-dash-card">
      {items.map((item, index) => (
        <motion.li
          key={item.title}
          initial={{ opacity: 0, y: motionTokens.rise / 2 }}
          animate={{ opacity: 1, y: 0 }}
          transition={smooth(duration.reveal, index * stagger * 0.5)}
          className="border-b border-dash-line last:border-b-0"
        >
          <ItemAction
            item={item}
            onOpen={() => onOpen(index)}
            className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 p-4 outline-none transition-colors duration-600 ease-smooth hover:bg-dash-panel/60 focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset md:grid-cols-[3rem_1fr_auto_auto] md:gap-6 md:px-6"
          >
            <span className="hidden font-mono text-micro text-subtle-foreground tabular-nums md:block">{number(index)}</span>
            {/* The thumbnail leads on small screens and trails on wide ones. */}
            <span className="relative block aspect-[4/3] w-20 overflow-hidden rounded-sm bg-muted md:order-last md:hidden">
              <ItemPicture item={item} padded={false} />
            </span>
            <span className="min-w-0">
              <span className="block text-small font-medium md:text-body">{item.title}</span>
              {item.tag ? (
                <span className="mt-1.5 block">
                  <Tag>{item.tag}</Tag>
                </span>
              ) : null}
            </span>
            <span className="relative hidden aspect-[4/3] w-32 overflow-hidden rounded-sm bg-muted md:block">
              <span className="absolute inset-0 block transition-transform duration-1600 ease-smooth group-hover:scale-110 motion-reduce:transition-none">
                <ItemPicture item={item} padded={false} />
              </span>
            </span>
            <ItemIcon item={item} />
          </ItemAction>
        </motion.li>
      ))}
    </ul>
  );
}

/**
 * Full-size viewer, a native modal <dialog>: it keeps focus inside, closes on Escape, a click on the backdrop or the
 * close button, and steps through the items that open here (not the links) by its buttons or the arrow keys.
 */
function Viewer({ items, index, onIndex, onClose }: { items: GalleryItem[]; index: number | null; onIndex: (index: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    }
    if (!open && dialog.open) dialog.close();
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const viewable = items.map((item, i) => ({ item, i })).filter(({ item }) => !item.href);
  const position = viewable.findIndex(({ i }) => i === index);
  const step = (by: number) => {
    const next = viewable[position + by];
    if (next) onIndex(next.i);
  };
  const item = index === null ? null : items[index];

  return (
    <dialog
      ref={ref}
      aria-label={item ? item.title : "Viewer"}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}
      className="keep-light m-auto max-h-none w-[calc(100%-2rem)] max-w-[72rem] overflow-visible bg-transparent p-0 backdrop:bg-scrim/85 backdrop:backdrop-blur-sm"
    >
      {item ? (
        <div>
          <div className="mb-4 flex items-center justify-between gap-4 text-white">
            <p aria-live="polite" className="min-w-0 truncate text-small font-medium">
              <span className="text-white/60 tabular-nums">
                {number(position)} / {number(viewable.length - 1)}
              </span>
              <span className="mx-2 text-white/60" aria-hidden="true">
                ·
              </span>
              {item.title}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close viewer"
              className="smooth-chip grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-white outline-none hover:bg-white/20 focus-visible:ring-3 focus-visible:ring-ring"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={smooth(duration.button)}
              className="relative mx-auto aspect-[4/3] w-[min(100%,calc((100dvh-10rem)*4/3))] overflow-hidden rounded-card bg-muted"
            >
              <ItemPicture item={item} priority />
            </motion.div>
          </AnimatePresence>
          <div className="mt-4 flex justify-center gap-3">
            {[
              { by: -1, label: "Previous", Icon: ChevronLeft },
              { by: 1, label: "Next", Icon: ChevronRight },
            ].map(({ by, label, Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => step(by)}
                disabled={!viewable[position + by]}
                aria-label={label}
                className="smooth-chip grid size-11 place-items-center rounded-full bg-white/10 text-white outline-none hover:bg-white/20 focus-visible:ring-3 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-30"
              >
                <Icon className="size-5" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

const views = [
  { id: "grid", label: "Grid", Icon: LayoutGrid },
  { id: "list", label: "List", Icon: List },
] as const;

/**
 * The projects in a category (2026-12-28): every item of the collection as a grid of cards or a list of rows, by
 * the Grid / List switch (the active one is an ink box that slides between them, as on the Work filters). An item
 * opens full size in the viewer; a related case study links to its own page.
 */
export function ProjectGallery({ items, heading, headingId }: { items: GalleryItem[]; heading: React.ReactNode; headingId: string }) {
  const [view, setView] = useState<(typeof views)[number]["id"]>("grid");
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section aria-labelledby={headingId} className="mx-auto w-[calc(100%-2rem)] max-w-content">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 id={headingId} className="text-subheading">
            {heading}
          </h2>
          <p className="mt-2 text-small text-subtle-foreground">
            {items.length} {items.length === 1 ? "item" : "items"}
          </p>
        </div>
        <LayoutGroup id="gallery-view">
          <div role="group" aria-label="Show as" className="flex rounded-full bg-dash-inset/85 p-1 shadow-dash-track">
            {views.map(({ id, label, Icon }) => {
              const active = id === view;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setView(id)}
                  className={cn(
                    "relative flex h-8 items-center gap-2 rounded-full px-4 text-ui font-medium outline-none transition-colors duration-600 ease-smooth focus-visible:ring-3 focus-visible:ring-ring",
                    active ? "text-brand-ink" : "text-subtle-foreground hover:text-brand-ink",
                  )}
                >
                  {active ? <motion.span layoutId="gallery-view" transition={smooth(duration.settle)} className="absolute inset-0 rounded-full bg-white shadow-dash-raised" /> : null}
                  <Icon className="relative size-4" aria-hidden="true" />
                  <span className="relative">{label}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>

      <div className="mt-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={view} exit={{ opacity: 0, transition: smooth(duration.press * 2) }}>
            {view === "grid" ? <GridView items={items} onOpen={setOpen} /> : <ListView items={items} onOpen={setOpen} />}
          </motion.div>
        </AnimatePresence>
      </div>

      <Viewer items={items} index={open} onIndex={setOpen} onClose={close} />
    </section>
  );
}
