import { process } from "@/content/home";
import { IconCard } from "@/components/sections/icon-card";
import { SectionHeading } from "@/components/sections/section-heading";
import { StaggerItem, StaggerList } from "@/components/motion/reveal";

/**
 * Home redesign (2026-12-28 03:14): "From concept to" in outline, then
 * "delivery" italic in ink on a lime block (lime is only ever a background).
 * The title stays on one line from lg up. Six cards, 3 x 2, with outline icon tiles.
 */
const titleParts = [
  { text: process.titleParts.outline, className: "text-outline [--outline-width:1.5px]" },
  {
    text: process.titleParts.highlight,
    className: "relative isolate inline-block bg-brand-lime px-[0.16em] leading-[1.15] text-brand-ink italic",
  },
];

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="mt-section scroll-mt-28">
      {/* The title on one line from lg up, as in the design: about 1,100px at 96px in the 1120px column. Only the title:
          on the wrapper the intro inherited it and ran past the window between 1024 and ~1130px (fixed 2027-01-02). */}
      <SectionHeading id="process-title" title={titleParts} intro={process.intro} className="lg:[&_h2]:whitespace-nowrap" />
      <StaggerList as="ol" className="mx-auto mt-12 grid w-[calc(100%-2rem)] max-w-content gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {process.items.map((item) => (
          <StaggerItem key={item.title}>
            <IconCard item={item} />
          </StaggerItem>
        ))}
      </StaggerList>
    </section>
  );
}
