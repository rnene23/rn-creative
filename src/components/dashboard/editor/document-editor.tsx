"use client";

import { ArrowUpRight, CircleAlert, RotateCcw, Sparkles } from "lucide-react";
import { useCallback, useEffect, useMemo, useState, useTransition, type ReactNode } from "react";
import { FieldControl } from "@/components/dashboard/editor/fields";
import type { ImageFile } from "@/components/dashboard/editor/image-picker";
import { getAt, same, setAt, toPath, type Path } from "@/components/dashboard/editor/path";
import { Banner, Card, CardHeader, DashButton, Dot, InkKbd, MonoLabel, PageHeader, StatusPill } from "@/components/dashboard/ui";
import { saveDocument, type SaveResult } from "@/lib/dashboard/actions";
import type { DocumentKey, Field, Section } from "@/lib/dashboard/schema";
import { cn } from "@/lib/utils";

const timeFormat = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });

export type EditorContext = {
  draft: unknown;
  setDraft: (next: unknown) => void;
  /** Saves a document value now (for actions that save at once, as Delete). */
  saveNow: (value: unknown) => Promise<SaveResult>;
  dirty: boolean;
  pending: boolean;
};

type Props = {
  docKey: DocumentKey;
  initial: unknown;
  hash: string;
  sections: Section[];
  /** Where the edited part sits in the document (a project: ["items", 3]). */
  base?: Path;
  crumbs: string[];
  title: ReactNode;
  description?: ReactNode;
  initialTab?: string;
  images: ImageFile[];
  viewHref?: string;
  actions?: (context: EditorContext) => ReactNode;
  onSaved?: (value: unknown) => void;
};

/** The section's simple fields (text, numbers, choices) share the first card; each group and list gets its own. */
function cardsOf(fields: Field[]) {
  const simple = fields.filter((field) => field.kind !== "group" && field.kind !== "list");
  const cards: { title?: string; list?: boolean; fields: Field[] }[] = simple.length ? [{ fields: simple }] : [];
  for (const field of fields) if (field.kind === "group" || field.kind === "list") cards.push({ title: field.label, list: field.kind === "list", fields: [field] });
  return cards;
}

/**
 * Edits one content document, tab by tab (a tab is a section of the page). Changes stay in the browser until Save
 * (or ⌘S / Ctrl S); Revert drops them. Leaving with unsaved changes asks first. A save is checked on the server and
 * written to src/content/data, and the dev server reloads the page that uses it.
 */
const root: Path = [];

