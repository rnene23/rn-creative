import { works } from "@/content/home";
import { WorksMosaic } from "@/components/sections/works-mosaic";
import { SectionHeading } from "@/components/sections/section-heading";
import { ArrowLink } from "@/components/ui/arrow-link";

export function Works() {
  return (
    <section id="works" aria-labelledby="works-title" className="mt-section scroll-mt-28">
      {/* The title in a 1.5px ink outline, the same stroke as "From concept to" (2026-12-29). */}
      <SectionHeading id="works-title" title={works.title} intro={works.intro} outline />
      {/* The cover mosaic (Selected work.png, 2026-12-29), 48px below the intro, as every home section. */}
      <div className="mt-12">
        <WorksMosaic projects={works.covers} />
      </div>
      <div className="mx-auto mt-10 flex w-[calc(100%-2rem)] max-w-content justify-center">
        <ArrowLink href={works.cta.href} tone="ink" size="lg">
          {works.cta.label}
        </ArrowLink>
      </div>
    </section>
  );
}
