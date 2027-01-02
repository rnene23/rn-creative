import type { LucideIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import data from "@/content/data/home.json";
import { contentIcon } from "@/content/icons";
import { getProject, projectHref, projects, showWorkDetails } from "@/content/projects";
import type { ProjectCardItem } from "@/components/sections/project-card";

/*
 * Home page copy. The text lives in content/data/home.json, edited from the dashboard (/dashboard, dev only); this
 * module adds what JSON cannot hold (icons, links worked out from other settings) and keeps the exports the pages use.
 */

export type IconItem = { title: string; body: string; icon: LucideIcon };

/** Stored cards name their icon ("Palette"); the pages get the icon itself. */
const withIcons = (items: { title: string; body: string; icon: string }[]): IconItem[] =>
  items.map((item) => ({ ...item, icon: contentIcon(item.icon) }));

export const hero = {
  ...data.hero,
  primaryCta: siteConfig.cta,
  // Redesign (2026-12-27 23:36): the white hero button asks for the resume. TODO: the resume PDF or mailto, as for contactCta.resume.
  // compare: both images are 2880x1674 with the same layout, so the divider lines up; the wireframe SVG is drawn over
  // the light screen's layout. The notes name each part of the wireframe as the divider passes it; x and y are the
  // note's top-left corner, in % of the screen.
};

/** A home works cover, with the page it opens (2026-12-28: the cards are links). */
export type HomeCover = ProjectCardItem & { href: string };

/** A project's place on the Work page, for sorting the home covers; a cover with no project sorts last. */
const workOrder = (slug: string | null) => {
  const index = slug ? projects.findIndex((project) => project.slug === slug) : -1;
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
};

/** The slug of a cover, from its file name ("Web-based Systems.jpg" is web-based-systems). */
const coverSlug = (src: string) =>
  (src.split("/").pop() ?? src)
    .replace(/\.[a-z]+$/i, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");

export const works = {
  // Copy guide (2026-12-28): "Selected work", with a link to the Work page.
  title: data.works.title,
  intro: data.works.intro,
  cta: data.works.cta,
  // Six covers, for the 3 x 2 grid (Selected work.png, 2026-12-29). category: the project's service. project: the case
  // study it opens (content/projects.ts); a cover with none opens the Work page. The picture is the project's Work
  // card image (2027-01-02), so the two pages always match; the cover's own image is used only when the project has
  // none or the cover names no project. The covers follow the Work page's order (2027-01-02); one with no project
  // goes last.
  covers: [...data.works.covers].sort((a, b) => workOrder(a.project) - workOrder(b.project)).map(
    (cover): HomeCover => ({
      slug: coverSlug(cover.image.src),
      title: cover.title,
      category: cover.category,
      image: (cover.project ? getProject(cover.project)?.image : null) ?? cover.image,
      href: cover.project ? projectHref(cover.project) : "/work",
    }),
  ),
};

export const services = {
  ...data.services,
  // The four services, shared with the About page's What I do.
  items: withIcons(data.services.items),
};

export const process = {
  ...data.process,
  // Home redesign (2026-12-28 03:14): titleParts puts the first words in outline, the rest italic on a lime block.
  items: withIcons(data.process.items),
};

const { project: caseStudyProject, ...caseStudyCopy } = data.caseStudy;

export const caseStudy = {
  ...caseStudyCopy,
  // TODO (copy guide): confirm this is the SQR project and use its actual imagery.
  // While the detail pages are hidden (content/projects.ts), the button opens the Work page.
  cta: showWorkDetails
    ? { label: "Read case study", href: projectHref(caseStudyProject) }
    : { label: "View all projects", href: "/work" },
  // The project's home cover until the phone mockup is supplied (TODO: 544 x 429 in Home.jpg, 2026-12-28 03:14).
  image: data.caseStudy.image as { src: string; alt: string } | null,
};

/**
 * "Have a project in mind?" (Home.jpg and the form reference, 2026-12-28 16:09): the title, copy and buttons on a
 * white card, beside a four-step brief on ink. The step hints are placeholder text in the design, so they are written
 * here. TODO: confirm them. The brief saves to Supabase (contact_messages, approved 2027-01-02), with the email app as the fallback.
 */
export const contactCta = {
  ...data.contactCta,
  // TODO: point resume to the resume PDF (e.g. /resume.pdf) or an email link.
  primary: { label: siteConfig.cta.label, href: siteConfig.cta.href },
  // Cut-out portrait (transparent PNG), used by the About hero. Decorative.
  portrait: data.contactCta.portrait as { src: string; width: number; height: number } | null,
  brief: {
    ...data.contactCta.brief,
    services: { ...data.contactCta.brief.services, options: services.items.map((item) => item.title) },
  },
};

