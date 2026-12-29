import { services } from "@/content/home";
import { IconCard } from "@/components/sections/icon-card";
import { SectionHeading } from "@/components/sections/section-heading";
import { StaggerItem, StaggerList } from "@/components/motion/reveal";

/**
 * Creative services (Home.jpg, 2026-12-28 16:09): a centred solid title and
 * intro over four separate cards, 262 x 259px at 1920 wide, 24px apart. The
 * last service (Front-end) is the ink card. The About page's What I do uses the
 * same cards.
 */
export function Services() {
  const last = services.items.length - 1;
  return (
    <section id="services" aria-labelledby="services-title" className="mt-section scroll-mt-28">
      <SectionHeading id="services-title" title={services.homeTitle} intro={services.intro} align="center" />
      <StaggerList className="mx-auto mt-12 grid w-[calc(100%-2rem)] max-w-content gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.items.map((item, index) => (
          <StaggerItem key={item.title}>
            <IconCard item={item} tone={index === last ? "ink" : "white"} className="lg:min-h-65" />
          </StaggerItem>
        ))}
      </StaggerList>
    </section>
  );
}
