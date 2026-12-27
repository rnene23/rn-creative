"use client";

import { FadeImage } from "@/components/ui/fade-image";
import { ImageIcon } from "lucide-react";
import { motion } from "motion/react";
import type { Project } from "@/content/projects";
import { motionTokens, smooth } from "@/components/motion/tokens";

/**
 * Project thumbnail card, 349 x 276 at 1920px wide. On hover the picture
 * zooms in slightly inside the card and a soft shadow blooms; the card itself
 * stays put, because the marquee row clips anything that moves outside it.
 */
/** What a card needs: the home marquee has its own covers (content/home.ts), so this is narrower than Project. */
export type ProjectCardItem = Pick<Project, "slug" | "title" | "category" | "image">;

export function ProjectCard({ project }: { project: ProjectCardItem }) {
  return (
    <motion.article
      whileHover="hover"
      className="relative aspect-[349/276] w-[min(349px,72vw)] overflow-hidden rounded-lg bg-muted transition-shadow duration-800 ease-smooth hover:shadow-soft-lg"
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
            sizes="349px"
            draggable={false}
            className="object-cover"
          />
        ) : null}
      </motion.div>
      {project.image ? null : (
        <div className="relative flex h-full flex-col justify-between p-5 text-left">
          <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-card px-2.5 py-1 text-caption text-subtle-foreground">
            <ImageIcon className="size-3.5" aria-hidden="true" />
            Image needed
          </span>
          <motion.div variants={{ hover: { y: -motionTokens.lift } }} transition={smooth(motionTokens.duration.card)}>
            <p className="text-eyebrow text-subtle-foreground uppercase">{project.category}</p>
            <h3 className="mt-2 text-title">{project.title}</h3>
          </motion.div>
        </div>
      )}
    </motion.article>
  );
}
