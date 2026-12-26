import { ArrowRight } from "lucide-react";
import { hero } from "@/content/home";
import { cn } from "@/lib/utils";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PillLink } from "@/components/ui/pill-link";
import { CompareSlider } from "@/components/sections/compare-slider";
import { Drift } from "@/components/motion/drift";
import { HeroMotion } from "@/components/motion/hero-motion";
import { HeroLens } from "@/components/motion/hero-lens";

/** Small lime label naming the style of a part, shown only in the spec copy. */
function SpecLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute -top-5 left-0 font-sans text-caption font-medium tracking-normal whitespace-nowrap text-brand-lime not-italic [-webkit-text-stroke:0]">
      {children}
    </span>
  );
}

/** Italic word on a lime block, sized to the line box (about 96px at 80px). */
function Highlight({ children, spec, label }: { children: React.ReactNode; spec?: boolean; label?: string }) {
  return (
    <em
      data-hero-highlight={spec ? undefined : true}
      className={cn(
        "relative mx-[0.04em] inline-block px-[0.35em] leading-[1.2]",
        spec ? "outline-1 outline-brand-lime outline-dashed" : "bg-brand-lime",
      )}
    >
      {children}
      {spec && label ? <SpecLabel>{label}</SpecLabel> : null}
    </em>
  );
}

/**
 * Headline, intro and buttons. spec draws the same layout as a construction
 * drawing (outlined type, dashed boxes, style labels) for the fidelity lens;
 * it is decorative, so it has no links and no GSAP intro markers.
 */
function HeroText({ spec = false }: { spec?: boolean }) {
  const { title } = hero;
  const intro = spec ? {} : { "data-hero-item": true, "data-hero-reveal": true };
  const dashed = "outline-1 outline-brand-lime outline-dashed";
  // Colours as arbitrary properties: cn would treat text-white or text-transparent
  // as the same group as the text-display and text-body sizes, and drop the size.
  const white = "[color:var(--color-white)]";

  return (
    <div className="mx-auto w-[calc(100%-2rem)] max-w-content pt-16 pb-10 text-center md:pt-28">
      <h1
        id={spec ? undefined : "hero-title"}
        {...(spec ? {} : { "data-hero-title": true, "data-hero-reveal": true })}
        className={cn(
          "relative text-display",
          spec && "[color:transparent] [-webkit-text-stroke:1px_var(--color-white)]",
        )}
      >
        {spec ? <SpecLabel>Display · Google Sans 700</SpecLabel> : null}
        <span className="md:block">
          {title.lead}{" "}
          <Highlight spec={spec} label="Highlight · lime block, 0.35em padding">
            {title.highlightOne}
          </Highlight>
        </span>{" "}
        <span className="md:block">
          <Highlight spec={spec}>{title.highlightTwo}</Highlight> {title.tail}
        </span>
      </h1>

      <p
        {...intro}
        className={cn(
          "relative mx-auto mt-10 max-w-[50rem] text-body",
          spec ? `${white} ${dashed}` : "text-muted-foreground",
        )}
      >
        {spec ? <SpecLabel>Body · Inter 16 / 24</SpecLabel> : null}
        {hero.intro}
      </p>

      <div {...intro} className="relative mt-12 flex flex-wrap items-center justify-center gap-4">
        {spec ? (
          <>
            <SpecLabel>Buttons · 48px pills, gap 16</SpecLabel>
            <span
              className={`inline-flex h-12 items-center rounded-full px-8 text-small font-semibold text-white ${dashed}`}
            >
              {hero.secondaryCta.label}
            </span>
            <span
              className={`inline-flex h-12 items-center gap-3 rounded-full pr-2 pl-6 text-small font-semibold text-white ${dashed}`}
            >
              {hero.primaryCta.label}
              <span className={`grid size-8 place-items-center rounded-full ${dashed}`}>
                <ArrowRight className="size-4" />
              </span>
            </span>
          </>
        ) : (
          <>
            <PillLink href={hero.secondaryCta.href} size="lg">
              {hero.secondaryCta.label}
            </PillLink>
            <ArrowLink href={hero.primaryCta.href} size="lg">
              {hero.primaryCta.label}
            </ArrowLink>
          </>
        )}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="intro" aria-labelledby="hero-title" className="relative scroll-mt-28">
      <HeroMotion>
        {/* Decorative grid: 1px lines every 194px, fading out below the buttons. */}
        <div
          aria-hidden="true"
          data-hero-grid
          className="pointer-events-none absolute inset-x-0 -top-40 -z-10 h-[52rem] bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:194px_194px] bg-[position:center_top] [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
        />

        {/* Fidelity lens over the text: the cursor reveals the spec underneath. */}
        <HeroLens spec={<HeroText spec />}>
          <HeroText />
        </HeroLens>

        <div className="mx-auto w-[calc(100%-2rem)] max-w-content text-center">
          <figure data-hero-item data-hero-reveal className="mt-10 md:mt-16">
            {/* Cursor drift (subtle): the frame drifts with the mouse and the screens drift less, so they seem to sit deeper. */}
            <Drift>
              <div data-depth="1" className="rounded-lg bg-card p-2 sm:p-4">
                <div data-depth="-0.5">
                  <CompareSlider
                    label={hero.compare.label}
                    width={hero.compare.width}
                    height={hero.compare.height}
                    before={hero.compare.before}
                    after={hero.compare.after}
                    preload
                    introSweep
                  />
                </div>
              </div>
            </Drift>
            <figcaption className="mt-6 text-caption text-subtle-foreground">{hero.compare.caption}</figcaption>
          </figure>
        </div>
      </HeroMotion>
    </section>
  );
}
