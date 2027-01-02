import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { PageIntro } from "@/components/motion/page-intro";
import { WorkGrid } from "@/components/pages/work-grid";
import { PageTransition } from "@/components/motion/page-transition";

export const metadata: Metadata = {
  // Copy guide v2.0, section 8. The layout adds " · RN Creative".
  title: "Design portfolio",
  description: "Browse selected digital products, web interfaces, design systems and graphic design work by Randy Nene.",
};

/**
 * Work index, laid out as public/images/Work.jpg (redesign, 2026-12-27 23:36), in the Frost look (2027-01-02): the
 * centred 96px title and intro on the page colour, then a three-column grid of white cards over the light page grid,
 * then the footer. The second line ("the design.", copy guide v2.0) is in outline (page redesign, 2026-12-28 16:09).
 * The band behind the header and the filter bar were removed (2027-01-02): every project shows at once.
 */
export default function WorkPage() {
  return (
    <PageTransition>
      <div className="relative isolate">
        <PageIntro className="band-column pt-16 pb-12 text-center md:pt-27.75 md:pb-20">
          <h1 id="work-title" data-intro-title data-intro-reveal className="text-display text-brand-ink">
            {/* "The work behind the design." (copy guide v2.0) in the Work.jpg treatment: a lime block on one word, the second line in outline. */}
            <span className="md:block">
              The{" "}
              {/* The design's block is 1.2em tall (114px at 96px), a little taller than the 1.15 line. Ink text: lime is only ever a background. */}
              <em className="keep-light relative isolate mx-[0.1em] inline-block px-[0.35em] leading-[1.15] text-brand-ink">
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

      {/* The light page grid runs behind the cards. */}
      <section aria-labelledby="work-title" className="relative isolate">
        <div aria-hidden="true" className="page-grid pointer-events-none absolute inset-x-0 top-0 -bottom-25 -z-10" />
        <WorkGrid projects={projects} />
      </section>
    </PageTransition>
  );
}
