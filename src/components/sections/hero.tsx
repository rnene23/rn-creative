import { hero } from "@/content/home";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PillLink } from "@/components/ui/pill-link";
import { CompareSlider } from "@/components/sections/compare-slider";
import { Drift } from "@/components/motion/drift";
import { HeroHorizon } from "@/components/motion/hero-horizon";
import { HeroMotion } from "@/components/motion/hero-motion";

/** Italic word on a lime block, sized to the line box (about 96px at 80px). */
function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <em data-hero-highlight data-inspect="Highlight · lime block" className="relative mx-[0.04em] inline-block bg-brand-lime px-[0.35em] leading-[1.2]">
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
        <HeroText />

        {/* The horizon sits just under the buttons: the grid floor runs from it behind the slider. */}
        <div className="relative">
          <HeroHorizon />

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
        </div>
      </HeroMotion>
    </section>
  );
}
