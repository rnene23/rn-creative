import { hero } from "@/content/home";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PillLink } from "@/components/ui/pill-link";
import { CompareSlider } from "@/components/sections/compare-slider";
import { Drift } from "@/components/motion/drift";
import { HeroMotion } from "@/components/motion/hero-motion";
import { HeroParallax } from "@/components/motion/hero-parallax";

// Focus ring that shows on the dark band.
const inkFocus = "focus-visible:ring-white focus-visible:ring-offset-ink-band";

/**
 * Italic word on a lime block, sized to the line box (about 96px at 80px).
 * The block is its own layer behind the word, so the highlight parallax can
 * slip it out of register (motion/hero-parallax.tsx). Ink text: lime is only
 * ever a background.
 */
function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <em data-hero-highlight data-inspect="Highlight · lime block" className="relative isolate mx-[0.04em] inline-block px-[0.35em] leading-[1.2] text-brand-ink">
      <span data-hero-block aria-hidden="true" className="absolute inset-0 -z-10 bg-brand-lime" />
      {children}
    </em>
  );
}

/** Headline, intro and buttons, in white on the dark band. The headline, highlights and intro show in Inspect mode (motion/inspect-overlay.tsx); the buttons do not (removed 2026-12-27). */
function HeroText() {
  const { title } = hero;

  return (
    <div className="mx-auto w-[calc(100%-2rem)] max-w-content pt-16 pb-10 text-center md:pt-28">
      <h1 id="hero-title" data-hero-title data-hero-reveal data-inspect="Heading" className="relative text-display text-white">
        <span className="md:block">
          {title.lead} <Highlight>{title.highlightOne}</Highlight>
        </span>{" "}
        <span className="md:block">
          <Highlight>{title.highlightTwo}</Highlight> {title.tail}
        </span>
      </h1>

      <p data-hero-item data-hero-reveal data-inspect="Body" className="relative mx-auto mt-10 max-w-[50rem] text-body text-white/85">
        {hero.intro}
      </p>

      <div data-hero-item data-hero-reveal className="relative mt-12 flex flex-wrap items-center justify-center gap-4">
        <PillLink href={hero.secondaryCta.href} size="lg" className={inkFocus}>
          {hero.secondaryCta.label}
        </PillLink>
        <ArrowLink href={hero.primaryCta.href} size="lg" className={inkFocus}>
          {hero.primaryCta.label}
        </ArrowLink>
      </div>
    </div>
  );
}

/**
 * Dark hero (home.jpg, 2026-12-27). An ink band runs from the top of the page,
 * behind the header, down past the buttons and 200px into the slider frame
 * (--hero-overlap, less on small screens). The header turns dark while it is
 * over the band (data-header-ink, layout/header-bar.tsx).
 */
export function Hero() {
  return (
    <section
      id="intro"
      aria-labelledby="hero-title"
      data-inspect-scope
      className="relative isolate scroll-mt-28 [--hero-overlap:clamp(4rem,18vw,12.5rem)]"
    >
      <HeroMotion>
        <HeroParallax>
          <div className="relative pb-[calc(2.5rem+var(--hero-overlap))] md:pb-[calc(4rem+var(--hero-overlap))]">
            {/* The band starts 160px above the hero, so it also fills the space behind the header. */}
            <div aria-hidden="true" data-header-ink className="pointer-events-none absolute inset-x-0 -top-40 bottom-0 -z-10 overflow-hidden bg-ink-band">
              {/* Decorative grid: 1px lines every 194px. The wrapper drifts with the cursor (HeroParallax);
                  the grid itself drifts as the hero scrolls away (HeroMotion). */}
              <div data-hero-grid-drift className="absolute -inset-x-6 -top-6 -bottom-6">
                <div
                  data-hero-grid
                  className="absolute inset-0 bg-[linear-gradient(to_right,var(--ink-raised)_1px,transparent_1px),linear-gradient(to_bottom,var(--ink-raised)_1px,transparent_1px)] bg-[size:194px_194px] bg-[position:center_top]"
                />
              </div>
            </div>

            <HeroText />
          </div>

          <div className="mx-auto -mt-(--hero-overlap) w-[calc(100%-2rem)] max-w-content text-center">
            <figure data-hero-item data-hero-reveal>
              {/* Inspect mode selects the slider frame. */}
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
