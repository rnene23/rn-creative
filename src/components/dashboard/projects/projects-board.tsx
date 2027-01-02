"use client";

import { ArrowRight, ArrowUpRight, ChevronDown, ChevronUp, Eye, EyeOff, FileText, Layers, Plus, RotateCcw, Shapes } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { move, same } from "@/components/dashboard/editor/path";
import { Banner, Card, DashButton, MarkStrip, MonoLabel, PageHeader, StatusPill } from "@/components/dashboard/ui";
import { projectServices, type ProjectKind } from "@/content/options";
import { useUnsavedGuard } from "@/components/dashboard/unsaved";
import { saveDocument, type SaveResult } from "@/lib/dashboard/actions";
import { blankProject } from "@/lib/dashboard/schema";
import type { ProjectRow } from "@/lib/dashboard/stats";
import { cn } from "@/lib/utils";

type StoredProjects = { showWorkDetails: boolean; items: ({ slug: string; title: string; kind: ProjectKind; category: string; services: string[] } & Record<string, unknown>)[] };

const kindIcon = { "case-study": FileText, collection: Layers, work: Shapes } as const;
const kindTabs = [
  { id: "all", label: "All" },
  { id: "case-study", label: "Case studies" },
  { id: "collection", label: "Collections" },
  { id: "work", label: "Single work" },
] as const;

/**
 * The Work page's entries as a table (the reference's workflow list): kind tabs, a service filter, a strip of marks
 * per entry (one per field: ink filled, faint empty, red a missing cover) and a status. Rows move up and down to set
 * the page order (Save order). New project adds an entry and opens it; the detail pages switch is saved at once.
 */
