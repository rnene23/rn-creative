import { hero } from "@/content/home";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PillLink } from "@/components/ui/pill-link";
import { CompareSlider } from "@/components/sections/compare-slider";
import { Drift } from "@/components/motion/drift";
import { HeroMotion } from "@/components/motion/hero-motion";
import { HeroParallax } from "@/components/motion/hero-parallax";


/**
 * Italic word on a lime block, 1.2em tall (116px at 96px, as measured).
 * The block is its own layer behind the word, so the highlight parallax can
 * slip it out of register (motion/hero-parallax.tsx). Ink text: lime is only
 * ever a background.
 */
function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <em data-hero-highlight data-inspect="Highlight · lime block" className="keep-light relative isolate mx-[0.1em] inline-block px-[0.35em] leading-[1.15] text-brand-ink">
      {/* 1.2em tall, a little taller than the 1.15 line, as in the design. */}
      <span data-hero-block aria-hidden="true" className="absolute inset-x-0 -inset-y-[0.025em] -z-10 bg-brand-lime" />
      {children}
    </em>
  );
}

/**
 * "that work." in outline (Home.jpg, 2026-12-28 03:14), as if it were still being
 * drawn in a design tool: each t has an anchor point where its crossbar meets
 * the stem (decorative). The pen-tool cursor on the "k" was removed on request (2026-12-28).
 */
function OutlineTail({ text }: { text: string }) {
  return (
    <span className="relative inline-block text-outline">
      {Array.from(text).map((char, index) =>
        char === "t" ? (
          <span key={index} className="relative">
            {char}
            <span aria-hidden="true" className="absolute top-[0.443em] left-[0.113em] h-[0.106em] w-[0.111em] border border-brand-ink" />
          </span>
        ) : (
          char
        ),
      )}
    </span>
  );
}

/** Headline, intro and buttons, in ink on the Frost band (2027-01-02; white on the dark band before). The headline, highlights and intro show in Inspect mode (motion/inspect-overlay.tsx); the buttons do not (removed 2026-12-27). */
function HeroText() {
  const { title } = hero;

  return (
    <div data-hero-lift-text className="band-column pt-16 pb-10 text-center md:py-16">
      <h1 id="hero-title" data-hero-title data-hero-reveal data-inspect="Heading" className="relative text-display text-brand-ink">
        <span className="md:block">
          {title.lead} <Highlight>{title.highlightOne}</Highlight>
        </span>{" "}
        <span className="md:block">
          <Highlight>{title.highlightTwo}</Highlight> <OutlineTail text={title.tail} />
        </span>
      </h1>

      <p data-hero-item data-hero-reveal data-inspect="Body" className="relative mx-auto mt-5 max-w-[50rem] text-body text-muted-foreground">
        {hero.intro}
      </p>

      <div data-hero-item data-hero-reveal className="relative mt-12 flex flex-wrap items-center justify-center gap-4 md:mt-17">
        <PillLink href={hero.secondaryCta.href} tone="white" size="lg">
          {hero.secondaryCta.label}
        </PillLink>
        <ArrowLink href={hero.primaryCta.href} size="lg">
          {hero.primaryCta.label}
        </ArrowLink>
      </div>
    </div>
  );
}

/**
 * Frost site (2027-01-02): the band is a rounded dash-frame window, 8 to 12px in from the page's edges, as the
 * dashboard's frame, with a faint frost-grid; the slider sits on a white card with the frame shadow. As in home.jpg
 * (redesign 2026-12-27 23:36), the band runs from behind the header, past the buttons and 152px into the slider frame
 * (--hero-overlap, less on small screens), and its grid has 6 rows that divide it evenly. From md up the band fits
 * the screen's height (2027-01-02): its bottom edge sits 12px above the window's bottom, as its sides do, so the slider
 * peeks in by --hero-overlap, and the text is centred in the space above it. Capped at 70rem so very tall screens do
 * not get an empty band; on short screens the content sets the height, as before.
 */
export function Hero() {
  return (
    <section
      id="intro"
      aria-labelledby="hero-title"
      data-inspect-scope
      className="relative isolate scroll-mt-28 [--hero-overlap:clamp(4rem,18vw,9.5rem)]"
    >
      <HeroMotion>
        <HeroParallax>
          <div className="relative pb-[calc(2.5rem+var(--hero-overlap))] md:flex md:min-h-[min(calc(100svh-var(--spacing-header)-0.75rem),70rem)] md:flex-col md:justify-center">
            {/* The band starts at the top of the page (the header's 24 or 32px margin plus its 60px), so it also fills the space behind the header. */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-2 -top-[calc(var(--spacing-header)-0.5rem)] bottom-0 -z-10 overflow-hidden rounded-frame bg-dash-frame sm:inset-x-3 sm:-top-[calc(var(--spacing-header)-0.75rem)]">
              {/* Decorative grid: 175px columns, 6 rows. The wrapper reaches 24px past the band and drifts with
                  the cursor (HeroParallax); the grid itself drifts as the hero scrolls away (HeroMotion). */}
              <div data-hero-grid-drift className="absolute -inset-x-6 -top-6 -bottom-6">
                <div data-hero-grid className="frost-grid absolute inset-0 [--grid-bleed:1.5rem] [--grid-rows:6]" />
              </div>
            </div>

            <HeroText />
          </div>

          {/* Parallax lift (option D, 2026-12-30): on scroll this column rises faster than the text and its shadow blooms (HeroMotion). */}
          <div data-hero-lift-frame className="relative mx-auto -mt-(--hero-overlap) w-[calc(100%-2rem)] max-w-content text-center">
            <div aria-hidden="true" data-hero-lift-shadow className="pointer-events-none absolute inset-0 rounded-frame opacity-0 shadow-soft-lg" />
            <figure data-hero-item data-hero-reveal className="relative">
              {/* Cursor drift (subtle): the frame drifts with the mouse and the screens drift less, so they seem to sit deeper. */}
              <Drift>
                <div data-depth="1" className="rounded-frame bg-white p-2 shadow-dash-frame">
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
            </figure>
          </div>
        </HeroParallax>
      </HeroMotion>
    </section>
  );
}
