"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ImageIcon } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";
import { motionTokens, smooth } from "@/components/motion/tokens";
import { FadeImage } from "@/components/ui/fade-image";
import { Missing } from "@/components/ui/missing";

const { duration, stagger } = motionTokens;
const ALL = "All";

/**
 * Large project card for the work index. On hover the whole card lifts as a
 * soft shadow blooms, then the picture zooms and the arrow turns; it presses
 * in on tap.
 */
function WorkCard({ project }: { project: Project }) {
  return (
    <motion.div whileHover="hover" className="h-full">
      <Link
        href={`/work/${project.slug}`}
        className="smooth-card smooth-press group block h-full rounded-lg bg-card p-3 outline-none focus-visible:ring-3 focus-visible:ring-ring"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-muted">
          <motion.div className="absolute inset-0" variants={{ hover: { scale: 1.05 } }} transition={smooth(duration.reveal)}>
            {project.image ? (
              <FadeImage src={project.image.src} alt={project.image.alt} fill sizes="(min-width: 1152px) 544px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
            ) : null}
          </motion.div>
          {project.image ? null : (
            <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-card px-2.5 py-1 text-caption text-subtle-foreground">
              <ImageIcon className="size-3.5" aria-hidden="true" />
              Image needed
            </span>
          )}
        </div>
        <div className="flex items-start justify-between gap-6 px-3 pt-5 pb-3">
          <div>
            <p className="text-eyebrow text-subtle-foreground uppercase">{project.category}</p>
            <h2 className="mt-2 text-title">{project.title}</h2>
            <p className="mt-2 max-w-[28rem] text-small text-muted-foreground">
              {project.summary ?? <Missing>a one-line summary</Missing>}
            </p>
          </div>
          <motion.span
            aria-hidden="true"
            variants={{ hover: { rotate: 45 } }}
            transition={smooth(duration.reveal * 0.56)}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-ink text-brand-lime"
          >
            <ArrowUpRight className="size-5" />
          </motion.span>
        </div>
      </Link>
    </motion.div>
  );
}

/**
 * Filterable project grid. The active filter is an ink pill that slides
 * between chips; cards rearrange with layout animation as the filter changes.
 */
export function WorkGrid({ projects, categories }: { projects: Project[]; categories: string[] }) {
  const [filter, setFilter] = useState(ALL);
  // Cards enter one by one on page load; after that, filter changes are immediate.
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setEntered(true), 2600);
    return () => clearTimeout(timer);
  }, []);
  const shown = filter === ALL ? projects : projects.filter((project) => project.category === filter);
  const filters = [ALL, ...categories];

  return (
    <div className="mx-auto w-[calc(100%-2rem)] max-w-content">
      <LayoutGroup>
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {filters.map((name) => {
            const active = name === filter;
            const count = name === ALL ? projects.length : projects.filter((p) => p.category === name).length;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(name)}
                className={cn(
                  "relative h-10 rounded-full px-5 text-small font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring",
                  active ? "text-white" : "smooth-chip bg-card text-foreground",
                )}
              >
                {active ? (
                  <motion.span layoutId="work-filter" transition={smooth(duration.settle)} className="absolute inset-0 rounded-full bg-brand-ink" />
                ) : null}
                <span className="relative">
                  {name} <span className={active ? "text-white/70" : "text-subtle-foreground"}>{count}</span>
                </span>
              </button>
            );
          })}
        </div>

        <motion.ul layout className="mt-10 grid gap-6 md:grid-cols-2" aria-live="polite">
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
