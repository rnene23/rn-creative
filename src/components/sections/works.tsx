import { works } from "@/content/home";
import { WorksTicker } from "@/components/sections/works-ticker";
import { SectionHeading } from "@/components/sections/section-heading";
import { ArrowLink } from "@/components/ui/arrow-link";

export function Works() {
  return (
    <section id="works" aria-labelledby="works-title" className="mt-29 scroll-mt-28">
      <SectionHeading id="works-title" title={works.title} intro={works.intro} />
      {/* Outline ticker (option 8, chosen 2026-12-28), covers first (2026-12-28 16:09). Clipped, so the page never scrolls sideways. */}
      <div className="mt-4 overflow-x-clip">
        <WorksTicker projects={works.covers} />
      </div>
      <div className="mx-auto mt-6 flex w-[calc(100%-2rem)] max-w-content justify-center">
        <ArrowLink href={works.cta.href} tone="ink" size="lg">
          {works.cta.label}
        </ArrowLink>
      </div>
    </section>
  );
}
