import Link from "next/link";
import type { HomeCover } from "@/content/home";
import { StaggerItem, StaggerList } from "@/components/motion/reveal";
import { ProjectCard } from "@/components/sections/project-card";

/**
 * Selected work as a 3 x 2 grid of covers (Selected work.png, 2026-12-29; it replaces the outline ticker). Even
 * columns fill the content width, every cover the same 4:3 size (2026-12-29, asked for over the design's uneven
 * rows). Each cover links to its case study and rises in one after another; on hover the picture zooms and a label
 * with the title rises (ProjectCard caption). Two columns on tablets, one on phones.
 */
export function WorksMosaic({ projects }: { projects: HomeCover[] }) {
  return (
    <StaggerList className="mx-auto grid w-[calc(100%-2rem)] max-w-content gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {projects.map((project) => (
        <StaggerItem key={project.slug} className="min-w-0">
          <Link
            href={project.href}
            aria-label={`${project.title}, ${project.category}`}
            className="group/link block rounded-card bg-white p-2 shadow-dash-card outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <ProjectCard
              project={project}
              caption
              className="aspect-[4/3] w-full rounded-[0.875rem]"
              sizes="(min-width: 1024px) 373px, (min-width: 640px) 50vw, 100vw"
            />
          </Link>
        </StaggerItem>
      ))}
    </StaggerList>
  );
}
