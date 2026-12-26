import { projects } from "@/content/projects";
import { works } from "@/content/home";
import { WorksMarquee } from "@/components/sections/works-marquee";
import { SectionHeading } from "@/components/sections/section-heading";

export function Works() {
  return (
    <section id="works" aria-labelledby="works-title" className="mt-25 scroll-mt-28">
      <SectionHeading id="works-title" title={works.title} intro={works.intro} />
      {/* Clips the rows while they slide in, so the page never scrolls sideways. */}
      <div className="mt-14 overflow-x-clip">
        <WorksMarquee projects={projects} />
      </div>
    </section>
  );
}
