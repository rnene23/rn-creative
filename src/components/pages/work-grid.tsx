"use client";

import Link from "next/link";
import { ArrowRight, ImageIcon } from "lucide-react";
import { motion } from "motion/react";
import { projectHref, showWorkDetails, type Project } from "@/content/projects";
import { motionTokens, smooth } from "@/components/motion/tokens";
import { FadeImage } from "@/components/ui/fade-image";
import { RollLabel } from "@/components/ui/roll-label";
import { ComingSoonButton } from "@/components/ui/coming-soon";

const { duration, stagger } = motionTokens;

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
      <div className="relative aspect-[318/251] overflow-hidden rounded-lg bg-dash-panel">
        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-card px-2.5 py-1 text-caption text-subtle-foreground">
          <ImageIcon className="size-3.5" aria-hidden="true" />
          Image needed
        </span>
      </div>
    );
  }
  return (
    <div className="relative aspect-[318/251] overflow-hidden rounded-lg bg-dash-panel">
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
 * The project grid: every project at once (the filter bar was removed, 2027-01-02). Cards rise in one by one on page
 * load.
 */
export function WorkGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="mx-auto w-[calc(100%-2rem)] max-w-content">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.li
            key={project.slug}
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: smooth(duration.reveal, 0.3 + index * stagger * 0.75) }}
          >
            <WorkCard project={project} />
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
