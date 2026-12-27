import type { Metadata } from "next";
import Image from "next/image";
import { about, type Tool } from "@/content/about";
import { contactCta, type IconItem } from "@/content/home";
import { PageIntro } from "@/components/motion/page-intro";
import { SplitPortrait } from "@/components/motion/split-portrait";
import { Reveal, StaggerItem, StaggerList } from "@/components/motion/reveal";
import { PageTransition } from "@/components/motion/page-transition";
import {
  CodeLines,
  HeroGrid,
  SeamLine,
  StackLayer,
} from "@/components/motion/about-motion";
import { AboutExperience } from "@/components/pages/about-experience";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description:
    "I'm Randy Nene, a UX/UI and product designer who builds what I design.",
};

const column = "mx-auto w-[calc(100%-2rem)] max-w-content";
const section = "mt-24 md:mt-26";

/** The three tool layers, top to bottom: white, ink, then grey. */
const layers = [
  {
    layer: "bg-card",
    chip: "bg-background",
    logo: "bg-card",
    count: "text-subtle-foreground",
  },
  {
    layer: "bg-brand-ink text-white",
    chip: "bg-white/10",
    logo: "bg-brand-lime text-brand-ink",
    count: "text-white/60",
  },
  {
    layer: "bg-muted",
    chip: "bg-card",
    logo: "bg-background",
    count: "text-subtle-foreground",
  },
];

/** An ink icon tile (lime icon) beside a title and text, as in What I do and How I work. */
function IconRow({
  item,
  label,
  className,
}: {
  item: IconItem;
  label?: string;
  className?: string;
}) {
  const Icon = item.icon;
  return (
    <StaggerItem className={cn("flex gap-5", className)}>
      <span
        aria-hidden="true"
        className="grid size-15 shrink-0 place-items-center rounded-lg bg-brand-ink"
      >
        <Icon className="size-6 text-brand-lime" />
      </span>
      <div>
        <h3 className="text-title">
          {label ? <span className="sr-only">{label}</span> : null}
          {item.title}
        </h3>
        <p className="mt-2 text-small text-muted-foreground">{item.body}</p>
      </div>
    </StaggerItem>
  );
}

function ToolChip({
  tool,
  tone,
}: {
  tool: Tool;
  tone: (typeof layers)[number];
}) {
  const Logo = tool.logo;
  return (
    <StaggerItem
      className={cn(
        "smooth-chip inline-flex h-14 items-center gap-3 rounded-full pr-5 pl-2 text-body font-medium",
        tone.chip,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "grid size-10 place-items-center rounded-full",
          tone.logo,
        )}
      >
        {Logo ? (
          <Logo className="size-5.5" stroke={1.75} />
        ) : (
          // No Tabler logo for this tool: its initials stand in.
          <span className="font-heading text-small font-bold">
            {tool.initials}
          </span>
        )}
      </span>
      {tool.name}
    </StaggerItem>
  );
}

/**
 * About, from the wireframe public/images/About.jpg (updated 2026-12-27,
 * 19:13). The hero is split white and ink down the middle, with the portrait
 * grey on one side and in colour on the other; the header turns ink over it.
 * Then What I do (one panel: three services as rows, Front-end on ink beside
 * them), How I work as six cards with the icon beside the text, Experience as a timeline on an ink card, and the tools
 * in three layers, 20px apart.
 */
