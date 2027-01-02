import type { Metadata } from "next";
import Image from "next/image";
import { about, type Tool } from "@/content/about";
import { contactCta, type IconItem } from "@/content/home";
import { PageIntro } from "@/components/motion/page-intro";
import { SplitPortrait } from "@/components/motion/split-portrait";
import { HoverCard, HoverTile, Reveal, StaggerItem, StaggerList } from "@/components/motion/reveal";
import { PageTransition } from "@/components/motion/page-transition";
import {
  HeroGrid,
  SeamLine,
  StackLayer,
} from "@/components/motion/about-motion";
import { AboutExperience } from "@/components/pages/about-experience";
import { IconCard } from "@/components/sections/icon-card";
import { cn } from "@/lib/utils";
import { GhostType } from "@/components/motion/ghost-type";

export const metadata: Metadata = {
  title: "About",
  description:
    "I'm Randy Nene, a multidisciplinary designer with 7 years of UX/UI experience, building what I design.",
};

const column = "mx-auto w-[calc(100%-2rem)] max-w-content";
const section = "mt-24 md:mt-26";

/** The tool cards, top to bottom (redesign, 2026-12-27 23:36): ink, then white; a fourth (copy guide, 2026-12-28) is white too. */
const layers = [
  // Page redesign (2026-12-28 16:09): lime chip labels on the ink card (lime as a colour on ink), white icons on the ink tiles.
  // Frost site (2027-01-02): every layer is a white card; the first is marked by an ink tile with a lime icon.
  {
    layer: "bg-white shadow-dash-card",
    tile: "bg-brand-ink text-brand-lime shadow-dash-ink",
    body: "text-muted-foreground",
    chip: "bg-dash-panel",
  },
  {
    layer: "bg-white shadow-dash-card",
    tile: "bg-dash-panel text-brand-ink",
    body: "text-muted-foreground",
    chip: "bg-dash-panel",
  },
  {
    layer: "bg-white shadow-dash-card",
    tile: "bg-dash-panel text-brand-ink",
    body: "text-muted-foreground",
    chip: "bg-dash-panel",
  },
  {
    layer: "bg-white shadow-dash-card",
    tile: "bg-dash-panel text-brand-ink",
    body: "text-muted-foreground",
    chip: "bg-dash-panel",
  },
];

/**
 * How I work card: a 40px ink line icon with no tile (page redesign, 2026-12-28 16:09) beside the title and text; 20px
 * padding. The list item only rises in on scroll; the card inside it lifts on hover as the icon tilts (HoverCard), as
 * the What I do cards do. On one element, the rise's inline transform would cancel the hover lift (fixed 2026-12-29).
 */
function StepCard({ item, label }: { item: IconItem; label: string }) {
  const Icon = item.icon;
  return (
    <StaggerItem>
      <HoverCard className="flex h-full gap-5 rounded-card bg-white p-6 shadow-dash-card lg:min-h-41.25">
        <HoverTile className="grid size-11 shrink-0 origin-center place-items-center rounded-tile bg-dash-panel text-brand-ink">
          <Icon aria-hidden="true" className="size-5.5" strokeWidth={1.6} />
        </HoverTile>
        <div>
          <h3 className="text-title">
            <span className="sr-only">{label}</span>
            {item.title}
          </h3>
          <p className="mt-3 text-small text-muted-foreground">{item.body}</p>
        </div>
      </HoverCard>
    </StaggerItem>
  );
}

/** A tool name on a grey pill, 40px tall. The pill is inside the list item, so the item's rise does not cancel its hover lift. */
function ToolChip({ tool, tone }: { tool: Tool; tone: (typeof layers)[number] }) {
  return (
    <StaggerItem className="inline-flex">
      <span className={cn("smooth-chip inline-flex h-9 items-center rounded-full px-4 text-ui font-medium", tone.chip)}>
        {tool.name}
      </span>
    </StaggerItem>
  );
}

