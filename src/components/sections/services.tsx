import { services } from "@/content/home";
import { SectionHeading } from "@/components/sections/section-heading";
import { ServicesPanel } from "@/components/sections/services-panel";

/** Design services (redesign, 2026-12-27 23:36): the title and intro sit right, over the four services in one panel. */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="mt-24 scroll-mt-28">
      <SectionHeading id="services-title" title={services.title} intro={services.intro} align="right" />
      <ServicesPanel items={services.items} className="mx-auto mt-12 w-[calc(100%-2rem)] max-w-content" />
    </section>
  );
}
