import Image from "next/image";
import { contactCta } from "@/content/home";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PillLink } from "@/components/ui/pill-link";
import { LogoMark } from "@/components/layout/logo-mark";
import { ContactScene } from "@/components/motion/scroll-scenes";

// Focus ring that shows on the ink panel.
const darkFocus = "focus-visible:ring-white focus-visible:ring-offset-brand-ink";

export function ContactCta() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mt-28 scroll-mt-28 lg:pt-34">
      <ContactScene className="relative mx-auto w-[calc(100%-2rem)] max-w-content">
        {/* Decoration (home.jpg, 2026-12-27): a quiet raised-ink R sits in the
            panel from its top edge, the portrait stands in front of it with the
            head rising about 73px above the panel, and both are clipped at the
            panel's bottom. Offsets are measured from the design; the portrait
            keeps its place inside the R's box. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden [clip-path:inset(-14rem_0_0_0_round_0_0_1rem_1rem)] lg:block"
        >
          <div className="absolute top-0 left-[53.4%] aspect-[307/306] w-[38%] max-w-[426px]">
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
                    className="absolute top-[-17.3%] left-[-17.5%] h-auto w-[128.4%] max-w-none"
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

        <div className="flex min-h-[410px] items-center rounded-lg bg-brand-ink px-6 py-14 sm:px-10 md:px-15">
          <div className="relative max-w-[25rem]">
            <h2 id="contact-title" data-scene-item className="text-heading text-white">
              {contactCta.title}
            </h2>
            <p data-scene-item className="mt-5 text-small text-white/80">{contactCta.body}</p>
            <div data-scene-item className="mt-7 flex flex-wrap gap-4">
              <PillLink href={contactCta.resume.href} size="md" className={darkFocus}>
                {contactCta.resume.label}
              </PillLink>
              <ArrowLink href={contactCta.primary.href} size="md" arrow="inline" className={darkFocus}>
                {contactCta.primary.label}
              </ArrowLink>
            </div>
          </div>
        </div>
      </ContactScene>
    </section>
  );
}
