import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import { documents, type DocumentKey } from "@/lib/dashboard/schema";
import { modifiedAt, publicFileExists, readAllDocuments } from "@/lib/dashboard/store";
import type { ProjectKind, ProjectService } from "@/content/options";

/*
 * Numbers for the overview and the sidebar, all read from the content files: nothing here is sample data.
 */

type Json = unknown;
const isObject = (value: Json): value is Record<string, Json> => typeof value === "object" && value !== null && !Array.isArray(value);

/** Counts the text, number and on/off values under a value: filled ones, and empty or unset ones. */
function countFields(value: Json): { filled: number; empty: number } {
  if (value === null || value === "") return { filled: 0, empty: 1 };
  if (Array.isArray(value)) {
    if (value.length > 0 && value.every((item) => typeof item === "number")) return { filled: 1, empty: 0 };
    return value.reduce((sum: { filled: number; empty: number }, item) => add(sum, countFields(item)), { filled: 0, empty: 0 });
  }
  if (isObject(value)) return Object.values(value).reduce((sum: { filled: number; empty: number }, item) => add(sum, countFields(item)), { filled: 0, empty: 0 });
  return { filled: 1, empty: 0 };
}
const add = (a: { filled: number; empty: number }, b: { filled: number; empty: number }) => ({ filled: a.filled + b.filled, empty: a.empty + b.empty });

const valueAt = (doc: Json, dotted: string) => dotted.split(".").reduce<Json>((node, key) => (isObject(node) ? node[key] : undefined), doc);

export type SectionFill = { doc: DocumentKey; section: string; title: string; filled: number; empty: number; href: string };

export type TodoItem = {
  id: string;
  /** Short code, as the reference's ticket IDs: the page and a number. */
  code: string;
  title: string;
  detail: string;
  href: string;
  /** How urgent: a missing file or cover first. */
  weight: number;
};

export type ProjectRow = {
  slug: string;
  title: string;
  kind: ProjectKind;
  services: ProjectService[];
  category: string;
  hasCover: boolean;
  coverMissingFile: boolean;
  closeUps: number;
  gallery: number;
  /** One mark per field of the entry: filled, empty, or a missing picture. */
  marks: ("filled" | "empty" | "missing")[];
  status: "ready" | "needs-cover" | "close-ups";
};

type StoredProject = {
  slug: string;
  kind: ProjectKind;
  title: string;
  category: string;
  services: ProjectService[];
  image: { src: string; alt: string } | null;
  gallery?: ({ caption: string; crop?: number[] } & Record<string, Json>)[];
} & Record<string, Json>;

export type DashboardStats = Awaited<ReturnType<typeof getDashboardStats>>;

