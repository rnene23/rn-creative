import type { Metadata } from "next";
import Image from "next/image";
import { about } from "@/content/about";
import { contactCta, type IconItem } from "@/content/home";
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

/** White on the left, ink on the right, meeting at the centre line. */
const seam =
  "bg-card md:bg-[linear-gradient(90deg,var(--color-card)_50%,var(--color-brand-ink)_50%)]";
const halves = "grid md:grid-cols-2";
const designHalf = "bg-card px-6 py-12 md:px-12 md:py-14";
const buildHalf = "bg-brand-ink px-6 py-12 text-white md:px-12 md:py-14";

type SeamTitle = { design: string; build: string; label: string };

/**
 * The white half of a heading split across the seam ("What I | do"). The
 * ink half is SeamHeadingEnd. Below md the whole heading shows here.
 */
function SeamHeading({ id, title }: { id: string; title: SeamTitle }) {
  return (
    <Reveal>
      <h2
        id={id}
        aria-label={title.label}
        className="text-subheading md:text-right"
      >
        {title.design}
        <span className="md:hidden">
          {title.label.slice(title.design.length)}
        </span>
      </h2>
    </Reveal>
  );
}

function SeamHeadingEnd({ children }: { children: string }) {
  return (
    <Reveal className="max-md:hidden">
      <p aria-hidden="true" className="font-heading text-subheading">
        {children}
      </p>
    </Reveal>
  );
}

function Service({ item, onInk = false }: { item: IconItem; onInk?: boolean }) {
  const Icon = item.icon;
  return (
    <StaggerItem className="flex gap-4">
      <span
        className={cn(
          "grid size-12 shrink-0 place-items-center rounded-md",
          onInk ? "bg-brand-lime" : "bg-brand-ink",
        )}
      >
        <Icon
          aria-hidden="true"
          className={cn(
            "size-5.5",
            onInk ? "text-brand-ink" : "text-brand-lime",
          )}
        />
      </span>
      <div>
        <h3 className="text-title">{item.title}</h3>
        <p
          className={cn(
            "mt-2 text-small leading-normal",
            onInk ? "text-white/70" : "text-muted-foreground",
          )}
        >
          {item.body}
        </p>
      </div>
    </StaggerItem>
  );
}

function Chip({
  children,
  onInk = false,
}: {
  children: string;
  onInk?: boolean;
}) {
  return (
    <StaggerItem>
      <span
        className={cn(
          "smooth-chip inline-flex h-10 items-center rounded-full border px-4 text-small",
          onInk ? "border-white/25" : "border-border",
        )}
      >
        {children}
      </span>
    </StaggerItem>
  );
}

/**
 * About, option D "Two halves" (chosen 2026-12-27 from public/images/About.jpg):
 * the wireframe's centre line splits the whole page. The designer is on the
 * white half, the developer on the ink half; the portrait stands on the seam,
 * grey on one side and in colour on the other. Below md the halves stack.
 */
