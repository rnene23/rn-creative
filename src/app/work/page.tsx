import type { Metadata } from "next";
import { projectServices, projects } from "@/content/projects";
import { PageIntro } from "@/components/motion/page-intro";
import { WorkGrid } from "@/components/pages/work-grid";
import { PageTransition } from "@/components/motion/page-transition";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected UX/UI, web and branding projects by Randy Nene.",
};

/**
 * Work index, as in public/images/Work.jpg: a centred display title with a
 * lime block on "solves", the intro, the filter pill and a three-column grid.
 * The design goes straight from the grid to the footer, so there is no contact panel.
 */
export default function WorkPage() {
  return (
    <PageTransition>
      <PageIntro className="mx-auto w-[calc(100%-2rem)] max-w-content pt-12 text-center md:pt-21">
        <h1 id="work-title" data-intro-title data-intro-reveal className="text-display">
          Design that{" "}
          {/* The design's block is 104px tall at 80px (the home hero's is 96px). */}
          <em className="mx-[0.04em] inline-block bg-brand-lime px-[0.35em] leading-[1.3]">solves</em>{" "}
          <span className="md:block">real problems</span>
        </h1>
        <p data-intro-item data-intro-reveal className="mx-auto mt-6 max-w-[42rem] text-body text-muted-foreground">
          A selection of my UX/UI, web and branding work. Filter by type, or open a project for the full case study.
        </p>
      </PageIntro>
      <section aria-labelledby="work-title" className="mt-17">
        <WorkGrid projects={projects} services={projectServices} />
      </section>
    </PageTransition>
  );
}
