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
 * Work index, as in public/images/Work.jpg (updated 2026-12-27 18:49): a dark
 * band with a 175 x 160px grid (a line 79px from the top) runs from the top of the page, behind the header,
 * down to 640px, holding the centred title and intro. Below it on the page
 * colour: the filter pill and a three-column grid, then straight to the footer.
 * The header turns dark while it is over the band (data-header-ink,
 * layout/header-bar.tsx).
 */
export default function WorkPage() {
  return (
    <PageTransition>
      <div className="relative isolate">
        {/* The band starts 160px above the page header's slot, so it also fills the space behind the header. */}
        <div aria-hidden="true" data-header-ink className="pointer-events-none absolute inset-x-0 -top-40 bottom-0 -z-10 overflow-hidden bg-ink-band">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--ink-raised)_1px,transparent_1px),linear-gradient(to_bottom,var(--ink-raised)_1px,transparent_1px)] bg-[size:175px_160px] bg-[position:center_135px]" />
        </div>

        <PageIntro className="mx-auto w-[calc(100%-2rem)] max-w-content pt-16 pb-20 text-center md:pt-28 md:pb-38">
          <h1 id="work-title" data-intro-title data-intro-reveal className="text-display text-white">
            <span className="md:block">
              Design that{" "}
              {/* The design's block is 104px tall at 80px. Ink text: lime is only ever a background. */}
              <em className="ml-[0.15em] inline-block bg-brand-lime px-[0.35em] leading-[1.3] text-brand-ink">solves</em>
            </span>{" "}
            <span className="md:block">real problems</span>
          </h1>
          <p data-intro-item data-intro-reveal className="mx-auto mt-5 max-w-[42rem] text-body text-white/85">
            A selection of my UX/UI, web and branding work. Filter by type, or open a project for the full case study.
          </p>
        </PageIntro>
      </div>

      <section aria-labelledby="work-title" className="mt-12 md:mt-25">
        <WorkGrid projects={projects} services={projectServices} />
      </section>
    </PageTransition>
  );
}
