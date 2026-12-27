"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ImageIcon } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import type { Project, ProjectService } from "@/content/projects";
import { cn } from "@/lib/utils";
import { motionTokens, smooth } from "@/components/motion/tokens";
import { FadeImage } from "@/components/ui/fade-image";
import { Missing } from "@/components/ui/missing";

const { duration, stagger } = motionTokens;
const ALL = "All";

/**
 * Project card for the work index (Work.jpg): picture, title and summary, 20px
 * padding. On hover the card lifts as a soft shadow blooms and the picture
 * zooms; it presses in on tap.
 */
function WorkCard({ project }: { project: Project }) {
  return (
    <motion.div whileHover="hover" className="h-full">
      <Link
        href={`/work/${project.slug}`}
        className="smooth-card smooth-press group block h-full rounded-lg bg-card p-5 outline-none focus-visible:ring-3 focus-visible:ring-ring"
      >
        {/* 318 x 251 in the design. */}
        <div className="relative aspect-[318/251] overflow-hidden rounded-md bg-muted">
          <motion.div className="absolute inset-0" variants={{ hover: { scale: 1.05 } }} transition={smooth(duration.reveal)}>
            {project.image ? (
              <FadeImage
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes="(min-width: 1152px) 318px, (min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
                className="object-cover"
              />
            ) : null}
          </motion.div>
          {project.image ? null : (
            <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-card px-2.5 py-1 text-caption text-subtle-foreground">
              <ImageIcon className="size-3.5" aria-hidden="true" />
              Image needed
            </span>
          )}
        </div>
        <h2 className="mt-5 text-title">{project.title}</h2>
        <p className="mt-3.5 text-small text-muted-foreground">{project.summary ?? <Missing>a one-line summary</Missing>}</p>
      </Link>
    </motion.div>
  );
}

/**
 * Filterable project grid. The filters sit in one white pill; the active one
 * is an ink pill that slides between them. Cards rearrange with layout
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
  const filters = [ALL, ...services];

  return (
    <div className="mx-auto w-[calc(100%-2rem)] max-w-content">
      <LayoutGroup>
        {/* Scrolls sideways on narrow screens rather than wrapping out of the pill. */}
        <div className="flex justify-center">
          <div role="group" aria-label="Filter projects" className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-card px-4 py-2">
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
                    "relative h-8 shrink-0 rounded-full px-3 text-small font-medium whitespace-nowrap outline-none transition-colors duration-600 ease-smooth focus-visible:ring-3 focus-visible:ring-ring",
                    active ? "text-white" : "text-foreground hover:bg-muted",
                  )}
                >
                  {active ? (
                    // The ink pill reaches 8px past its chip, so it has the design's 20px padding while the other chips stay tight.
                    <motion.span layoutId="work-filter" transition={smooth(duration.settle)} className="absolute inset-y-0 -inset-x-2 rounded-full bg-brand-ink" />
                  ) : null}
                  <span className="relative">
                    {name} ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.ul layout className="mt-12 grid gap-6 sm:grid-cols-2 md:mt-11.5 lg:grid-cols-3" aria-live="polite">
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
      </LayoutGroup>
    </div>
  );
}