export default function AboutPage() {
  const portrait = contactCta.portrait;
  const { title, bio, services, process, experience, tools } = about;
  const step = (index: number) => String(index + 1).padStart(2, "0");

  return (
    <PageTransition>
      <div className="mx-auto mt-8 w-[calc(100%-2rem)] max-w-content overflow-hidden rounded-xl">
        <section aria-labelledby="about-title">
          <PageIntro>
            <div
              className={cn(halves, "text-eyebrow uppercase max-md:hidden")}
              aria-hidden="true"
            >
              <p
                data-intro-item
                data-intro-reveal
                className="bg-card px-6 pt-18 pb-8 text-right text-subtle-foreground"
              >
                {about.sides.design}
              </p>
              <p
                data-intro-item
                data-intro-reveal
                className="bg-brand-ink px-6 pt-18 pb-8 text-brand-lime"
              >
                {about.sides.build}
              </p>
            </div>
            <h1
              id="about-title"
              data-intro-title
              data-intro-reveal
              className={cn(halves, "text-heading")}
            >
              <span className="bg-card px-6 pt-14 pb-4 md:pt-0 md:pb-0 md:text-right">
                {title.design}
              </span>{" "}
              <span className="bg-brand-ink px-6 pt-4 pb-2 text-white md:pt-0 md:pb-0">
                <em className="inline-block bg-brand-lime px-[0.3em] text-brand-ink">
                  {title.highlight}
                </em>{" "}
                {title.build}
              </span>
            </h1>
          </PageIntro>

          <div className="bg-[linear-gradient(90deg,var(--color-card)_50%,var(--color-brand-ink)_50%)] pt-10">
            {portrait ? (
              <SplitPortrait className="relative mx-auto aspect-[1319/1193] w-[90%] max-w-[35rem]">
                <div data-split-drift className="absolute inset-0">
                  <Image
                    data-split="build"
                    src={portrait.src}
                    width={portrait.width}
                    height={portrait.height}
                    alt="Randy Nene, arms crossed, in a black sweater"
                    priority
                    sizes="(min-width: 640px) 560px, 90vw"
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
                    sizes="(min-width: 640px) 560px, 90vw"
                    className="absolute inset-0 size-full contrast-105 grayscale [clip-path:inset(0_50%_0_0)]"
                  />
                </div>
              </SplitPortrait>
            ) : null}
          </div>

          <div className={halves}>
            <Reveal className={cn(designHalf, "border-t border-border")}>
              <p className="text-body leading-relaxed text-muted-foreground">
                {bio.design}
              </p>
            </Reveal>
            <Reveal
              className={cn(buildHalf, "border-t border-white/15")}
              delay={0.15}
            >
              <p className="text-body leading-relaxed text-white/75">
                {bio.build}
              </p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="about-services" className={halves}>
          <div className={cn(designHalf, "border-t border-border")}>
            <SeamHeading id="about-services" title={services.title} />
            <StaggerList className="mt-8 flex flex-col gap-7">
              {services.design.map((item) => (
                <Service key={item.title} item={item} />
              ))}
            </StaggerList>
          </div>
          <div className={cn(buildHalf, "border-t border-white/15")}>
            <SeamHeadingEnd>{services.title.build}</SeamHeadingEnd>
            <StaggerList className="flex flex-col gap-7 md:mt-8">
              {services.build.map((item) => (
                <Service key={item.title} item={item} onInk />
              ))}
            </StaggerList>
            <Reveal className="mt-7">
              <pre
                aria-hidden="true"
                className="overflow-x-auto rounded-md bg-white/5 p-5 font-mono text-small leading-relaxed text-white/75"
              >
                <span className="text-white/55">
                  {"// the same card, from the left half"}
                </span>
                {"\n"}
                <span className="text-brand-lime">{"<ServiceCard"}</span>
                {'\n  icon="grid"\n  title="Product Design"\n  tone="light"\n'}
                <span className="text-brand-lime">{"/>"}</span>
              </pre>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="about-process" className={halves}>
          <div className={cn(designHalf, "border-t border-border")}>
            <SeamHeading id="about-process" title={process.title} />
            <StaggerList
              as="ol"
              className="mt-8 flex flex-col gap-6 md:text-right"
            >
              {process.design.map((item, index) => (
                <StaggerItem key={item.title}>
                  <h3 className="text-title">
                    {item.title}{" "}
                    <span className="text-small font-medium text-subtle-foreground">
                      {step(index)}
                    </span>
                  </h3>
                  <p className="mt-2 text-small leading-normal text-muted-foreground">
                    {item.body}
                  </p>
                </StaggerItem>
              ))}
            </StaggerList>
          </div>
          <div
            className={cn(buildHalf, "flex flex-col border-t border-white/15")}
          >
            <SeamHeadingEnd>{process.title.build}</SeamHeadingEnd>
            <StaggerList as="ol" className="flex flex-col gap-6 md:mt-8">
              {process.build.map((item, index) => (
                <StaggerItem key={item.title}>
                  <h3 className="text-title">
                    <span className="text-small font-medium text-white/60">
                      {step(process.design.length + index)}
                    </span>{" "}
                    {item.title}
                  </h3>
                  <p className="mt-2 text-small leading-normal text-white/70">
                    {item.body}
                  </p>
                </StaggerItem>
              ))}
            </StaggerList>
            <Reveal className="mt-8 md:mt-auto">
              <p className="rounded-md border border-brand-lime p-5 text-body">
                {process.note}
              </p>
            </Reveal>
          </div>
        </section>

        <section
          aria-labelledby="about-experience"
          className={cn(
            seam,
            "border-t border-border pt-12 pb-14 md:pt-14 md:pb-16",
          )}
        >
          <div className={cn(halves, "mb-8 md:mb-10")}>
            <div className="px-6 md:px-0">
              <SeamHeading id="about-experience" title={experience.title} />
            </div>
            <div className="text-white max-md:hidden">
              <SeamHeadingEnd>{experience.title.build}</SeamHeadingEnd>
            </div>
          </div>
          <AboutExperience />
        </section>

        <section aria-labelledby="about-tools" className={seam}>
          <div className={halves}>
            <div
              className={cn(
                designHalf,
                "border-t border-border pb-8 md:flex md:flex-col md:items-end md:pb-8",
              )}
            >
              <Reveal>
                <h2 id="about-tools" className="text-subheading">
                  {tools.design.title}
                </h2>
              </Reveal>
              <StaggerList className="mt-6 flex flex-wrap gap-2 md:justify-end">
                {tools.design.items.map((tool) => (
                  <Chip key={tool}>{tool}</Chip>
                ))}
              </StaggerList>
            </div>
            <div
              className={cn(buildHalf, "border-t border-white/15 pb-8 md:pb-8")}
            >
              <Reveal>
                <h2 className="text-subheading">{tools.build.title}</h2>
              </Reveal>
              <StaggerList className="mt-6 flex flex-wrap gap-2">
                {tools.build.items.map((tool) => (
                  <Chip key={tool} onInk>
                    {tool}
                  </Chip>
                ))}
              </StaggerList>
            </div>
          </div>
          <div className="bg-card px-6 pt-6 pb-14 md:bg-transparent md:pt-4">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <h2 className="inline-flex h-10 items-center rounded-full bg-background px-4 font-sans text-small font-semibold">
                {tools.other.title}
              </h2>
              <StaggerList className="flex flex-wrap items-center justify-center gap-2 text-small">
                {tools.other.items.map((tool) => (
                  <StaggerItem
                    key={tool}
                    className="inline-flex h-10 items-center rounded-full bg-background px-4"
                  >
                    {tool}
                  </StaggerItem>
                ))}
              </StaggerList>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