export default function AboutPage() {
  const portrait = contactCta.portrait;
  const { title, bio, services, process, tools } = about;
  const FrontEndIcon = services.build.icon;

  return (
    <PageTransition>
      <section aria-labelledby="about-title" className="relative isolate">
        {/* The halves reach up behind the header, as the home hero does. */}
        <div
          aria-hidden="true"
          data-header-ink
          className="pointer-events-none absolute inset-x-0 -top-40 bottom-0 -z-10 bg-[linear-gradient(90deg,var(--color-card)_50%,var(--color-brand-ink)_50%)] max-lg:hidden"
        >
          <HeroGrid className="absolute inset-y-0 right-0 left-1/2" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-40 bottom-0 -z-10 bg-card lg:hidden"
        />

        <PageIntro
          className={cn(
            column,
            "relative lg:grid lg:min-h-[clamp(33.5rem,45vw,52rem)] lg:grid-cols-2 lg:grid-rows-[auto_1fr_auto]",
          )}
        >
          <h1 id="about-title" className="sr-only">
            {title.design}, {title.highlight} {title.build}
          </h1>

          <p
            aria-hidden="true"
            data-intro-item
            data-intro-reveal
            className="relative z-10 max-w-[5em] pt-10 font-heading text-hero lg:col-start-1 lg:row-start-1 lg:pt-14"
          >
            {title.design}
          </p>
          <p
            data-intro-item
            data-intro-reveal
            className="relative z-10 mt-6 max-w-sm text-body leading-normal text-muted-foreground lg:col-start-1 lg:row-start-3 lg:mt-0 lg:mb-22 lg:max-w-64 lg:self-end"
          >
            {bio.design}
          </p>

          {portrait ? (
            <div className="max-lg:-mx-4 max-lg:mt-10 max-lg:bg-[linear-gradient(90deg,var(--color-card)_50%,var(--color-brand-ink)_50%)] lg:pointer-events-none lg:absolute lg:bottom-0 lg:left-1/2 lg:w-[clamp(30rem,40vw,46rem)] lg:-translate-x-1/2">
              <SplitPortrait className="relative mx-auto aspect-[1319/1193] w-[90%] max-w-[34rem] lg:w-full lg:max-w-none">
                <Image
                  data-split="build"
                  src={portrait.src}
                  width={portrait.width}
                  height={portrait.height}
                  alt="Randy Nene, arms crossed, in a black sweater"
                  priority
                  sizes="(min-width: 1024px) min(40vw, 736px), (min-width: 640px) 544px, 90vw"
                  className="absolute inset-0 size-full [clip-path:inset(0_0_0_50%)]"
                />
                <Image
                  data-split="design"
                  src={portrait.src}
                  width={portrait.width}
                  height={portrait.height}
                  alt=""
                  aria-hidden="true"
                  priority
                  sizes="(min-width: 1024px) min(40vw, 736px), (min-width: 640px) 544px, 90vw"
                  className="absolute inset-0 size-full contrast-105 grayscale [clip-path:inset(0_50%_0_0)]"
                />
              </SplitPortrait>
            </div>
          ) : null}

          <p
            aria-hidden="true"
            data-intro-item
            data-intro-reveal
            className="relative z-10 pl-[0.3em] font-heading text-hero leading-normal text-white max-lg:-mx-4 max-lg:bg-brand-ink max-lg:pr-4 max-lg:pl-[calc(1rem+0.3em)] max-lg:pt-10 lg:col-start-2 lg:row-start-3 lg:mb-12"
          >
            <em className="-ml-[0.3em] bg-brand-lime px-[0.3em] py-[0.1em] text-brand-ink">
              {title.highlight}
            </em>{" "}
            {title.build}
          </p>
          <p
            data-intro-item
            data-intro-reveal
            className="relative z-10 text-body leading-normal text-white/80 max-lg:-mx-4 max-lg:bg-brand-ink max-lg:px-4 max-lg:pt-6 max-lg:pb-14 lg:col-start-2 lg:row-start-1 lg:max-w-64 lg:justify-self-end lg:pt-16 lg:text-right"
          >
            {bio.build}
          </p>
        </PageIntro>
        {/* The seam line sits over the portrait, as in the wireframe. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-40 bottom-0 max-lg:hidden"
        >
          <SeamLine className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-brand-lime" />
        </div>
      </section>

      <section aria-labelledby="about-services" className={cn(column, section)}>
        <Reveal>
          <h2 id="about-services" className="text-center text-heading">
            {services.title}
          </h2>
        </Reveal>
        {/* One white panel: the three design services as rows, Front-end on ink beside them. */}
        <Reveal className="mt-10 grid grid-cols-1 gap-6 rounded-xl bg-card p-4 sm:p-6 lg:grid-cols-2">
          <StaggerList className="flex flex-col divide-y divide-border">
            {services.design.map((item) => (
              <IconRow
                key={item.title}
                item={item}
                className="py-8 first:pt-6 last:pb-6"
              />
            ))}
          </StaggerList>
          <div className="smooth-card min-w-0 rounded-lg bg-brand-ink p-5 text-white">
            <span
              aria-hidden="true"
              className="grid size-14 place-items-center rounded-lg bg-card"
            >
              <FrontEndIcon className="size-6 text-brand-ink" />
            </span>
            <h3 className="mt-6 text-title">{services.build.title}</h3>
            <p className="mt-3 text-small text-white/80">
              {services.build.body}
            </p>
            <CodeLines
              className="mt-7 overflow-x-auto rounded-lg bg-white/5 p-6 font-mono text-body leading-loose text-white/80"
              lines={[
                {
                  text: "// the same card, from the left half",
                  tone: "comment",
                },
                { text: "<ServiceCard", tone: "tag" },
                { text: '  icon="grid"' },
                { text: '  title="Product Design"' },
                { text: '  tone="light"' },
                { text: "/>", tone: "tag" },
              ]}
            />
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="about-process" className={cn(column, section)}>
        <Reveal>
          <h2 id="about-process" className="text-center text-heading">
            {process.title}
          </h2>
        </Reveal>
        <StaggerList
          as="ol"
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {process.items.map((item, index) => (
            <IconRow
              key={item.title}
              item={item}
              label={`Step ${index + 1}: `}
              className="smooth-card rounded-xl bg-card p-6"
            />
          ))}
        </StaggerList>
      </section>

      <section
        aria-labelledby="about-experience"
        data-header-ink
        className={cn(
          column,
          "mt-24 rounded-xl bg-brand-ink px-6 py-12 text-white md:px-10 md:pt-12 md:pb-10",
        )}
      >
        <AboutExperience />
      </section>

      <section
        aria-labelledby="about-tools"
        className={cn(column, section, "mb-12 md:mb-24")}
      >
        <Reveal>
          <h2 id="about-tools" className="text-center text-heading">
            {tools.title}
          </h2>
        </Reveal>
        <div className="mt-10 flex flex-col gap-5">
          {tools.groups.map((group, index) => {
            const tone = layers[index % layers.length];
            return (
              <StackLayer
                key={group.title}
                order={index}
                className={cn(
                  "rounded-xl px-6 py-7 md:grid md:grid-cols-[14rem_minmax(0,1fr)] md:items-center md:gap-6 md:px-8 md:pt-7 md:pb-5",
                  tone.layer,
                )}
              >
                <div>
                  <h3 className="text-title">{group.title}</h3>
                  <p className={cn("mt-1 text-small", tone.count)}>
                    {group.items.length} tools
                  </p>
                </div>
                <StaggerList className="mt-5 flex flex-wrap gap-2.5 md:mt-0">
                  {group.items.map((tool) => (
                    <ToolChip key={tool.name} tool={tool} tone={tone} />
                  ))}
                </StaggerList>
              </StackLayer>
            );
          })}
        </div>
      </section>
    </PageTransition>
  );
}
