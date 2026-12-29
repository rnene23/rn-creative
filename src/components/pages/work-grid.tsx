"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import type { Project, ProjectService } from "@/content/projects";
import { cn } from "@/lib/utils";
import { motionTokens, smooth } from "@/components/motion/tokens";
import { FadeImage } from "@/components/ui/fade-image";
import { RollLabel } from "@/components/ui/roll-label";

const { duration, stagger } = motionTokens;
const ALL = "All work";

/**
 * Project card for the work index (Work.jpg): picture, discipline tags, title, type, one-line description and a
 * button labelled for what it opens (View project, Explore collection, View work; copy guide v2.0) (copy guide, 2026-12-28; ink button with a lime circle, Work.jpg 18:05), 20px padding. On hover the card lifts as a soft shadow blooms and the picture
 * zooms; it presses in on tap.
 */
function WorkCard({ project }: { project: Project }) {
  return (
    <motion.div whileHover="hover" className="h-full">
      <Link
        href={`/work/${project.slug}`}
        className="smooth-card smooth-press group flex h-full flex-col rounded-lg bg-card p-5 outline-none focus-visible:ring-3 focus-visible:ring-ring"
      >
        {/* 318 x 251 in the design. */}
        <div className="relative aspect-[318/251] overflow-hidden rounded-md bg-muted">
          <motion.div className="absolute inset-0" variants={{ hover: { scale: 1.05 } }} transition={smooth(duration.reveal)}>
            <FadeImage
              src={project.image.src}
              alt={project.image.alt}
              fill
              sizes="(min-width: 1152px) 318px, (min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
              className="object-cover"
            />
          </motion.div>
        </div>
        <p className="mt-6 text-caption tracking-wide text-subtle-foreground uppercase">{project.services.join(" · ")}</p>
        <h2 className="mt-2 text-title">{project.title}</h2>
        <p className="mt-1 text-small text-subtle-foreground">{project.category}</p>
        <p className="mt-3 text-small text-muted-foreground">{project.summary}</p>
        {/* The ink "View project" button with a lime arrow circle (Work.jpg, 2026-12-28 18:05), drawn as a span to match
            ArrowLink's ink tone, since the whole card is already the link. The circle turns white and the arrow nudges on card hover. */}
        <span className="mt-auto pt-5">
          <span className="smooth-btn inline-flex h-12 items-center gap-2.5 rounded-md bg-brand-ink pr-3 pl-5 text-small font-semibold text-white">
            <RollLabel>{project.cta}</RollLabel>
            <span
              aria-hidden="true"
              className="grid size-6.5 place-items-center rounded-full bg-brand-lime text-brand-ink transition-colors duration-600 ease-smooth group-hover:bg-white group-focus-visible:bg-white"
            >
              <ArrowRight className="size-4 transition-transform duration-600 ease-smooth group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5 motion-reduce:transition-none" />
            </span>
          </span>
        </span>
      </Link>
    </motion.div>
  );
}

/**
 * Filterable project grid. The filters sit in one white box (14px corners);
 * the active one is an ink box that slides between them. Cards rearrange with layout
 * animation as the filter changes. A project can match several services.
 */
export function WorkGrid({ projects, services }: { projects: Project[]; services: readonly ProjectService[] }) {
  const [filter, setFilter] = useState<string>(ALL);
  // Cards enter one by one on page load; after that, filter changes are immediate.
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setEntered(true), 2600);
    return () => clearTimeout(timer);
  }, []);
  const matches = (project: Project, name: string) => name === ALL || project.services.includes(name as ProjectService);
  const shown = projects.filter((project) => matches(project, filter));
  // A filter with no work is hidden; counts come from the entries themselves (copy guide v2.0).
  const filters = [ALL, ...services.filter((name) => projects.some((project) => matches(project, name)))];

  return (
    <div className="mx-auto w-[calc(100%-2rem)] max-w-content">
      <LayoutGroup>
        {/* Scrolls sideways on narrow screens rather than wrapping out of the pill. */}
        <div className="flex justify-center">
          <div role="group" aria-label="Filter projects" className="flex max-w-full overflow-x-auto rounded-lg bg-card p-2">
            {filters.map((name) => {
              const active = name === filter;
              const count = projects.filter((project) => matches(project, name)).length;
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(name)}
                  className={cn(
                    "relative h-8 shrink-0 rounded-sm px-5 text-small whitespace-nowrap outline-none transition-colors duration-600 ease-smooth focus-visible:ring-3 focus-visible:ring-ring",
                    active ? "text-white" : "text-foreground hover:bg-muted",
                  )}
                >
                  {active ? (
                    <motion.span layoutId="work-filter" transition={smooth(duration.settle)} className="absolute inset-0 rounded-sm bg-brand-ink" />
                  ) : null}
                  <span className="relative">
                    {name} ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.ul layout className="mt-12 grid md:mt-32.5 gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          <AnimatePresence mode="popLayout" initial={true}>
            {shown.map((project, index) => (
              <motion.li
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 32, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1, transition: smooth(duration.reveal, entered ? 0 : 0.3 + index * stagger * 0.75) }}
                exit={{ opacity: 0, scale: 0.95, transition: smooth(duration.button * 0.67) }}
                transition={smooth(duration.reveal * 0.75)}
              >
                <WorkCard project={project} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        {shown.length ? null : (
          <div className="mt-12 text-center md:mt-32.5">
            <p className="text-body text-muted-foreground">No work in this category yet.</p>
            <button
              type="button"
              onClick={() => setFilter(ALL)}
              className="smooth-btn mt-6 inline-flex h-12 items-center rounded-md bg-brand-ink px-5 text-small font-semibold text-white outline-none focus-visible:ring-3 focus-visible:ring-ring"
            >
              <RollLabel>View all work</RollLabel>
            </button>
          </div>
        )}
      </LayoutGroup>
    </div>
  );
}
