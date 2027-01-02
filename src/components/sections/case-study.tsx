import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { caseStudy } from "@/content/home";
import { ArrowLink } from "@/components/ui/arrow-link";
import { CaseStudyScene } from "@/components/motion/scroll-scenes";
import { Drift } from "@/components/motion/drift";
import { SectionHeading } from "@/components/sections/section-heading";

/**
 * Featured case study (Home.jpg, 2026-12-28 16:09): a centred "Case study"
 * title in outline and an intro (the light page grid moved down to the process and contact sections), then straight on the page, with no panel: the media left
 * (544 x 429 at 1920 wide, 14px corners), the project title (text-feature),
 * copy and an ink arrow button right.
 */
export function CaseStudy() {
  return (
    <section id="case-study" aria-labelledby="case-study-title" className="mt-section scroll-mt-28">
      <SectionHeading id="case-study-title" title={caseStudy.eyebrow} intro={caseStudy.intro} align="center" outline />
      <CaseStudyScene className="mx-auto mt-12 grid w-[calc(100%-2rem)] max-w-content items-center gap-8 md:grid-cols-[544fr_523fr] md:gap-13">
        {/* Cursor drift (subtle): the media drifts with the mouse. */}
        <Drift>
          <div data-scene-media data-depth="1" className="relative aspect-[544/429] overflow-hidden rounded-card bg-white shadow-dash-card ring-8 ring-white">
            {caseStudy.image ? (
              <div data-scene-zoom className="absolute inset-0">
                <Image
                  src={caseStudy.image.src}
                  alt={caseStudy.image.alt}
                  fill
                  sizes="(min-width: 1152px) 544px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <span
                data-depth="0.8"
                className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-card px-2.5 py-1 text-caption text-subtle-foreground"
              >
                <ImageIcon className="size-3.5" aria-hidden="true" />
                Image needed
              </span>
            )}
          </div>
        </Drift>

        <div>
          <p data-scene-item className="mb-3 font-mono text-micro tracking-[0.08em] text-subtle-foreground uppercase">
            {caseStudy.category}
          </p>
          <h3 data-scene-item className="max-w-[32rem] font-heading text-feature">
            {caseStudy.title}
          </h3>
          <p data-scene-item className="mt-5 max-w-[30rem] text-small leading-5 text-muted-foreground">
            {caseStudy.body}
          </p>
          <div data-scene-item className="mt-8">
            <ArrowLink href={caseStudy.cta.href} tone="ink" size="lg">
              {caseStudy.cta.label}
            </ArrowLink>
          </div>
        </div>
      </CaseStudyScene>
    </section>
  );
}
