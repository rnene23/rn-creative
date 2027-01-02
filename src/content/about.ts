import type { LucideIcon } from "lucide-react";
import data from "@/content/data/about.json";
import { process, services } from "@/content/home";
import { contentIcon } from "@/content/icons";

/**
 * About page copy, laid out from the wireframe public/images/About.jpg (updated 2026-12-27, 18:32): a hero split
 * white and ink, What I do, How I work as a grid of six cards, an Experience timeline and the tools in three stacked
 * layers. The text lives in content/data/about.json, edited from the dashboard (/dashboard, dev only).
 */

/** Home's cards with About's own text (copy guide, 2026-12-28), matched by position. */
const withBodies = <T extends { body: string }>(items: T[], bodies: string[]) =>
  items.map((item, index) => ({ ...item, body: bodies[index] ?? item.body }));

/** A tool, shown by name on a pill (the redesign drops the logos). */
export type Tool = { name: string };

export type Job = {
  company: string;
  /** null until the user supplies it. */
  role: string | null;
  start: number;
  /** null means the job is current ("now"). */
  end: number | null;
  /** As the wireframe shows it (lime bar full-time, outlined bar contract). TODO: confirm. */
  kind: "contract" | "full-time";
};

export const about = {
  // The h1 reads "Designer first, building what I design."
  title: data.title,
  bio: data.bio,
  services: {
    title: data.services.title,
    intro: data.services.intro,
    // The home page's four cards, with About's own text (copy guide, 2026-12-28).
    items: withBodies(services.items, data.services.bodies),
  },
  process: {
    title: data.process.title,
    intro: data.process.intro,
    items: withBodies(process.items, data.process.bodies),
  },
  experience: {
    ...data.experience,
    // TODO (copy guide): confirm every company, role, employment type and dates, including the ongoing
    // Financial Training Australia and Cloud Employee entries. The timeline runs from the first year to this one
    // (from, to). Update it each year.
    jobs: data.experience.jobs as Job[],
  },
  tools: {
    // Copy guide (2026-12-28): "Tools &" solid, then "technologies" in italic outline, as the 16:09 redesign styled it.
    title: data.tools.title,
    intro: data.tools.intro,
    // Four groups from the copy guide (2026-12-28). TODO (copy guide): confirm which tools are listed publicly.
    groups: data.tools.groups.map(
      (group): { title: string; icon: LucideIcon; body: string; items: Tool[] } => ({
        title: group.title,
        icon: contentIcon(group.icon),
        body: group.body,
        items: group.items.map((name) => ({ name })),
      }),
    ),
  },
};
