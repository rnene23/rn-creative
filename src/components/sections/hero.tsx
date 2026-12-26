import { hero } from "@/content/home";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PillLink } from "@/components/ui/pill-link";
import { CompareSlider } from "@/components/sections/compare-slider";
import { Drift } from "@/components/motion/drift";
import { HeroMotion } from "@/components/motion/hero-motion";
import { HeroParallax } from "@/components/motion/hero-parallax";

/**
 * Italic word on a lime block, sized to the line box (about 96px at 80px).
 * The block is its own layer behind the word, so the highlight parallax can
 * slip it out of register (motion/hero-parallax.tsx).
 */
function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <em data-hero-highlight data-inspect="Highlight · lime block" className="relative isolate mx-[0.04em] inline-block px-[0.35em] leading-[1.2]">
      <span data-hero-block aria-hidden="true" className="absolute inset-0 -z-10 bg-brand-lime" />
      {children}
    </em>
  );
}

/** Headline, intro and buttons. Parts marked data-inspect show in Inspect mode (motion/inspect-overlay.tsx). */
function HeroText() {
  const { title } = hero;

  return (
    <div className="mx-auto w-[calc(100%-2rem)] max-w-content pt-16 pb-10 text-center md:pt-28">
      <h1 id="hero-title" data-hero-title data-hero-reveal data-inspect="Heading" className="relative text-display">
        <span className="md:block">
          {title.lead} <Highlight>{title.highlightOne}</Highlight>
        </span>{" "}
        <span className="md:block">
          <Highlight>{title.highlightTwo}</Highlight> {title.tail}
        </span>
      </h1>

      <p data-hero-item data-hero-reveal data-inspect="Body" className="relative mx-auto mt-10 max-w-[50rem] text-body text-muted-foreground">
        {hero.intro}
      </p>

      <div data-hero-item data-hero-reveal className="relative mt-12 flex flex-wrap items-center justify-center gap-4">
        <PillLink href={hero.secondaryCta.href} size="lg" data-inspect="Secondary button">
          {hero.secondaryCta.label}
        </PillLink>
        <ArrowLink href={hero.primaryCta.href} size="lg" data-inspect="Primary button">
          {hero.primaryCta.label}
        </ArrowLink>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="intro" aria-labelledby="hero-title" data-inspect-scope className="relative isolate scroll-mt-28">
      <HeroMotion>
        <HeroParallax>
          {/* Decorative grid: 1px lines every 194px, fading out below the buttons. The wrapper drifts with
              the cursor (HeroParallax); the grid itself drifts as the hero scrolls away (HeroMotion). */}
          <div aria-hidden="true" data-hero-grid-drift className="pointer-events-none absolute inset-x-0 -top-40 -z-10 h-[52rem]">
            <div
              data-hero-grid
              className="absolute -inset-x-6 inset-y-0 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:194px_194px] bg-[position:center_top] [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
            />
          </div>

          <HeroText />

          <div className="mx-auto w-[calc(100%-2rem)] max-w-content text-center">
            <figure data-hero-item data-hero-reveal className="pt-10 md:pt-16">
              {/* Inspect mode selects the slider frame, not the padding above it. */}
              {/* Cursor drift (subtle): the frame drifts with the mouse and the screens drift less, so they seem to sit deeper. */}
              <Drift>
                <div data-depth="1" data-inspect="Compare slider · low vs high fidelity" data-inspect-plain className="rounded-lg bg-card p-2 sm:p-4">
                  <div data-depth="-0.5">
                    <CompareSlider
                      label={hero.compare.label}
                      width={hero.compare.width}
                      height={hero.compare.height}
                      before={hero.compare.before}
                      after={hero.compare.after}
                      notes={hero.compare.notes}
                      preload
                      introSweep
                    />
                  </div>
                </div>
              </Drift>
              <figcaption className="mt-6 text-caption text-subtle-foreground">{hero.compare.caption}</figcaption>
            </figure>
          </div>
        </HeroParallax>
      </HeroMotion>
    </section>
  );
}
