import Image from "next/image";
import { contactCta } from "@/content/home";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PillLink } from "@/components/ui/pill-link";
import { LogoMark } from "@/components/layout/logo-mark";
import { ContactScene } from "@/components/motion/scroll-scenes";
import { GhostType } from "@/components/motion/ghost-type";

// Focus ring that shows on the ink panel.
const darkFocus = "focus-visible:ring-white focus-visible:ring-offset-brand-ink";

export function ContactCta() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mt-28 scroll-mt-28 pt-24 lg:pt-39">
      <ContactScene className="relative mx-auto w-[calc(100%-2rem)] max-w-content">
        {/* Decoration (redesign, 2026-12-27 23:36): a quiet grey R (445px wide)
            sits in the panel from its top edge, the portrait stands in front of it
            with the head rising about 74px above the panel, and both are clipped
            at the panel's bottom. Offsets are measured from the design; the
            portrait keeps its place inside the R's box. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden [clip-path:inset(-14rem_0_0_0_round_0_0_1.25rem_1.25rem)] lg:block"
        >
          <div className="absolute top-0 left-[52.7%] aspect-[307/306] w-[39.7%] max-w-[445px]">
            {contactCta.portrait ? (
              <>
                <div data-scene-back className="absolute inset-0">
                  <LogoMark shaded tone="ink" className="w-full" />
                </div>
                <div data-scene-portrait className="absolute inset-0">
                  <Image
                    src={contactCta.portrait.src}
                    width={contactCta.portrait.width}
                    height={contactCta.portrait.height}
                    alt=""
                    sizes="(min-width: 1152px) 545px, 49vw"
                    className="absolute top-[-17.3%] left-[-21.5%] h-auto w-[128.4%] max-w-none"
                  />
                </div>
              </>
            ) : (
              <>
                <LogoMark shaded tone="ink" className="absolute inset-0 w-full" />
                <span className="absolute top-1/2 left-1/4 -translate-y-1/2 rounded-full bg-brand-ink px-3 py-1.5 text-caption text-white">
                  Portrait needed
                </span>
              </>
            )}
          </div>
        </div>

                {/* The title starts above the panel: "Have a" in ink on the page, "project in mind?" in lime on the panel. */}
        <div className="rounded-2xl bg-brand-ink px-6 pt-2 pb-12 sm:px-8 lg:min-h-[426px]">
          <div className="relative max-w-[30rem]">
            <h2 id="contact-title" data-scene-item className="relative text-section leading-[1.25]">
              {/* Types in as one line across both parts: ink on the page, then lime on the panel. */}
              <GhostType
                delay={0.6}
                text={[
                  { text: contactCta.title.lead, className: "absolute bottom-full left-0 mb-8 whitespace-nowrap text-foreground" },
                  { text: contactCta.title.rest, className: "text-brand-lime" },
                ]}
              />
            </h2>
            <p data-scene-item className="mt-2.5 max-w-[27rem] text-small text-white/90">{contactCta.body}</p>
            <div data-scene-item className="mt-9 flex flex-wrap gap-4">
              <PillLink href={contactCta.resume.href} size="lg" className={darkFocus}>
                {contactCta.resume.label}
              </PillLink>
              <ArrowLink href={contactCta.primary.href} size="lg" className={darkFocus}>
                {contactCta.primary.label}
              </ArrowLink>
            </div>
          </div>
        </div>
      </ContactScene>
    </section>
  );
}