/**
 * About, from the wireframe public/images/About.jpg (updated 2026-12-27,
 * 19:13), in the Frost look (2027-01-02). The hero is a rounded window split Frost grey and ink down the middle, with
 * the portrait grey on one side and in colour on the other. Then What I do (four white cards, as on the home page,
 * Front-end marked by an ink tile), How I work as six cards with the icon beside the text, Experience as a timeline on
 * a white card, and the tools in layers of white cards, 20px apart.
 */
export default function AboutPage() {
  const portrait = contactCta.portrait;
  const { title, bio, services, process, tools } = about;

  return (
    <PageTransition>
      <section aria-labelledby="about-title" className="relative isolate">
        {/* The halves reach up behind the header, as the home hero does. */}
        {/* Frost site (2027-01-02): the split sits in a rounded window, as the dashboard's frame: Frost grey for design
            (--split-design, lifted in the dark theme), ink for build; the build half stays ink in both themes (keep-light). The window is 8 to 12px in from the page's edges, so both halves stay centred on the seam. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 -top-[calc(var(--spacing-header)-0.75rem)] bottom-0 -z-10 overflow-hidden keep-light rounded-frame bg-[linear-gradient(90deg,var(--split-design)_50%,var(--brand-ink)_50%)] shadow-dash-frame max-lg:hidden"
        >
          <HeroGrid className="absolute inset-y-0 right-0 left-1/2" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 -top-[calc(var(--spacing-header)-0.5rem)] bottom-0 -z-10 overflow-hidden rounded-frame bg-split-design sm:inset-x-3 sm:-top-[calc(var(--spacing-header)-0.75rem)] lg:hidden"
        />

        <PageIntro
          className={cn(
            // Inside the rounded window: band-column, not the page column (2027-01-02).
            "band-column",
            "relative lg:grid lg:min-h-[clamp(33.5rem,42.9vw,51.5rem)] lg:grid-cols-2 lg:grid-rows-[auto_1fr_auto]",
          )}
        >
          <h1 id="about-title" className="sr-only">
            {title.design}, {title.highlight} {title.build}
          </h1>

          <p
            aria-hidden="true"
            data-intro-item
            data-intro-reveal
            className="relative z-10 max-w-[5em] pt-10 font-heading text-section leading-[1.25] text-outline lg:col-start-1 lg:row-start-1 lg:pt-17"
          >
            {title.design}
          </p>
          <p
            data-intro-item
            data-intro-reveal
            className="relative z-10 mt-6 max-w-sm text-body leading-normal text-muted-foreground italic lg:col-start-1 lg:row-start-3 lg:mt-0 lg:mb-17 lg:max-w-64 lg:self-end"
          >
            {bio.design}
          </p>

          {portrait ? (
            <div className="keep-light max-lg:-mx-4 max-lg:mt-10 sm:max-lg:-mx-5 max-lg:bg-[linear-gradient(90deg,var(--split-design)_50%,var(--brand-ink)_50%)] lg:pointer-events-none lg:absolute lg:bottom-0 lg:left-1/2 lg:w-[clamp(30rem,42.6vw,51rem)] lg:-translate-x-1/2">
              <SplitPortrait className="relative mx-auto aspect-[1319/1193] w-[90%] max-w-[34rem] lg:w-full lg:max-w-none">
                <Image
                  data-split="build"
                  src={portrait.src}
                  width={portrait.width}
                  height={portrait.height}
                  alt="Randy Nene, arms crossed, in a black sweater"
                  priority
                  sizes="(min-width: 1024px) min(42.6vw, 816px), (min-width: 640px) 544px, 90vw"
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
                  sizes="(min-width: 1024px) min(42.6vw, 816px), (min-width: 640px) 544px, 90vw"
                  className="absolute inset-0 size-full contrast-105 grayscale [clip-path:inset(0_50%_0_0)]"
                />
              </SplitPortrait>
            </div>
          ) : null}

          <p
            aria-hidden="true"
            data-intro-item
            data-intro-reveal
            className="keep-light relative z-10 pl-[0.3em] font-heading text-hero text-white max-lg:-mx-4 max-lg:bg-brand-ink max-lg:pr-4 max-lg:pl-[calc(1rem+0.3em)] max-lg:pt-10 sm:max-lg:-mx-5 sm:max-lg:pr-5 sm:max-lg:pl-[calc(1.25rem+0.3em)] lg:col-start-2 lg:row-start-3 lg:mb-9"
          >
            <em className="-ml-[0.3em] inline-block bg-brand-lime px-[0.3em] text-brand-ink">
              {title.highlight}
            </em>{" "}
            {title.build}
          </p>
          <p
            data-intro-item
            data-intro-reveal
            className="keep-light relative z-10 text-body leading-normal text-white/80 italic max-lg:-mx-4 max-lg:rounded-b-frame max-lg:bg-brand-ink max-lg:px-4 max-lg:pt-6 max-lg:pb-14 sm:max-lg:-mx-5 sm:max-lg:px-5 lg:col-start-2 lg:row-start-1 lg:max-w-64 lg:justify-self-end lg:pt-20 lg:text-right"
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
          <h2 id="about-services" className="text-section">
            <GhostType text={services.title} />
          </h2>
        </Reveal>
        <Reveal>
          <p className="mt-5 max-w-[36rem] text-body text-muted-foreground">{services.intro}</p>
        </Reveal>
        {/* The home page's four cards with About's own text (copy guide, 2026-12-28). */}
        <StaggerList className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.items.map((item, index) => (
            <StaggerItem key={item.title}>
              <IconCard item={item} tone={index === services.items.length - 1 ? "ink" : "white"} />
            </StaggerItem>
          ))}
        </StaggerList>
      </section>

      <section aria-labelledby="about-process" className={cn(column, "mt-24 md:mt-30")}>
        <Reveal>
          <h2 id="about-process" className="text-right text-section text-outline [--outline-width:1.5px]">
            <GhostType text={process.title} />
          </h2>
          <p className="mt-5 ml-auto max-w-[36rem] text-right text-body text-muted-foreground">{process.intro}</p>
        </Reveal>
        <StaggerList as="ol" className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {process.items.map((item, index) => (
            <StepCard key={item.title} item={item} label={`Step ${index + 1}: `} />
          ))}
        </StaggerList>
      </section>

      <section
        aria-labelledby="about-experience"
        className={cn(column, section, "rounded-card bg-white p-6 shadow-dash-card sm:p-8")}
      >
        <AboutExperience />
      </section>

      {/* The light page grid, the full width of the page, behind the tools (page redesign, 2026-12-28 16:09). */}
      <div className="relative isolate">
      <div aria-hidden="true" className="page-grid pointer-events-none absolute inset-x-0 top-0 -bottom-25 -z-10" />
      <section aria-labelledby="about-tools" className={cn(column, section, "mb-12 md:mb-0")}>
        <Reveal>
          <h2 id="about-tools" className="text-center text-section">
            <GhostType
              text={[
                { text: tools.title.solid },
                { text: tools.title.outline, className: "text-outline italic [--outline-width:1.5px]" },
              ]}
            />
          </h2>
          <p className="mx-auto mt-5 max-w-[44rem] text-center text-body text-muted-foreground">{tools.intro}</p>
        </Reveal>
        <div className="mt-12 flex flex-col gap-5">
          {tools.groups.map((group, index) => {
            const tone = layers[index % layers.length];
            const Icon = group.icon;
            return (
              <StackLayer
                key={group.title}
                order={index}
                className={cn("flex gap-6 rounded-card p-6", tone.layer)}
              >
                <span aria-hidden="true" className={cn("grid size-12 shrink-0 place-items-center rounded-tile", tone.tile)}>
                  <Icon className="size-6" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-title">{group.title}</h3>
                  <p className={cn("mt-3 text-small", tone.body)}>{group.body}</p>
                  <StaggerList className="mt-2.5 flex flex-wrap gap-4">
                    {group.items.map((tool) => (
                      <ToolChip key={tool.name} tool={tool} tone={tone} />
                    ))}
                  </StaggerList>
                </div>
              </StackLayer>
            );
          })}
        </div>
      </section>
      </div>
    </PageTransition>
  );
}
