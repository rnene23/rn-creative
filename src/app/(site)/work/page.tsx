import type { Metadata } from "next";
import { projectServices, projects } from "@/content/projects";
import { PageIntro } from "@/components/motion/page-intro";
import { WorkGrid } from "@/components/pages/work-grid";
import { PageTransition } from "@/components/motion/page-transition";

export const metadata: Metadata = {
  // Copy guide v2.0, section 8. The layout adds " · RN Creative".
  title: "Design portfolio",
  description: "Browse selected digital products, web interfaces, design systems and graphic design work by Randy Nene.",
};

/**
 * Work index, as in public/images/Work.jpg (redesign, 2026-12-27 23:36): a
 * dark band with a 175 x 160px grid (4 rows, ink-grid) runs from the top of
 * the page, behind the header, down to 640px, holding the centred 96px title
 * and intro. Below it on the page
 * colour: a three-column grid, then the footer. The filter pill sits inside the band, 34px above its bottom edge (2026-12-28 16:37), and
 * the second line ("the design.", copy guide v2.0) is in outline (page redesign, 2026-12-28 16:09).
 * The header turns dark while it is over the band (data-header-ink,
 * layout/header-bar.tsx).
 */
export default function WorkPage() {
  return (
    <PageTransition>
      <div className="relative isolate">
        {/* Frost site (2027-01-02): the band is a rounded dash-frame window, reaching up behind the clear header. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-2 -top-[calc(var(--spacing-header)-0.5rem)] bottom-0 -z-10 overflow-hidden rounded-frame bg-dash-frame sm:inset-x-3 sm:-top-[calc(var(--spacing-header)-0.75rem)]">
          <div className="frost-grid absolute inset-0 [--grid-rows:4]" />
        </div>

        <PageIntro className="mx-auto w-[calc(100%-2rem)] max-w-content pt-16 pb-30 text-center md:pt-27.75 md:pb-43">
          <h1 id="work-title" data-intro-title data-intro-reveal className="text-display text-brand-ink">
            {/* "The work behind the design." (copy guide v2.0) in the Work.jpg treatment: a lime block on one word, the second line in outline. */}
            <span className="md:block">
              The{" "}
              {/* The design's block is 1.2em tall (114px at 96px), a little taller than the 1.15 line. Ink text: lime is only ever a background. */}
              <em className="relative isolate mx-[0.1em] inline-block px-[0.35em] leading-[1.15] text-brand-ink">
                <span aria-hidden="true" className="absolute inset-x-0 -inset-y-[0.025em] -z-10 bg-brand-lime" />
                work
              </em>{" "}
              behind
            </span>{" "}
            {/* Outline, as the home hero's "that work." (page redesign, 2026-12-28 16:09). */}
            <span className="text-outline md:block">the design.</span>
          </h1>
          <p data-intro-item data-intro-reveal className="mx-auto mt-6 max-w-[42rem] text-body text-muted-foreground">
            Explore my work across digital products, websites and graphic design, including how I approach design problems.
          </p>
        </PageIntro>
      </div>

      {/* The filter bar (48px) sits inside the band, 34px above its bottom edge (Work.jpg, 2026-12-28 16:37), so the
          section starts 82px up; the light page grid runs behind the cards from the band's edge. */}
      <section aria-labelledby="work-title" className="relative isolate -mt-20.5">
        <div aria-hidden="true" className="page-grid pointer-events-none absolute inset-x-0 top-20.5 -bottom-25 -z-10" />
        <WorkGrid projects={projects} services={projectServices} />
      </section>
    </PageTransition>
  );
}