/** Lines marked TODO in the content modules: notes written while building, each still waiting on an answer. */
async function codeNotes() {
  const files = ["src/content/home.ts", "src/content/about.ts", "src/content/contact.ts", "src/content/projects.ts", "src/config/site.ts"];
  const notes: { file: string; line: number; text: string; context: string }[] = [];
  const bare = (line: string) => line.replace(/^\s*(\/\/+|\/\*+|\*+)\s?/, "").replace(/\*\/\s*$/, "").trim();
  for (const file of files) {
    // Dev only (the dashboard), so the build need not trace these files.
    const raw = await readFile(path.join(/*turbopackIgnore: true*/ process.cwd(), file), "utf8");
    const lines = raw.split(/\r?\n/);
    lines.forEach((line, index) => {
      const match = line.match(/TODO[^:]*:\s*(.+)$/);
      if (!match) return;
      // The ask runs on while the comment does (2027-01-02): a note cut at the line end read as half a sentence.
      let text = match[1].replace(/\*\/\s*$/, "").trim();
      const style = line.trimStart().startsWith("//") ? "//" : line.includes("*/") ? null : "*";
      const sentenceEnd = /[.!?](?=\s+[A-Z(]|\s*$)/;
      for (let next = index + 1; style && !sentenceEnd.test(text) && next < lines.length; next += 1) {
        const trimmed = lines[next].trimStart();
        if (!trimmed.startsWith(style) || trimmed.startsWith("*/") || /TODO/.test(trimmed) || !bare(trimmed)) break;
        text += " " + bare(trimmed);
        if (trimmed.includes("*/")) break;
      }
      const end = text.search(sentenceEnd);
      if (end >= 0) text = text.slice(0, end + 1);
      if (!text.includes("(")) text = text.replace(/\)(\.?)$/, "$1"); // a bracket opened before "TODO"
      // What the note is about: the sentence before "TODO" (from earlier comment lines if need be), so a bare
      // "confirm." still says what to confirm.
      let before = bare(line.slice(0, line.indexOf("TODO")));
      for (let prev = index - 1; style && prev >= Math.max(0, index - 3) && !/^[A-Z]/.test(before); prev -= 1) {
        const trimmed = lines[prev].trimStart();
        if (!trimmed.startsWith(style) || !bare(trimmed)) break;
        before = `${bare(trimmed)} ${before}`.trim();
      }
      const context = (before.split(/(?<=[.!?])\s+/).filter(Boolean).at(-1) ?? "").replace(/\s*\($/, "");
      notes.push({ file, line: index + 1, text: text.charAt(0).toUpperCase() + text.slice(1), context });
    });
  }
  return notes;
}

/** Once per request, however many parts of the page ask. */
export const getDashboardStats = cache(async () => {
  const docs = await readAllDocuments();
  const projectsDoc = docs.projects.value as { showWorkDetails: boolean; items: StoredProject[] };
  const site = docs.site.value as { social: { label: string; href: string | null }[]; email: string };
  const about = docs.about.value as { experience: { jobs: { company: string; role: string | null }[] } };

  // Fill by section, for the overview chart.
  const sections: SectionFill[] = [];
  for (const key of ["home", "about", "contact", "site"] as const) {
    for (const section of documents[key].sections) {
      const count = section.fields.reduce((sum, field) => add(sum, countFields(valueAt(docs[key].value, field.key))), { filled: 0, empty: 0 });
      sections.push({ doc: key, section: section.id, title: section.title, ...count, href: `/dashboard/${key === "site" ? "settings" : key}?tab=${section.id}` });
    }
  }

  const todos: TodoItem[] = [];
  const projects: ProjectRow[] = [];
  let images = 0;

  for (const [index, project] of projectsDoc.items.entries()) {
    const href = `/dashboard/projects/${project.slug}`;
    const coverMissingFile = project.image ? !(await publicFileExists(project.image.src)) : false;
    if (project.image) images += 1;
    const gallery = project.gallery ?? [];
    const closeUps = gallery.filter((slide) => "crop" in slide).length;
    images += gallery.length - closeUps;
    const { image, ...rest } = project;
    const marks: ProjectRow["marks"] = [];
    const walk = (value: Json) => {
      const count = countFields(value);
      for (let i = 0; i < count.filled; i += 1) marks.push("filled");
      for (let i = 0; i < count.empty; i += 1) marks.push("empty");
    };
    Object.entries(rest).forEach(([key, value]) => key !== "gallery" && walk(value));
    if (!image || coverMissingFile) marks.push("missing");
    else marks.push("filled");
    gallery.forEach((slide) => marks.push("crop" in slide ? "empty" : "filled"));

    if (!image) todos.push({ id: `cover-${project.slug}`, code: `WK-${String(index + 1).padStart(2, "0")}`, title: `Add a cover for ${project.title}`, detail: "Shown as Image needed on the Work page", href: `${href}?tab=card`, weight: 3 });
    if (coverMissingFile) todos.push({ id: `file-${project.slug}`, code: `WK-${String(index + 1).padStart(2, "0")}`, title: `Cover file not found for ${project.title}`, detail: project.image?.src ?? "", href: `${href}?tab=card`, weight: 4 });
    if (closeUps > 0) {
      todos.push({
        id: `closeups-${project.slug}`,
        code: `WK-${String(index + 1).padStart(2, "0")}`,
        title: `Replace ${closeUps} cover close-up${closeUps === 1 ? "" : "s"} in ${project.title}`,
        detail: "Full-resolution screens, when you have them",
        href: `${href}?tab=gallery`,
        weight: 1,
      });
    }
    projects.push({
      slug: project.slug,
      title: project.title,
      kind: project.kind,
      services: project.services,
      category: project.category,
      hasCover: Boolean(image),
      coverMissingFile,
      closeUps,
      gallery: gallery.length,
      marks,
      status: !image || coverMissingFile ? "needs-cover" : closeUps > 0 ? "close-ups" : "ready",
    });
  }

  site.social.forEach((profile, index) => {
    if (!profile.href) todos.push({ id: `social-${index}`, code: `ST-${String(index + 1).padStart(2, "0")}`, title: `Add your ${profile.label} URL`, detail: "The footer shows it as coming soon", href: "/dashboard/settings?tab=social", weight: 2 });
  });
  about.experience.jobs.forEach((job, index) => {
    if (!job.role) todos.push({ id: `role-${index}`, code: `AB-${String(index + 1).padStart(2, "0")}`, title: `Add your role at ${job.company}`, detail: "Experience timeline", href: "/dashboard/about?tab=experience", weight: 2 });
  });

  todos.sort((a, b) => b.weight - a.weight);

  const notes = await codeNotes();
  const totals = sections.reduce((sum, section) => add(sum, section), { filled: 0, empty: 0 });
  const projectTotals = projects.reduce((sum, row) => ({ filled: sum.filled + row.marks.filter((mark) => mark === "filled").length, empty: sum.empty + row.marks.filter((mark) => mark !== "filled").length }), { filled: 0, empty: 0 });
  const lastSaved = (await Promise.all((Object.keys(docs) as DocumentKey[]).map((key) => modifiedAt(key)))).reduce((a, b) => (a > b ? a : b));

  const byService = new Map<string, number>();
  for (const row of projects) for (const service of row.services) byService.set(service, (byService.get(service) ?? 0) + 1);

  return {
    showWorkDetails: projectsDoc.showWorkDetails,
    sections,
    projects,
    todos,
    notes,
    images,
    fields: { filled: totals.filled + projectTotals.filled, empty: totals.empty + projectTotals.empty },
    lastSaved: lastSaved.toISOString(),
    byService: [...byService.entries()].map(([service, count]) => ({ service, count })),
    email: site.email,
  };
});
