import { about, type Job } from "@/content/about";
import { Missing } from "@/components/ui/missing";
import { Reveal, StaggerItem, StaggerList } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

const { experience } = about;
const ROW = 3.25; // rem per year on the seam (52px)

const yearSpan = (job: Job) =>
  `${job.start}${job.end === job.start ? "" : ` – ${job.end ?? "now"}`}`;
const endOf = (job: Job) => job.end ?? experience.to;

/** Lane 0 sits next to the seam; a job that overlaps another moves one lane out. Longer jobs go first. */
function withLanes(jobs: Job[]) {
  const sorted = [...jobs].sort(
    (a, b) => endOf(b) - b.start - (endOf(a) - a.start),
  );
  const lanes: Job[][] = [];
  return sorted.map((job) => {
    let lane = lanes.findIndex((taken) =>
      taken.every(
        (other) => job.start > endOf(other) || endOf(job) < other.start,
      ),
    );
    if (lane === -1) lane = lanes.push([]) - 1;
    lanes[lane].push(job);
    return { job, lane };
  });
}

/** Bracket and label for one job, placed on its side of the seam (md and up). */
function SeamJob({ job, lane }: { job: Job; lane: number }) {
  const left = job.kind === "contract";
  const top = (job.start - experience.from) * ROW + 0.5;
  const bottom = (endOf(job) - experience.from) * ROW + 1.1;
  const height = Math.max(bottom - top, 1);
  const side = left ? "right" : "left";

  return (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "absolute w-3.5 border-y-2",
          left
            ? "rounded-r-md border-r-2 border-brand-ink"
            : "rounded-l-md border-l-2 border-brand-lime",
        )}
        style={{
          top: `${top}rem`,
          height: `${height}rem`,
          [side]: `calc(50% + ${2.5 + lane * 1.5}rem)`,
        }}
      />
      <div
        className={cn(
          "absolute max-w-[calc(50%-6rem)]",
          left ? "text-right" : "text-white",
        )}
        style={{
          top: `${top + height / 2 - 1.1}rem`,
          [side]: "calc(50% + 5.5rem)",
        }}
      >
        <p className="text-small font-semibold">{job.company}</p>
        <p
          className={cn(
            "mt-1 flex flex-wrap items-center gap-1.5 text-caption",
            left ? "justify-end text-subtle-foreground" : "text-white/70",
          )}
        >
          {yearSpan(job)} ·{" "}
          {job.role ?? (
            <Missing
              className={left ? undefined : "border-white/40 text-white/70"}
            >
              role
            </Missing>
          )}
        </p>
      </div>
    </>
  );
}

/**
 * Experience as a timeline down the seam: contracts on the white side,
 * full-time roles on the ink side, the years on the centre line. Below md it
 * becomes one list in date order.
 */
export function AboutExperience() {
  const years = Array.from(
    { length: experience.to - experience.from + 1 },
    (_, i) => experience.from + i,
  );
  const milestones = new Set(
    experience.jobs.flatMap((job) => [job.start, job.end ?? experience.to]),
  );
  const contracts = withLanes(
    experience.jobs.filter((job) => job.kind === "contract"),
  );
  const fullTime = withLanes(
    experience.jobs.filter((job) => job.kind === "full-time"),
  );

  return (
    <>
      <div
        className="grid grid-cols-2 text-eyebrow uppercase max-md:hidden"
        aria-hidden="true"
      >
        <span className="pr-12 text-right text-subtle-foreground">
          {experience.labels.contract}
        </span>
        <span className="pl-12 text-white/70">
          {experience.labels["full-time"]}
        </span>
      </div>

      <Reveal className="relative mt-4 max-md:hidden">
        <div
          className="relative"
          style={{ height: `${years.length * ROW}rem` }}
        >
          {years.map((year, i) => {
            const last = i === years.length - 1;
            return (
              <span
                key={year}
                className={cn(
                  "absolute left-1/2 -translate-x-1/2 rounded-full px-2.5 py-1 text-caption font-semibold",
                  milestones.has(year)
                    ? "bg-brand-lime text-brand-ink"
                    : "border border-border bg-card text-foreground",
                )}
                style={{ top: `${i * ROW}rem` }}
              >
                {last ? "Now" : year}
              </span>
            );
          })}
          {[...contracts, ...fullTime].map(({ job, lane }) => (
            <SeamJob key={job.company} job={job} lane={lane} />
          ))}
        </div>
      </Reveal>

      <StaggerList as="ol" className="flex flex-col gap-6 px-6 md:hidden">
        {experience.jobs.map((job) => (
          <StaggerItem
            key={job.company}
            className="border-l-2 border-brand-ink pl-4"
          >
            <p className="text-caption font-semibold text-subtle-foreground uppercase">
              {experience.labels[job.kind]}
            </p>
            <p className="mt-1 text-body font-semibold">{job.company}</p>
            <p className="mt-1 flex flex-wrap items-center gap-1.5 text-small text-muted-foreground">
              {yearSpan(job)} · {job.role ?? <Missing>role</Missing>}
            </p>
          </StaggerItem>
        ))}
      </StaggerList>
    </>
  );
}
