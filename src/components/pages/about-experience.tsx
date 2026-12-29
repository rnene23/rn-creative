import { about, type Job } from "@/content/about";
import { Reveal, StaggerItem, StaggerList } from "@/components/motion/reveal";
import { GrowBar } from "@/components/motion/about-motion";
import { cn } from "@/lib/utils";
import { GhostType } from "@/components/motion/ghost-type";

const { experience } = about;
const years = Array.from(
  { length: experience.to - experience.from + 1 },
  (_, i) => experience.from + i,
);

const endOf = (job: Job) => job.end ?? experience.to;
const isCurrent = (job: Job) => job.end === null;
// Ongoing jobs end at the timeline's last year, e.g. "2021 – 2026" (user, 2026-12-28).
const yearSpan = (job: Job) =>
  `${job.start}${endOf(job) === job.start ? "" : ` – ${endOf(job)}`}`;

/** One equal column per year, shared by the year labels, the year lines and the lanes. */
const yearGrid = {
  gridTemplateColumns: `repeat(${years.length}, minmax(0, 1fr))`,
};

/**
 * Each job, numbered in date order (as in content), placed in the first lane
 * that is free for all its years, so jobs that overlap sit in separate lanes.
 * Jobs that start the same year go longest first, so the longer one takes the
 * higher lane.
 */
const placed = (() => {
  const numbered = experience.jobs.map((job, index) => ({ job, number: index + 1 }));
  const laneEnds: number[] = [];
  const byStart = [...numbered].sort(
    (a, b) => a.job.start - b.job.start || endOf(b.job) - endOf(a.job),
  );
  return byStart.map((entry) => {
    let lane = laneEnds.findIndex((end) => end < entry.job.start);
    if (lane === -1) lane = laneEnds.length;
    laneEnds[lane] = endOf(entry.job);
    return { ...entry, lane };
  });
})();

function Badge({ number, current }: { number: number; current: boolean }) {
  return (
    <span
      className={cn(
        "flex size-5 shrink-0 items-center justify-center rounded-full text-caption font-semibold",
        current ? "bg-brand-ink text-brand-lime" : "bg-brand-lime text-brand-ink",
      )}
    >
      {number}
    </span>
  );
}

/**
 * Work experience, option D "Overlap lanes" (chosen 2026-12-28): a year axis
 * with a line per year and a lane for each set of jobs that run at the same
 * time. Current jobs are lime, past ones are lime outlines, and each bar wipes
 * open from its start year. The numbered cards below hold the details and are
 * what screen readers get; the chart only repeats them, so it is hidden from
 * them. Below md the chart is too narrow for its years, so only the cards show.
 */
export function AboutExperience() {
  return (
    <>
      <Reveal>
        {/* Redesign (2026-12-27 23:36): a 96px italic title in faint grey (white at 18%, #3e3e3e as measured), chosen by the user on 2026-12-28 although it reads faintly. */}
        <h2 id="about-experience" className="text-section text-white/18 italic">
          <GhostType text={experience.title} />
        </h2>
        <p className="mt-4 max-w-[36rem] text-body text-white/70">{experience.intro}</p>
      </Reveal>

      <Reveal className="relative mt-10 max-md:hidden">
        <div aria-hidden="true">
          <div className="pointer-events-none absolute inset-0 grid" style={yearGrid}>
            {years.map((year) => (
              <span key={year} className="border-l border-white/10 last:border-r" />
            ))}
          </div>

          <div
            className="relative grid pb-3 text-center text-small font-semibold text-white/40"
            style={yearGrid}
          >
            {years.map((year) => (
              <span key={year} className={cn(year === experience.to && "text-white")}>
                {year}
              </span>
            ))}
          </div>

          <div
            className="relative grid auto-rows-[2.5rem] gap-y-3 pt-2 pb-3"
            style={yearGrid}
          >
            {placed.map(({ job, number, lane }, order) => {
              const span = endOf(job) - job.start + 1;
              return (
                <GrowBar
                  key={job.company}
                  order={order}
                  className={cn(
                    "mx-1 flex min-w-0 items-center gap-2 rounded-md px-2.5 text-small font-semibold",
                    span === 1 && "justify-center",
                    isCurrent(job)
                      ? "bg-brand-lime text-brand-ink"
                      : "border-[1.5px] border-brand-lime text-white",
                  )}
                  style={{
                    gridRow: lane + 1,
                    gridColumn: `${job.start - experience.from + 1} / span ${span}`,
                  }}
                >
                  <Badge number={number} current={isCurrent(job)} />
                  {span > 1 ? <span className="truncate">{job.company}</span> : null}
                </GrowBar>
              );
            })}
          </div>
        </div>
      </Reveal>

      <StaggerList
        as="ol"
        className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 md:mt-10"
      >
        {experience.jobs.map((job, index) => (
          <StaggerItem
            key={job.company}
            className="flex flex-col gap-1.5 rounded-tile bg-ink-raised p-4"
          >
            <p
              className={cn(
                "text-caption font-semibold",
                isCurrent(job) ? "text-brand-lime" : "text-white/55",
              )}
            >
              {index + 1} · {yearSpan(job)}
              {isCurrent(job) ? " · Current" : null}
            </p>
            <p className="text-body font-semibold">{job.company}</p>
            <p className="text-small text-white/60">{job.role}</p>
          </StaggerItem>
        ))}
      </StaggerList>
    </>
  );
}
