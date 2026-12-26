import type { Metadata } from "next";
import { projectServices, projects } from "@/content/projects";
import { PageIntro } from "@/components/motion/page-intro";
import { ComponentPeek } from "@/components/motion/component-peek";
import { WorkGrid } from "@/components/pages/work-grid";
import { PageTransition } from "@/components/motion/page-transition";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected UX/UI, web and branding projects by Randy Nene.",
};

/**
 * Work index, as in public/images/Work.jpg (updated 2026-12-27): the title and
 * intro on the left, the "Component peek" animation on the right, then the
 * filter pill and a three-column grid. The design goes straight from the grid
 * to the footer, so there is no contact panel.
 */
export default function WorkPage() {
  return (
    <PageTransition>
      <PageIntro className="mx-auto grid w-[calc(100%-2rem)] max-w-content gap-12 pt-12 md:pt-21 lg:grid-cols-[minmax(0,1fr)_31.75rem] lg:items-center lg:gap-10">
        <div className="lg:pl-6">
          <h1 id="work-title" data-intro-title data-intro-reveal className="text-display">
            <span className="lg:block">Design that</span>{" "}
            {/* The design's block is 115px tall at 80px (the home hero's is 96px). */}
            <em className="-ml-[0.35em] inline-block bg-brand-lime px-[0.35em] leading-[1.4] max-lg:ml-0">solves</em> real{" "}
            <span className="lg:block">problems</span>
          </h1>
          <p data-intro-item data-intro-reveal className="mt-6 max-w-[27.5rem] text-body text-muted-foreground lg:mt-9">
            A selection of my UX/UI, web and branding work. Filter by type, or open a project for the full case study.
          </p>
        </div>
        <div data-intro-item data-intro-reveal>
          <ComponentPeek />
        </div>
      </PageIntro>
      <section aria-labelledby="work-title" className="mt-16 lg:mt-21">
        <WorkGrid projects={projects} services={projectServices} />
      </section>
    </PageTransition>
  );
}
