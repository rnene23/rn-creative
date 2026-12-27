import type { Metadata } from "next";
import Image from "next/image";
import { about, type Tool } from "@/content/about";
import { contactCta, type IconItem } from "@/content/home";
import { PageIntro } from "@/components/motion/page-intro";
import { SplitPortrait } from "@/components/motion/split-portrait";
import { Reveal, StaggerItem, StaggerList } from "@/components/motion/reveal";
import { PageTransition } from "@/components/motion/page-transition";
import {
  HeroGrid,
  SeamLine,
  StackLayer,
} from "@/components/motion/about-motion";
import { AboutExperience } from "@/components/pages/about-experience";
import { ServicesPanel } from "@/components/sections/services-panel";
import { cn } from "@/lib/utils";
import { GhostType } from "@/components/motion/ghost-type";

export const metadata: Metadata = {
  title: "About",
  description:
    "I'm Randy Nene, a UX/UI and product designer who builds what I design.",
};

const column = "mx-auto w-[calc(100%-2rem)] max-w-content";
const section = "mt-24 md:mt-26";

/** The three tool cards, top to bottom (redesign, 2026-12-27 23:36): ink, then white, then white. */
const layers = [
  {
    layer: "bg-brand-ink text-white",
    tile: "bg-card text-brand-ink",
    body: "text-white/85",
    chip: "bg-white/10",
  },
  {
    layer: "bg-card",
    tile: "bg-brand-ink text-brand-lime",
    body: "text-muted-foreground",
    chip: "bg-muted",
  },
  {
    layer: "bg-card",
    tile: "bg-brand-ink text-brand-lime",
    body: "text-muted-foreground",
    chip: "bg-muted",
  },
];

/** How I work card: a 48px ink icon tile (lime icon) beside the title and text, 20px padding. */
function StepCard({ item, label }: { item: IconItem; label: string }) {
  const Icon = item.icon;
  return (
    <StaggerItem className="smooth-card flex gap-6 rounded-lg bg-card p-5 lg:min-h-41.25">
      <span
        aria-hidden="true"
        className="grid size-12 shrink-0 place-items-center rounded-tile bg-brand-ink"
      >
        <Icon className="size-6 text-brand-lime" strokeWidth={1.75} />
      </span>
      <div>
        <h3 className="text-title">
          <span className="sr-only">{label}</span>
          {item.title}
        </h3>
        <p className="mt-3 text-small text-muted-foreground">{item.body}</p>
      </div>
    </StaggerItem>
  );
}

/** A tool name on a grey pill, 40px tall. */
function ToolChip({ tool, tone }: { tool: Tool; tone: (typeof layers)[number] }) {
  return (
    <StaggerItem
      className={cn(
        "smooth-chip inline-flex h-10 items-center rounded-full px-4 text-small font-semibold",
        tone.chip,
      )}
    >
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

  return (
    <PageTransition>
      <section aria-labelledby="about-title" className="relative isolate">
        {/* The halves reach up behind the header, as the home hero does. */}
        <div
          aria-hidden="true"
          data-header-ink
          className="pointer-events-none absolute inset-x-0 -top-21 bottom-0 -z-10 bg-[linear-gradient(90deg,var(--color-card)_50%,var(--color-brand-ink)_50%)] max-lg:hidden md:-top-23"
        >
          <HeroGrid className="absolute inset-y-0 right-0 left-1/2" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-21 bottom-0 -z-10 bg-card lg:hidden md:-top-23"
        />

        <PageIntro
          className={cn(
            column,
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
            className="relative z-10 max-w-[5em] pt-10 font-heading text-section leading-[1.25] lg:col-start-1 lg:row-start-1 lg:pt-17"
          >
            {title.design}
          </p>
          <p
            data-intro-item
            data-intro-reveal
            className="relative z-10 mt-6 max-w-sm text-body leading-normal text-muted-foreground lg:col-start-1 lg:row-start-3 lg:mt-0 lg:mb-17 lg:max-w-64 lg:self-end"
          >
            {bio.design}
          </p>

          {portrait ? (
            <div className="max-lg:-mx-4 max-lg:mt-10 max-lg:bg-[linear-gradient(90deg,var(--color-card)_50%,var(--color-brand-ink)_50%)] lg:pointer-events-none lg:absolute lg:bottom-0 lg:left-1/2 lg:w-[clamp(30rem,42.6vw,51rem)] lg:-translate-x-1/2">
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
            className="relative z-10 pl-[0.3em] font-heading text-hero text-white max-lg:-mx-4 max-lg:bg-brand-ink max-lg:pr-4 max-lg:pl-[calc(1rem+0.3em)] max-lg:pt-10 lg:col-start-2 lg:row-start-3 lg:mb-9"
          >
            <em className="-ml-[0.3em] inline-block bg-brand-lime px-[0.3em] text-brand-ink">
              {title.highlight}
            </em>{" "}
            {title.build}
          </p>
          <p
            data-intro-item
            data-intro-reveal
            className="relative z-10 text-body leading-normal text-white/80 max-lg:-mx-4 max-lg:bg-brand-ink max-lg:px-4 max-lg:pt-6 max-lg:pb-14 lg:col-start-2 lg:row-start-1 lg:max-w-64 lg:justify-self-end lg:pt-20 lg:text-right"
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
        {/* The same four-column panel as the home page's Design services (redesign, 2026-12-27 23:36). */}
        <ServicesPanel items={services.items} className="mt-6.5" />
      </section>

      <section aria-labelledby="about-process" className={cn(column, "mt-24 md:mt-30")}>
        <Reveal>
          <h2 id="about-process" className="text-right text-section">
            <GhostType text={process.title} />
          </h2>
        </Reveal>
        <StaggerList as="ol" className="mt-2 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {process.items.map((item, index) => (
            <StepCard key={item.title} item={item} label={`Step ${index + 1}: `} />
          ))}
        </StaggerList>
      </section>

      <section
        aria-labelledby="about-experience"
        data-header-ink
        className={cn(column, section, "rounded-xl bg-brand-ink px-6 pt-3 pb-6 text-white")}
      >
        <AboutExperience />
      </section>

      <section aria-labelledby="about-tools" className={cn(column, section, "mb-12 md:mb-0")}>
        <Reveal>
          <h2 id="about-tools" className="text-center text-section">
            <GhostType text={tools.title} />
          </h2>
        </Reveal>
        <div className="mt-6 flex flex-col gap-5">
          {tools.groups.map((group, index) => {
            const tone = layers[index % layers.length];
            const Icon = group.icon;
            return (
              <StackLayer
                key={group.title}
                order={index}
                className={cn("flex gap-6 rounded-xl p-6", tone.layer)}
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
    </PageTransition>
  );
}
