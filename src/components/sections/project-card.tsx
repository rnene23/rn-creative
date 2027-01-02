"use client";

import { FadeImage } from "@/components/ui/fade-image";
import { ArrowRight, ImageIcon } from "lucide-react";
import { motion } from "motion/react";
import type { Project } from "@/content/projects";
import { motionTokens, smooth } from "@/components/motion/tokens";
import { cn } from "@/lib/utils";

/**
 * Project thumbnail card, 552 x 437 at 1920px wide (Home.jpg, 2026-12-28 03:14; 349 x 276 before). On hover the picture
 * zooms in slightly inside the card and a soft shadow blooms; the card itself
 * stays put.
 * With caption, an ink wash fades over the picture and a white label with the title, category and an arrow rises on
 * hover or when the link around the card (group/link) has keyboard focus; on
 * touch screens, which cannot hover, it always shows.
 */
/** What a card needs: the home works mosaic has its own covers (content/home.ts), so this is narrower than Project. */
export type ProjectCardItem = Pick<Project, "slug" | "title" | "category" | "image">;

type ProjectCardProps = {
  project: ProjectCardItem;
  className?: string;
  /** The image sizes hint, to match a width set with className (the home works mosaic). */
  sizes?: string;
  /** Show the hover label (title, category, arrow): for cards that are links. */
  caption?: boolean;
};

export function ProjectCard({ project, className, sizes = "(min-width: 690px) 552px, 80vw", caption = false }: ProjectCardProps) {
  return (
    <motion.article
      whileHover="hover"
      className={cn("group/card relative aspect-[349/276] w-[min(552px,80vw)] overflow-hidden rounded-card bg-dash-panel transition-shadow duration-800 ease-smooth hover:shadow-soft-lg", className)}
    >
      <motion.div
        className="absolute inset-0"
        variants={{ hover: { scale: 1.05 } }}
        transition={smooth(motionTokens.duration.reveal)}
      >
        {project.image ? (
          <FadeImage
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes={sizes}
            draggable={false}
            className="object-cover"
          />
        ) : null}
      </motion.div>
      {caption && project.image ? (
        // An ink wash that fades in with the label, darkest at the bottom, so the white label stands out on any cover.
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-brand-ink/70 via-brand-ink/30 to-brand-ink/10 opacity-0 transition-opacity duration-600 ease-smooth group-hover/card:opacity-100 group-focus-visible/link:opacity-100 motion-reduce:transition-none"
        />
      ) : null}
      {caption && project.image ? (
        <div className="absolute inset-x-2 bottom-2 flex translate-y-3 items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 shadow-dash-raised text-brand-ink opacity-0 transition-[opacity,translate] duration-600 ease-smooth group-hover/card:translate-y-0 group-hover/card:opacity-100 group-focus-visible/link:translate-y-0 group-focus-visible/link:opacity-100 pointer-coarse:translate-y-0 pointer-coarse:opacity-100 motion-reduce:transition-none">
          <div className="min-w-0">
            <h3 className="truncate text-small font-medium">{project.title}</h3>
            <p className="mt-0.5 truncate font-mono text-micro tracking-[0.06em] text-subtle-foreground uppercase">{project.category}</p>
          </div>
          {/* Lime as a colour on ink. */}
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-ink text-brand-lime">
            <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      ) : null}
      {project.image ? null : (
        <div className="relative flex h-full flex-col justify-between p-5 text-left">
          <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-card px-2.5 py-1 text-caption text-subtle-foreground">
            <ImageIcon className="size-3.5" aria-hidden="true" />
            Image needed
          </span>
          <motion.div variants={{ hover: { y: -motionTokens.lift } }} transition={smooth(motionTokens.duration.card)}>
            <p className="font-mono text-micro tracking-[0.08em] text-subtle-foreground uppercase">{project.category}</p>
            <h3 className="mt-2 text-title">{project.title}</h3>
          </motion.div>
        </div>
      )}
    </motion.article>
  );
}
