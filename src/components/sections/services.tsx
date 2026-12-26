import { services } from "@/content/home";
import { IconCard } from "@/components/sections/icon-card";
import { SectionHeading } from "@/components/sections/section-heading";
import { StaggerItem, StaggerList } from "@/components/motion/reveal";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="mt-21 scroll-mt-28">
      <SectionHeading id="services-title" title={services.title} intro={services.intro} />
      <StaggerList as="ul" className="mx-auto mt-10 grid w-[calc(100%-2rem)] max-w-content gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.items.map((item) => (
          <StaggerItem key={item.title}>
            <IconCard item={item} />
          </StaggerItem>
        ))}
      </StaggerList>
    </section>
  );
}
