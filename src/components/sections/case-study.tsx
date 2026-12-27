import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { caseStudy } from "@/content/home";
import { PillLink } from "@/components/ui/pill-link";
import { CaseStudyScene } from "@/components/motion/scroll-scenes";
import { Drift } from "@/components/motion/drift";

// Focus ring that shows on the ink panel.
const inkFocus = "focus-visible:ring-white focus-visible:ring-offset-brand-ink";

/** Featured case study on an ink panel (home.jpg, 2026-12-27): media left, white copy and a lime button right. */
export function CaseStudy() {
  return (
    <section id="case-study" aria-labelledby="case-study-title" className="mt-30 scroll-mt-28">
      <CaseStudyScene className="mx-auto grid w-[calc(100%-2rem)] max-w-content items-center gap-8 rounded-lg bg-brand-ink p-4 text-white sm:p-6 md:grid-cols-[537fr_495fr] md:gap-10">
        {/* Cursor drift (subtle): the phone media drifts with the mouse; its label floats in front. */}
        <Drift>
          <div
            data-scene-media
            data-depth="1"
            className="relative aspect-[537/387] overflow-hidden rounded-md bg-muted"
          >
            {caseStudy.image ? (
              <div data-scene-zoom className="absolute inset-0">
                <Image
                  src={caseStudy.image.src}
                  alt={caseStudy.image.alt}
                  fill
                  sizes="(min-width: 1152px) 537px, (min-width: 768px) 50vw, 100vw"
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

        <div className="pb-2 md:pb-0">
          <p data-scene-item className="flex items-center gap-2.5 text-eyebrow uppercase">
            <span className="size-1.5 rounded-full bg-brand-lime" aria-hidden="true" />
            {caseStudy.eyebrow}
          </p>
          <h2 id="case-study-title" data-scene-item className="mt-6 max-w-[26rem] text-subheading">
            {caseStudy.title}
          </h2>
          <p data-scene-item className="mt-6 max-w-[28rem] text-small leading-5 text-white/85">
            {caseStudy.body}
          </p>
          <div data-scene-item className="mt-7">
            <PillLink href={caseStudy.cta.href} tone="lime" size="md" className={inkFocus}>
              {caseStudy.cta.label}
            </PillLink>
          </div>
        </div>
      </CaseStudyScene>
    </section>
  );
}
