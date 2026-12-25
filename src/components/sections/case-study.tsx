import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { caseStudy } from "@/content/home";
import { PillLink } from "@/components/ui/pill-link";

export function CaseStudy() {
  return (
    <section id="case-study" aria-labelledby="case-study-title" className="mt-28 scroll-mt-28">
      <div className="mx-auto grid w-[calc(100%-2rem)] max-w-content items-center gap-8 rounded-lg bg-card p-4 sm:p-6 md:grid-cols-[537fr_495fr] md:gap-10">
        <div className="relative aspect-[537/387] overflow-hidden rounded-md bg-muted">
          {caseStudy.image ? (
            <Image
              src={caseStudy.image.src}
              alt={caseStudy.image.alt}
              fill
              sizes="(min-width: 1152px) 537px, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-card px-2.5 py-1 text-caption text-subtle-foreground">
              <ImageIcon className="size-3.5" aria-hidden="true" />
              Image needed
            </span>
          )}
        </div>

        <div className="pb-2 md:pb-0">
          <p className="flex items-center gap-2.5 text-eyebrow uppercase">
            <span className="size-1.5 rounded-full bg-brand-lime" aria-hidden="true" />
            {caseStudy.eyebrow}
          </p>
          <h2 id="case-study-title" className="mt-8 max-w-[26rem] text-subheading">
            {caseStudy.title}
          </h2>
          <p className="mt-6 max-w-[28rem] text-small leading-5 text-muted-foreground">
            {caseStudy.body}
          </p>
          <PillLink href={caseStudy.cta.href} tone="lime" size="md" className="mt-7">
            {caseStudy.cta.label}
          </PillLink>
        </div>
      </div>
    </section>
  );
}
