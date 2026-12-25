import { hero } from "@/content/home";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PillLink } from "@/components/ui/pill-link";
import { CompareSlider } from "@/components/sections/compare-slider";

/** Italic word on a lime block, sized to the line box (about 96px at 80px). */
function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <em className="mx-[0.04em] inline-block bg-brand-lime px-[0.35em] leading-[1.2]">
      {children}
    </em>
  );
}

export function Hero() {
  const { title } = hero;

  return (
    <section id="intro" aria-labelledby="hero-title" className="relative scroll-mt-28">
      {/* Decorative grid: 1px lines every 194px, fading out below the buttons. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 h-[52rem] bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:194px_194px] bg-[position:center_top] [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
      />

      <div className="mx-auto w-[calc(100%-2rem)] max-w-content pt-16 text-center md:pt-28">
        <h1 id="hero-title" className="text-display">
          <span className="md:block">
            {title.lead} <Highlight>{title.highlightOne}</Highlight>
          </span>{" "}
          <span className="md:block">
            <Highlight>{title.highlightTwo}</Highlight> {title.tail}
          </span>
        </h1>

        <p className="mx-auto mt-10 max-w-[50rem] text-body text-muted-foreground">
          {hero.intro}
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <PillLink href={hero.secondaryCta.href} size="lg">
            {hero.secondaryCta.label}
          </PillLink>
          <ArrowLink href={hero.primaryCta.href} size="lg">
            {hero.primaryCta.label}
          </ArrowLink>
        </div>

        <figure className="mt-20 md:mt-26">
          <div className="rounded-lg bg-card p-2 sm:p-4">
            <CompareSlider
              label={hero.compare.label}
              width={hero.compare.width}
              height={hero.compare.height}
              before={hero.compare.before}
              after={hero.compare.after}
              preload
            />
          </div>
          <figcaption className="mt-6 text-caption text-subtle-foreground">
            {hero.compare.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