export function ProjectsBoard({ initial, hash: initialHash, rows, service }: { initial: StoredProjects; hash: string; rows: ProjectRow[]; service: string | null }) {
  const router = useRouter();
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [hash, setHash] = useState(initialHash);
  const [kind, setKind] = useState<(typeof kindTabs)[number]["id"]>("all");
  const [result, setResult] = useState<SaveResult | null>(null);
  const [pending, startTransition] = useTransition();
  const dirty = !same(saved, draft);
  useUnsavedGuard("projects-order", dirty);

  const save = (value: StoredProjects, then?: () => void) =>
    startTransition(async () => {
      const outcome = await saveDocument("projects", value, hash);
      setResult(outcome);
      if (outcome.ok) {
        setSaved(value);
        setDraft(value);
        setHash(outcome.hash);
        then?.();
      }
    });

  const rowOf = (slug: string) => rows.find((row) => row.slug === slug);
  const shown = draft.items
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => (kind === "all" || item.kind === kind) && (!service || item.services.includes(service)));
  const canReorder = kind === "all" && !service;
  const ready = rows.filter((row) => row.status === "ready").length;
  const needCover = rows.filter((row) => row.status === "needs-cover").length;

  const addProject = () => {
    const slugs = new Set(draft.items.map((item) => item.slug));
    let slug = "new-project";
    for (let n = 2; slugs.has(slug); n += 1) slug = `new-project-${n}`;
    const next = { ...saved, items: [...saved.items, blankProject(slug) as StoredProjects["items"][number]] };
    save(next, () => router.push(`/dashboard/projects/${slug}`));
  };

  const togglePublished = () => {
    const publish = !saved.showWorkDetails;
    const message = publish
      ? "Publish the project detail pages? Each card will open its own page at /work/<slug>."
      : "Hide the project detail pages? They will return 404 and the cards will open the Work page.";
    if (window.confirm(message)) save({ ...saved, showWorkDetails: publish });
  };

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        crumbs={["Projects"]}
        title="Projects"
        meta={
          <>
            <span>{draft.items.length} entries</span>
            <span aria-hidden="true">·</span>
            <span>{ready} ready</span>
            <span aria-hidden="true">·</span>
            <span>{needCover} need a cover</span>
            {dirty ? <StatusPill attention>Order changed</StatusPill> : null}
          </>
        }
        actions={
          <>
            <a href="/work" target="_blank" rel="noreferrer" className="smooth-chip inline-flex h-9 items-center gap-2 rounded-full bg-white px-4 text-ui font-medium text-brand-ink shadow-dash-raised outline-none focus-visible:ring-2 focus-visible:ring-ring">
              View Work page
              <ArrowUpRight className="size-4" />
            </a>
            {dirty ? (
              <>
                <DashButton tone="ghost" onClick={() => setDraft(saved)} disabled={pending}>
                  <RotateCcw className="size-4" />
                  Revert
                </DashButton>
                <DashButton tone="ink" onClick={() => save(draft)} disabled={pending}>
                  {pending ? "Saving…" : "Save order"}
                </DashButton>
              </>
            ) : (
              <DashButton tone="ink" onClick={addProject} disabled={pending}>
                <Plus className="size-4" />
                New project
              </DashButton>
            )}
          </>
        }
      />

      {result && !result.ok ? (
        <p role="alert" className="mb-4 rounded-xl bg-white px-4 py-3 text-ui text-brand-ink shadow-dash-card">
          {result.message}
        </p>
      ) : null}

      <Banner
        icon={saved.showWorkDetails ? <Eye /> : <EyeOff />}
        tone="white"
        className="mb-4"
        actions={
          <DashButton tone={saved.showWorkDetails ? "white" : "ink"} onClick={togglePublished} disabled={pending || dirty}>
            {saved.showWorkDetails ? "Hide detail pages" : "Publish detail pages"}
          </DashButton>
        }
      >
        {saved.showWorkDetails
          ? "Detail pages are live. Each card opens its own page at /work/<slug>."
          : "Detail pages are hidden. The cards open the Work page, and /work/<slug> returns 404."}
      </Banner>

      <Card>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-dash-line">
          <div role="tablist" aria-label="Kind" className="scroll-fade-x flex max-w-full gap-5 overflow-x-auto">
            {kindTabs.map((tab) => {
              const count = tab.id === "all" ? draft.items.length : draft.items.filter((item) => item.kind === tab.id).length;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={kind === tab.id}
                  onClick={() => setKind(tab.id)}
                  className={cn("-mb-px flex shrink-0 items-center gap-1 border-b-2 pb-2.5 text-ui font-medium outline-none focus-visible:text-brand-ink", kind === tab.id ? "border-brand-ink text-brand-ink" : "border-transparent text-subtle-foreground hover:text-brand-ink")}
                >
                  {tab.label}
                  <sup className="font-mono text-micro text-subtle-foreground">{count}</sup>
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-3 pb-2">
            <label className="relative">
              <span className="sr-only">Service</span>
              <select
                value={service ?? ""}
                onChange={(event) => router.replace(event.target.value ? `/dashboard/projects?service=${encodeURIComponent(event.target.value)}` : "/dashboard/projects", { scroll: false })}
                className="h-8 appearance-none rounded-md bg-dash-inset pr-8 pl-3 text-ui text-brand-ink outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">Any service</option>
                {projectServices.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-subtle-foreground" />
            </label>
            <span className="hidden text-micro text-subtle-foreground sm:inline">Sorted by page order</span>
          </div>
        </div>

        {/* relative: an absolute (sr-only) child escapes an unpositioned scroller and widened the page (2027-01-02). */}
        <div className="scroll-fade-x relative overflow-x-auto">
          <table className="w-full border-collapse text-left sm:min-w-[44rem]">
            <thead>
              <tr>
                <th scope="col" className="pb-2 font-normal"><MonoLabel>Project</MonoLabel></th>
                <th scope="col" className="pb-2 font-normal max-sm:hidden"><MonoLabel>Fields</MonoLabel></th>
                <th scope="col" className="pb-2 font-normal max-md:hidden"><MonoLabel>Gallery</MonoLabel></th>
                <th scope="col" className="pb-2 font-normal max-sm:hidden"><MonoLabel>Status</MonoLabel></th>
                <th scope="col" className="pb-2 font-normal"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {shown.map(({ item, index }) => {
                const row = rowOf(item.slug);
                const Icon = kindIcon[item.kind] ?? Shapes;
                return (
                  <tr key={item.slug} className="group border-t border-dash-line">
                    <td className="py-3 pr-4 max-sm:w-full max-sm:max-w-0">
                      <Link href={`/dashboard/projects/${item.slug}`} className="flex items-center gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        <Icon className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
                        <span className="min-w-0">
                          <span className="block truncate text-ui font-medium text-brand-ink group-hover:underline group-hover:underline-offset-2">{item.title}</span>
                          <span className="block truncate font-mono text-micro text-subtle-foreground">
                            {item.slug} → {item.services.join(", ").toLowerCase() || "no service"}
                          </span>
                        </span>
                      </Link>
                    </td>
                    <td className="py-3 pr-4 max-sm:hidden">{row ? <MarkStrip marks={row.marks} /> : <MonoLabel>unsaved</MonoLabel>}</td>
                    <td className="py-3 pr-4 font-mono text-micro text-muted-foreground max-md:hidden">
                      {row ? (row.gallery ? `${row.gallery - row.closeUps} own · ${row.closeUps} close-up` : "none") : "—"}
                    </td>
                    <td className="py-3 pr-4 max-sm:hidden">
                      {row?.status === "needs-cover" ? (
                        <StatusPill tone="bad">Needs cover</StatusPill>
                      ) : row?.status === "close-ups" ? (
                        <StatusPill tone="idle">Close-ups</StatusPill>
                      ) : row ? (
                        <StatusPill tone="ok">Ready</StatusPill>
                      ) : null}
                    </td>
                    <td className="py-3">
                      <span className="flex items-center justify-end gap-0.5">
                        {canReorder ? (
                          <>
                            <button type="button" aria-label={`Move ${item.title} up`} disabled={index === 0} onClick={() => setDraft({ ...draft, items: move(draft.items, index, index - 1) })} className="grid size-8 place-items-center rounded-md text-subtle-foreground outline-none hover:bg-dash-panel hover:text-brand-ink focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30">
                              <ChevronUp className="size-4" />
                            </button>
                            <button type="button" aria-label={`Move ${item.title} down`} disabled={index === draft.items.length - 1} onClick={() => setDraft({ ...draft, items: move(draft.items, index, index + 1) })} className="grid size-8 place-items-center rounded-md text-subtle-foreground outline-none hover:bg-dash-panel hover:text-brand-ink focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30">
                              <ChevronDown className="size-4" />
                            </button>
                          </>
                        ) : null}
                        <Link href={`/dashboard/projects/${item.slug}`} aria-label={`Edit ${item.title}`} className="grid size-8 place-items-center rounded-md text-subtle-foreground outline-none hover:bg-dash-panel hover:text-brand-ink focus-visible:ring-2 focus-visible:ring-ring">
                          <ArrowRight className="size-4" />
                        </Link>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-dash-line pt-3">
          <span className="text-micro text-subtle-foreground">
            Showing {shown.length} of {draft.items.length}
            {service ? ` · ${service}` : ""}
          </span>
          {!canReorder ? <span className="text-micro text-subtle-foreground">Choose All and Any service to reorder</span> : null}
        </div>
      </Card>
    </div>
  );
}
