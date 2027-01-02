"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ImageIcon } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { projectHref, showWorkDetails, type Project, type ProjectService } from "@/content/projects";
import { cn } from "@/lib/utils";
import { motionTokens, smooth } from "@/components/motion/tokens";
import { FadeImage } from "@/components/ui/fade-image";
import { RollLabel } from "@/components/ui/roll-label";
import { ComingSoonButton } from "@/components/ui/coming-soon";

const { duration, stagger } = motionTokens;
const ALL = "All work";

/** The card's text: tags, title and description (the type line under the title was removed, 2026-12-29). */
function CardText({ project }: { project: Project }) {
  return (
    <>
      <p className="mt-5 px-3 font-mono text-micro tracking-[0.08em] text-subtle-foreground uppercase">{project.services.join(" · ")}</p>
      <h2 className="mt-2 px-3 text-title text-brand-ink">{project.title}</h2>
      <p className="mt-2.5 px-3 text-small leading-5 text-muted-foreground">{project.summary}</p>
    </>
  );
}

/** The card's cover picture (318 x 251 in the design), or an "Image needed" stand-in until one is supplied. */
function CardImage({ project, zoom }: { project: Project; zoom: boolean }) {
  if (!project.image) {
    return (
      <div className="relative aspect-[318/251] overflow-hidden rounded-[0.875rem] bg-dash-panel">
        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-card px-2.5 py-1 text-caption text-subtle-foreground">
          <ImageIcon className="size-3.5" aria-hidden="true" />
          Image needed
        </span>
      </div>
    );
  }
  return (
    <div className="relative aspect-[318/251] overflow-hidden rounded-[0.875rem] bg-dash-panel">
      <motion.div className="absolute inset-0" variants={zoom ? { hover: { scale: 1.05 } } : undefined} transition={smooth(duration.reveal)}>
        <FadeImage
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes="(min-width: 1152px) 318px, (min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover"
        />
      </motion.div>
    </div>
  );
}

/** The button's face: label, lime arrow circle. */
function ButtonFace({ project }: { project: Project }) {
  return (
    <>
      <RollLabel>{project.cta}</RollLabel>
      <span
        aria-hidden="true"
        className="grid size-7 place-items-center rounded-full bg-brand-lime text-brand-ink transition-colors duration-600 ease-smooth group-hover:bg-white group-focus-visible:bg-white"
      >
        <ArrowRight className="size-4 transition-transform duration-600 ease-smooth group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5 motion-reduce:transition-none" />
      </span>
    </>
  );
}

const buttonStyles = "smooth-btn inline-flex h-10 items-center gap-2.5 rounded-full bg-brand-ink pr-1.5 pl-4.5 text-small font-medium text-white shadow-dash-ink";

/**
 * The ink "View projects" button with a lime arrow circle (Work.jpg, 2026-12-28 18:05). On card hover the circle
 * turns white and the arrow nudges; on the button the label rolls and the button lifts. live: a span, since the whole
 * card is the link. Not live (detail pages hidden): a real button that shows the "In build" pop-up.
 */
function CardButton({ project, live }: { project: Project; live: boolean }) {
  return (
    <span className="mt-auto px-3 pt-5">
      {live ? (
        <span className={buttonStyles}>
          <ButtonFace project={project} />
        </span>
      ) : (
        <ComingSoonButton
          message={`The ${project.title} page is coming soon.`}
          aria-label={`${project.cta}: ${project.title}, coming soon`}
          className={`${buttonStyles} outline-none focus-visible:ring-3 focus-visible:ring-ring`}
        >
          <ButtonFace project={project} />
        </ComingSoonButton>
      )}
    </span>
  );
}

/**
 * Project card for the work index (Work.jpg): picture, discipline tags, title, type, one-line description and a
 * button labelled for what it opens (View project, Explore collection, View work; copy guide v2.0) (copy guide, 2026-12-28; ink button with a lime circle, Work.jpg 18:05), 20px padding. On hover the card lifts as a soft shadow blooms and the picture
 * zooms; it presses in on tap.
 */
function WorkCard({ project }: { project: Project }) {
  // While the detail pages are hidden (content/projects.ts), the card is not a link: the button shows the "In build" pop-up; the card has no lift or zoom.
  if (!showWorkDetails) {
    return (
      <div className="group flex h-full flex-col rounded-card bg-white p-2 pb-5 shadow-dash-card">
        <CardImage project={project} zoom={false} />
        <CardText project={project} />
        <CardButton project={project} live={false} />
      </div>
    );
  }
  return (
    <motion.div whileHover="hover" className="h-full">
      <Link
        href={projectHref(project.slug)}
        className="smooth-card smooth-press group flex h-full flex-col rounded-card bg-white p-2 pb-5 shadow-dash-card outline-none focus-visible:ring-3 focus-visible:ring-ring"
      >
        <CardImage project={project} zoom />
        <CardText project={project} />
        <CardButton project={project} live />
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
  // Every service is a filter, even one with no work yet (2026-12-29); counts come from the entries themselves.
  const filters = [ALL, ...services];

  return (
    <div className="mx-auto w-[calc(100%-2rem)] max-w-content">
      <LayoutGroup>
        {/* Scrolls sideways on narrow screens rather than wrapping out of the pill. */}
        <div className="flex justify-center">
          <div role="group" aria-label="Filter projects" className="flex max-w-full overflow-x-auto rounded-full bg-dash-inset/85 p-1 shadow-[inset_0_1px_2px_rgb(21_21_21/0.06)] backdrop-blur-md">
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
                    "relative h-9 shrink-0 rounded-full px-4.5 text-ui font-medium whitespace-nowrap outline-none transition-colors duration-600 ease-smooth focus-visible:ring-3 focus-visible:ring-ring",
                    active ? "text-brand-ink" : "text-subtle-foreground hover:text-brand-ink",
                  )}
                >
                  {active ? (
                    <motion.span layoutId="work-filter" transition={smooth(duration.settle)} className="absolute inset-0 rounded-full bg-white shadow-dash-raised" />
                  ) : null}
                  <span className="relative flex items-center gap-1">
                    {name}
                    <sup className="font-mono text-micro text-subtle-foreground">{count}</sup>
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
              className="smooth-btn mt-6 inline-flex h-10 items-center rounded-full bg-brand-ink px-5 text-small font-medium text-white shadow-dash-ink outline-none focus-visible:ring-3 focus-visible:ring-ring"
            >
              <RollLabel>View all work</RollLabel>
            </button>
          </div>
        )}
      </LayoutGroup>
    </div>
  );
}
