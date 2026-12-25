import Image from "next/image";
import { ImageIcon } from "lucide-react";
import type { Project } from "@/content/projects";

/** Project thumbnail card, 349 x 276 at 1920px wide. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="relative aspect-[349/276] w-[min(349px,72vw)] overflow-hidden rounded-lg bg-muted">
      {project.image ? (
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes="349px"
          draggable={false}
          className="object-cover"
        />
      ) : (
        <div className="flex h-full flex-col justify-between p-5 text-left">
          <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-card px-2.5 py-1 text-caption text-subtle-foreground">
            <ImageIcon className="size-3.5" aria-hidden="true" />
            Image needed
          </span>
          <div>
            <p className="text-eyebrow text-subtle-foreground uppercase">{project.category}</p>
            <h3 className="mt-2 text-title">{project.title}</h3>
          </div>
        </div>
      )}
    </article>
  );
}
