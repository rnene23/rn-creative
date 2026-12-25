import { projects } from "@/content/projects";
import { works } from "@/content/home";
import { WorksMarquee } from "@/components/sections/works-marquee";
import { SectionHeading } from "@/components/sections/section-heading";

export function Works() {
  return (
    <section id="works" aria-labelledby="works-title" className="mt-25 scroll-mt-28">
      <SectionHeading id="works-title" title={works.title} intro={works.intro} />
      <div className="mt-14">
        <WorksMarquee projects={projects} />
      </div>
    </section>
  );
}
