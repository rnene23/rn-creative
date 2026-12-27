import { about, type Job } from "@/content/about";
import { Missing } from "@/components/ui/missing";
import { Reveal, StaggerItem, StaggerList } from "@/components/motion/reveal";
import { GrowBar } from "@/components/motion/about-motion";
import { cn } from "@/lib/utils";
import { GhostType } from "@/components/motion/ghost-type";

const { experience } = about;
const years = Array.from(
  { length: experience.to - experience.from + 1 },
  (_, i) => experience.from + i,
);

const yearSpan = (job: Job) =>
  `${job.start}${job.end === job.start ? "" : ` – ${job.end ?? "now"}`}`;
const endOf = (job: Job) => job.end ?? experience.to;

/** Where a job's bar starts and how wide it is, as a share of the year axis. */
function barBox(job: Job) {
  const left = ((job.start - experience.from) / years.length) * 100;
  const width = ((endOf(job) - job.start + 1) / years.length) * 100;
  return { left: `${left}%`, width: `calc(${width}% - 0.5rem)` };
}

const kindBar: Record<Job["kind"], string> = {
  "full-time": "bg-brand-lime text-brand-ink",
  contract: "border-[1.5px] border-brand-lime text-white",
};

function Legend() {
  return (
    <ul className="flex gap-5 text-small text-white/75">
      {(["full-time", "contract"] as const).map((kind) => (
        <li key={kind} className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className={cn("h-2.5 w-5.5 rounded-sm", kindBar[kind])}
          />
          {experience.labels[kind]}
        </li>
      ))}
    </ul>
  );
}

/**
 * Experience as a timeline on ink, as in the wireframe: one row per company,
 * latest first, with a bar across the years it covers (lime for full-time,
 * outlined for contracts) that wipes open from its start year. Below lg, where a one-year bar is too narrow for its dates, it becomes a list.
 */
export function AboutExperience() {
  const milestones = new Set(experience.jobs.map((job) => job.start));
  const latestFirst = [...experience.jobs].reverse();

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Reveal>
          {/* Redesign (2026-12-27 23:36): a 96px italic title in faint grey (white at 18%, #3e3e3e as measured), chosen by the user on 2026-12-28 although it reads faintly. */}
          <h2 id="about-experience" className="text-section text-white/18 italic">
            <GhostType text={experience.title} />
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Legend />
        </Reveal>
      </div>

      <Reveal className="mt-8 max-lg:hidden">
        <table className="w-full table-fixed border-collapse text-left">
          <caption className="sr-only">
            Companies I have worked with, by year
          </caption>
          <thead>
            <tr className="border-b border-white/10 text-small">
              <th
                scope="col"
                className="w-60 pb-4 font-normal text-white/50"
              >
                Company
              </th>
              <th scope="col" className="pb-4 font-normal">
                <span className="sr-only">Years</span>
                <span
                  aria-hidden="true"
                  className="grid"
                  style={{
                    gridTemplateColumns: `repeat(${years.length}, minmax(0, 1fr))`,
                  }}
                >
                  {years.map((year) => (
                    <span
                      key={year}
                      className={cn(
                        "font-semibold",
                        milestones.has(year) || year === experience.to
                          ? "text-white"
                          : "text-white/40",
                      )}
                    >
                      {year}
                    </span>
                  ))}
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {latestFirst.map((job, index) => (
              <tr key={job.company}>
                <th scope="row" className="py-1.5 pr-4 font-normal">
                  <p className="text-small font-semibold">{job.company}</p>
                  <p className="mt-0.5 leading-none">
                    {job.role ?? (
                      <Missing className="border-0 px-0 py-0 text-white/50">
                        role
                      </Missing>
                    )}
                  </p>
                </th>
                <td className="relative py-1.5">
                  <GrowBar
                    order={index}
                    className={cn(
                      "absolute top-1/2 flex h-9 -translate-y-1/2 items-center rounded-md px-3 text-small font-semibold whitespace-nowrap",
                      kindBar[job.kind],
                    )}
                    style={barBox(job)}
                  >
                    <span className="sr-only">
                      {experience.labels[job.kind]},{" "}
                    </span>
                    {yearSpan(job)}
                  </GrowBar>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>

      <StaggerList as="ol" className="mt-8 flex flex-col gap-6 lg:hidden">
        {latestFirst.map((job) => (
          <StaggerItem
            key={job.company}
            className={cn(
              "border-l-2 pl-4",
              job.kind === "full-time"
                ? "border-brand-lime"
                : "border-white/30",
            )}
          >
            <p className="text-caption font-semibold text-white/60 uppercase">
              {experience.labels[job.kind]}
            </p>
            <p className="mt-1 text-body font-semibold">{job.company}</p>
            <p className="mt-1 flex flex-wrap items-center gap-1.5 text-small text-white/70">
              {yearSpan(job)} ·{" "}
              {job.role ?? (
                <Missing className="border-white/30 text-white/60">
                  role
                </Missing>
              )}
            </p>
          </StaggerItem>
        ))}
      </StaggerList>
    </>
  );
}
