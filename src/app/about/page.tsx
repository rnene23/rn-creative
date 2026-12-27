import type { Metadata } from "next";
import Image from "next/image";
import { about, type Tool } from "@/content/about";
import { contactCta } from "@/content/home";
import { PageIntro } from "@/components/motion/page-intro";
import { SplitPortrait } from "@/components/motion/split-portrait";
import { Reveal, StaggerItem, StaggerList } from "@/components/motion/reveal";
import { PageTransition } from "@/components/motion/page-transition";
import { AboutExperience } from "@/components/pages/about-experience";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description:
    "I'm Randy Nene, a UX/UI and product designer who builds what I design.",
};

const column = "mx-auto w-[calc(100%-2rem)] max-w-content";
const section = "mt-24 md:mt-32";

/** The three tool layers, top to bottom: white, ink, then grey. */
const layers = [
  { layer: "bg-card", chip: "bg-background", logo: "bg-card", count: "text-subtle-foreground" },
  { layer: "bg-brand-ink text-white", chip: "bg-white/10", logo: "bg-brand-lime text-brand-ink", count: "text-white/60" },
  { layer: "bg-muted", chip: "bg-card", logo: "bg-background", count: "text-subtle-foreground" },
];

function ToolChip({ tool, tone }: { tool: Tool; tone: (typeof layers)[number] }) {
  const Logo = tool.logo;
  return (
    <StaggerItem
      className={cn(
        "smooth-chip inline-flex h-12 items-center gap-2.5 rounded-full pr-4 pl-1.5 text-small font-medium",
        tone.chip,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("grid size-9 place-items-center rounded-full", tone.logo)}
      >
        {Logo ? (
          <Logo className="size-5" stroke={1.75} />
        ) : (
          // No Tabler logo for this tool: its initials stand in.
          <span className="font-heading text-caption font-bold">
            {tool.initials}
          </span>
        )}
      </span>
      {tool.name}
    </StaggerItem>
  );
}

/**
 * About, from the wireframe public/images/About.jpg (updated 2026-12-27).
 * The hero is split white and ink down the middle, with the portrait grey on
 * one side and in colour on the other; the header turns ink over it. Then
 * What I do (three cards, Front-end in a wide card of its own), How I work as
 * a zigzag down the centre line, Experience as a timeline on an ink card that
 * runs almost edge to edge, and the tools in three stacked layers.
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
          <span className="absolute inset-y-0 left-1/2 w-0.5 bg-brand-lime" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-40 bottom-0 -z-10 bg-card lg:hidden"
        />

        <PageIntro
          className={cn(
            column,
            "relative lg:grid lg:min-h-[42rem] lg:grid-cols-2 lg:grid-rows-[auto_1fr_auto]",
          )}
        >
          <h1 id="about-title" className="sr-only">
            {title.design} {title.highlight} {title.build}
          </h1>

          <p
            aria-hidden="true"
            data-intro-item
            data-intro-reveal
            className="relative z-10 max-w-[5em] pt-10 font-heading text-heading leading-none lg:col-start-1 lg:row-start-1 lg:pt-12"
          >
            {title.design}
          </p>
          <p
            data-intro-item
            data-intro-reveal
            className="relative z-10 mt-6 max-w-sm text-body leading-relaxed text-muted-foreground lg:col-start-1 lg:row-start-3 lg:mt-0 lg:mb-16 lg:max-w-60 lg:self-end"
          >
            {bio.design}
          </p>

          {portrait ? (
            <div className="max-lg:-mx-4 max-lg:mt-10 max-lg:bg-[linear-gradient(90deg,var(--color-card)_50%,var(--color-brand-ink)_50%)] lg:pointer-events-none lg:absolute lg:bottom-0 lg:left-1/2 lg:w-[34rem] lg:-translate-x-1/2">
              <SplitPortrait className="relative mx-auto aspect-[1319/1193] w-[90%] max-w-[34rem] lg:w-full">
                <Image
                  data-split="build"
                  src={portrait.src}
                  width={portrait.width}
                  height={portrait.height}
                  alt="Randy Nene, arms crossed, in a black sweater"
                  priority
                  sizes="(min-width: 640px) 544px, 90vw"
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
                  sizes="(min-width: 640px) 544px, 90vw"
                  className="absolute inset-0 size-full contrast-105 grayscale [clip-path:inset(0_50%_0_0)]"
                />
              </SplitPortrait>
            </div>
          ) : null}

          <p
            aria-hidden="true"
            data-intro-item
            data-intro-reveal
            className="relative z-10 font-heading text-heading text-white max-lg:-mx-4 max-lg:bg-brand-ink max-lg:px-4 max-lg:pt-10 lg:col-start-2 lg:row-start-3 lg:mb-14"
          >
            <em className="bg-brand-lime px-[0.2em] text-brand-ink">
              {title.highlight}
            </em>{" "}
            {title.build}
          </p>
          <p
            data-intro-item
            data-intro-reveal
            className="relative z-10 text-body leading-relaxed text-white/75 max-lg:-mx-4 max-lg:bg-brand-ink max-lg:px-4 max-lg:pt-6 max-lg:pb-14 lg:col-start-2 lg:row-start-1 lg:max-w-60 lg:justify-self-end lg:pt-12 lg:text-right"
          >
            {bio.build}
          </p>
        </PageIntro>
      </section>

      <section aria-labelledby="about-services" className={cn(column, section)}>
        <Reveal>
          <h2 id="about-services" className="text-center text-subheading">
            {services.title}
          </h2>
        </Reveal>
        <StaggerList className="mt-12 grid gap-4 md:grid-cols-3">
          {services.design.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title} className="smooth-card rounded-xl bg-card p-6">
                <span className="grid size-11 place-items-center rounded-md bg-brand-ink">
                  <Icon aria-hidden="true" className="size-5.5 text-brand-lime" />
                </span>
                <h3 className="mt-6 text-title">{item.title}</h3>
                <p className="mt-2 text-small leading-normal text-muted-foreground">
                  {item.body}
                </p>
              </StaggerItem>
            );
          })}
        </StaggerList>
        <Reveal className="mt-4 rounded-xl bg-card p-3">
          <div className="grid gap-6 rounded-lg bg-brand-ink p-6 text-white md:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] md:items-end lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
            <div>
              <span className="grid size-11 place-items-center rounded-md bg-card">
                <FrontEndIcon aria-hidden="true" className="size-5.5 text-brand-ink" />
              </span>
              <h3 className="mt-6 text-title">{services.build.title}</h3>
              <p className="mt-2 max-w-xl text-small leading-normal text-white/70">
                {services.build.body}
              </p>
            </div>
            <pre
              aria-hidden="true"
              className="overflow-x-auto rounded-md bg-white/5 p-5 font-mono text-small leading-relaxed text-white/75"
            >
              <span className="text-white/55">
                {"// the same card, from the row above"}
              </span>
              {"\n"}
              <span className="text-brand-lime">{"<ServiceCard"}</span>
              {'\n  icon="grid"\n  title="Product Design"\n  tone="light"\n'}
              <span className="text-brand-lime">{"/>"}</span>
            </pre>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="about-process" className={cn(column, section)}>
        <Reveal>
          <h2 id="about-process" className="text-center text-subheading">
            {process.title}
          </h2>
        </Reveal>
        {/* A zigzag down the centre line: steps alternate right and left, the icon on the line. */}
        <StaggerList as="ol" className="mx-auto mt-12 flex max-w-xl flex-col gap-4">
          {process.items.map((item, index) => {
            const Icon = item.icon;
            const right = index % 2 === 0;
            return (
              <StaggerItem
                key={item.title}
                className={cn("relative md:w-1/2", right ? "md:self-end" : "md:self-start")}
              >
                <div
                  className={cn(
                    "rounded-xl bg-card py-6 pr-6 pl-18",
                    right ? "md:pl-10" : "md:pr-10 md:pl-6 md:text-right",
                  )}
                >
                  <h3 className="text-title">
                    <span className="sr-only">Step {index + 1}: </span>
                    {item.title}
                  </h3>
                  <p className="mt-2 text-small leading-normal text-muted-foreground">
                    {item.body}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-1/2 left-4 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-brand-ink text-brand-lime",
                    right
                      ? "md:left-0 md:-translate-x-1/2"
                      : "md:right-0 md:left-auto md:translate-x-1/2",
                  )}
                >
                  <Icon className="size-5" />
                </span>
              </StaggerItem>
            );
          })}
        </StaggerList>
      </section>

      <section
        aria-labelledby="about-experience"
        data-header-ink
        className={cn(
          section,
          "mx-auto w-[calc(100%-2rem)] rounded-xl bg-brand-ink px-6 py-12 text-white md:w-[calc(100%-4rem)] md:px-12 md:py-14 lg:px-16",
        )}
      >
        <AboutExperience />
      </section>

      <section aria-labelledby="about-tools" className={cn(column, section)}>
        <Reveal>
          <h2 id="about-tools" className="text-center text-subheading">
            {tools.title}
          </h2>
        </Reveal>
        <div className="mt-12 flex flex-col">
          {tools.groups.map((group, index) => {
            const tone = layers[index % layers.length];
            return (
              <Reveal
                key={group.title}
                delay={index * 0.1}
                className={cn(
                  "rounded-xl px-6 pt-8 pb-10 md:grid md:grid-cols-[12rem_minmax(0,1fr)] md:items-center md:gap-6 md:px-8",
                  index > 0 && "-mt-5 pt-12",
                  tone.layer,
                )}
              >
                <div>
                  <h3 className="text-title">{group.title}</h3>
                  <p className={cn("mt-1 text-caption", tone.count)}>
                    {group.items.length} tools
                  </p>
                </div>
                <StaggerList className="mt-5 flex flex-wrap gap-2 md:mt-0">
                  {group.items.map((tool) => (
                    <ToolChip key={tool.name} tool={tool} tone={tone} />
                  ))}
                </StaggerList>
              </Reveal>
            );
          })}
        </div>
      </section>
    </PageTransition>
  );
}