export function DocumentEditor({ docKey, initial, hash: initialHash, sections, base = root, crumbs, title, description, initialTab, images, viewHref, actions, onSaved }: Props) {
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [hash, setHash] = useState(initialHash);
  const [tab, setTab] = useState(() => sections.find((section) => section.id === initialTab)?.id ?? sections[0]?.id);
  const [result, setResult] = useState<SaveResult | null>(null);
  const [pending, startTransition] = useTransition();

  const dirty = !same(saved, draft);
  const section = sections.find((entry) => entry.id === tab) ?? sections[0];

  const dirtyTabs = useMemo(
    () => new Set(sections.filter((entry) => entry.fields.some((field) => !same(getAt(saved, [...base, ...toPath(field.key)]), getAt(draft, [...base, ...toPath(field.key)])))).map((entry) => entry.id)),
    [sections, saved, draft, base],
  );

  const run = useCallback(
    (value: unknown) =>
      new Promise<SaveResult>((resolve) => {
        startTransition(async () => {
          const outcome = await saveDocument(docKey, value, hash);
          setResult(outcome);
          if (outcome.ok) {
            setSaved(value);
            setDraft(value);
            setHash(outcome.hash);
            onSaved?.(value);
          }
          resolve(outcome);
        });
      }),
    [docKey, hash, onSaved],
  );

  const save = useCallback(() => {
    if (dirty && !pending) void run(draft);
  }, [dirty, pending, run, draft]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
        event.preventDefault();
        save();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [save]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const chooseTab = (id: string) => {
    setTab(id);
    const url = new URL(window.location.href);
    url.searchParams.set("tab", id);
    window.history.replaceState(null, "", url);
  };

  const context: EditorContext = { draft, setDraft, saveNow: run, dirty, pending };
  const changedFields = sections.reduce((count, entry) => count + entry.fields.filter((field) => !same(getAt(saved, [...base, ...toPath(field.key)]), getAt(draft, [...base, ...toPath(field.key)]))).length, 0);

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        crumbs={crumbs}
        title={title}
        meta={
          <>
            {description ? <span>{description}</span> : null}
            {description ? <span aria-hidden="true" className="max-sm:hidden">·</span> : null}
            {dirty ? (
              <StatusPill attention>
                {changedFields} unsaved {changedFields === 1 ? "change" : "changes"}
              </StatusPill>
            ) : result?.ok ? (
              <StatusPill tone="ok">Saved {timeFormat.format(new Date(result.savedAt))}</StatusPill>
            ) : (
              <StatusPill tone="ink">Up to date</StatusPill>
            )}
          </>
        }
        actions={
          <>
            {actions?.(context)}
            {viewHref ? (
              <a href={viewHref} target="_blank" rel="noreferrer" className="smooth-chip inline-flex h-9 items-center gap-2 rounded-full bg-white px-4 text-ui font-medium text-brand-ink shadow-dash-raised outline-none focus-visible:ring-2 focus-visible:ring-ring">
                View page
                <ArrowUpRight className="size-4" />
              </a>
            ) : null}
            <DashButton tone="ghost" disabled={!dirty || pending} onClick={() => setDraft(saved)}>
              <RotateCcw className="size-4" />
              Revert
            </DashButton>
            <DashButton tone="ink" disabled={!dirty || pending} onClick={save} className="pr-2 max-sm:order-first max-sm:basis-full max-sm:justify-center max-sm:pr-4">
              {pending ? "Saving…" : "Save changes"}
              <InkKbd className="max-sm:hidden">⌘S</InkKbd>
            </DashButton>
          </>
        }
      />

      {result && !result.ok ? (
        <div role="alert" className="mb-5 rounded-card bg-white p-4 shadow-dash-card">
          <p className="flex items-center gap-2 text-ui font-medium text-brand-ink">
            <CircleAlert className="size-4 text-signal-red" />
            {result.message}
            {result.reason === "conflict" ? (
              <button type="button" onClick={() => window.location.reload()} className="ml-auto h-8 rounded-full bg-brand-ink px-3 text-ui text-white">
                Reload
              </button>
            ) : null}
          </p>
          {result.problems?.length ? (
            <ul className="mt-3 flex flex-col gap-1.5 border-t border-dash-line pt-3">
              {result.problems.slice(0, 8).map((problem) => (
                <li key={`${problem.path}-${problem.message}`} className="flex items-center gap-2 text-ui text-muted-foreground">
                  <Dot tone="bad" className="size-1.5" />
                  <span className="font-mono text-micro text-brand-ink">{problem.path}</span>
                  {problem.message}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      {sections.length > 1 ? (
        <div role="tablist" aria-label="Sections" className="mb-5 flex gap-5 overflow-x-auto border-b border-border/70">
          {sections.map((entry) => (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={entry.id === section.id}
              aria-controls={`panel-${entry.id}`}
              onClick={() => chooseTab(entry.id)}
              className={cn(
                "-mb-px flex shrink-0 items-center gap-1.5 border-b-2 pt-1 pb-2.5 text-ui font-medium whitespace-nowrap outline-none focus-visible:text-brand-ink",
                entry.id === section.id ? "border-brand-ink text-brand-ink" : "border-transparent text-subtle-foreground hover:text-brand-ink",
              )}
            >
              {entry.title}
              {dirtyTabs.has(entry.id) ? <Dot tone="ink" className="size-1.5" /> : null}
            </button>
          ))}
        </div>
      ) : null}

      {section ? (
        <div id={`panel-${section.id}`} role="tabpanel" className="flex flex-col gap-4">
          {section.description ? (
            <Banner icon={<Sparkles />} tone="white">
              {section.description}
            </Banner>
          ) : null}
          <div className="grid gap-4 xl:grid-cols-2">
            {spans(cardsOf(section.fields)).map(({ card, wide }, index) => {
              return (
                <Card key={card.title ?? `details-${index}`} className={cn(wide && "xl:col-span-2")}>
                  {card.list ? null : <CardHeader title={card.title ?? section.title} />}
                  <div className="grid gap-x-4 gap-y-4 md:grid-cols-2">
                    {card.fields.map((field) => {
                      const path = [...base, ...toPath(field.key)];
                      const full = field.wide || field.kind === "group" || field.kind === "list";
                      return (
                        <div key={field.key} className={cn("min-w-0", full && "md:col-span-2")}>
                          {field.kind === "group" ? (
                            <GroupBody field={field} value={getAt(draft, path)} onChange={(next) => setDraft(setAt(draft, path, next))} images={images} />
                          ) : (
                            <FieldControl field={full ? { ...field, wide: true } : field} headline={card.list} value={getAt(draft, path)} images={images} onChange={(next) => setDraft(setAt(draft, path, next))} />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </Card>
              );
            })}
          </div>
          <MonoLabel className="pt-1 normal-case">src/content/data/{docKey}.json</MonoLabel>
        </div>
      ) : null}
    </div>
  );
}

const isWide = (card: ReturnType<typeof cardsOf>[number]) =>
  card.fields.some((field) => field.kind === "list") || card.fields.length > 4 || card.fields.some((field) => field.kind === "group" && field.fields.length > 3);

/**
 * Which cards span both columns from xl up. A half-width card with no half-width partner (before a wide card, or last)
 * spans too, so no card stands beside an empty column (2027-01-02).
 */
function spans(cards: ReturnType<typeof cardsOf>) {
  const wide = cards.map(isWide);
  const out: { card: (typeof cards)[number]; wide: boolean }[] = [];
  for (let i = 0; i < cards.length; i += 1) {
    if (wide[i]) out.push({ card: cards[i], wide: true });
    else if (i + 1 < cards.length && !wide[i + 1]) {
      out.push({ card: cards[i], wide: false }, { card: cards[i + 1], wide: false });
      i += 1;
    } else out.push({ card: cards[i], wide: true });
  }
  return out;
}

/** A top-level group fills its own card, so its fields sit straight in the card's grid. */
function GroupBody({ field, value, onChange, images }: { field: Extract<Field, { kind: "group" }>; value: unknown; onChange: (value: unknown) => void; images: ImageFile[] }) {
  if (value === null && field.nullable) {
    return <FieldControl field={{ ...field, label: field.label }} value={value} onChange={onChange} images={images} />;
  }
  const object = (value ?? {}) as Record<string, unknown>;
  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-x-4 gap-y-4 md:grid-cols-2">
        {field.fields.map((child) => (
          <FieldControl
            key={child.key}
            field={child}
            value={object[child.key]}
            images={images}
            onChange={(next) => {
              const copy = { ...object };
              if (next === undefined) delete copy[child.key];
              else copy[child.key] = next;
              onChange(copy);
            }}
          />
        ))}
      </div>
      <div className="flex items-center justify-between gap-3">
        {field.hint ? <p className="text-micro text-subtle-foreground">{field.hint}</p> : <span />}
        {field.nullable ? (
          <button type="button" onClick={() => onChange(null)} className="text-micro text-subtle-foreground underline-offset-2 hover:text-brand-ink hover:underline">
            Clear {field.label.toLowerCase()}
          </button>
        ) : null}
      </div>
    </div>
  );
}
