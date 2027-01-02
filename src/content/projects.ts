import data from "@/content/data/projects.json";

import { type ProjectKind, type ProjectService } from "@/content/options";

export { projectKinds, projectServices, type ProjectKind, type ProjectService } from "@/content/options";

export type Project = {
  slug: string;
  kind: ProjectKind;
  title: string;
  /** Eyebrow on the detail page, e.g. "Portfolio collection · Mobile app design". */
  eyebrow: string;
  /** The type shown on the work card and the next link: Handheld app, Collection… */
  category: string;
  /** What was done on it, for the work page filter. Only work actually performed. */
  services: ProjectService[];
  /** Cover picture (1074 x 801), cropped to each card. null: not supplied yet, shown as "Image needed". */
  image: { src: string; alt: string } | null;
  /** One line, on the work card and as the detail page intro. */
  summary: string;
  /** Label on the work card's button: "View projects" on every card (2026-12-29). */
  cta: string;
  /** Search and sharing copy (copy guide v2.0, section 8). The title gets " · RN Creative" from the layout. */
  meta: { title: string; description: string };
  /** Confirmed facts only. A missing one is not shown. */
  facts: { label: string; value: string }[];
  /** Detail page sections, in order. Each is shown only when it has copy. */
  glance?: { label: string; value: string }[];
  sections: { title: string; body: string }[];
  /**
   * The items listed on the detail page (grid or list view), after the full cover, titled with the copy guide's
   * gallery captions. An item is either its own picture (image) or, until separate screens are supplied, a
   * close-up of the approved cover: crop is [x, y, width] in cover pixels (1074 x 801), and the tile is 4:3.
   * An item with href links to its own page (a related case study) instead of opening in the viewer.
   */
  gallery?: GallerySlide[];
};

type GalleryLink = { href?: string; tag?: string };
export type GallerySlide =
  | ({ caption: string; crop: [number, number, number] } & GalleryLink)
  | ({ caption: string; image: { src: string; alt: string; width: number; height: number }; fit?: "cover" | "contain" } & GalleryLink);

/**
 * Whether the project detail pages (/work/<slug>) are published. Off for now (2026-12-29): the pages return 404,
 * the work cards are not links and the home page links open the Work page. Turn on to bring them all back.
 * Stored in content/data/projects.json, so the dashboard (/dashboard, dev only) can switch it.
 */
export const showWorkDetails: boolean = data.showWorkDetails;

/** The page a project opens: its detail page, or the Work page while details are hidden. */
export function projectHref(slug: string) {
  return showWorkDetails ? `/work/${slug}` : "/work";
}

/** The cover's size in pixels, for the gallery close-ups. */
export const coverSize = { width: 1074, height: 801 } as const;

/*
 * Private to-do (copy guide v2.0): nothing below is published until Randy confirms it.
 * - Identity verification: project name (SQR?), role, year, tools, permitted assets, real process,
 *   feedback or results; full-resolution key screens.
 * - Every gallery: full-resolution screens to replace the cover close-ups, named products and verified contribution.
 * - Design systems: one named system, several, or a concept?
 * - Information architecture: the project, purpose and scope.
 * - A verified front-end example (RN Creative?) and graphic design / brand identity collections.
 */
// The entries live in content/data/projects.json (edited from the dashboard). The JSON's strings are wider than the
// unions above, so the list is typed here; the dashboard checks each entry's shape before it saves.
export const projects = data.items as Project[];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** The entry after this one, wrapping round, for the next link. */
export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}

/** "Next collection" before a collection, "Next project" before anything else (copy guide v2.0). */
export function nextLabel(project: Project) {
  return project.kind === "collection" ? "Next collection" : "Next project";
}
