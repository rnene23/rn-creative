import { contactCta } from "@/content/home";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PillLink } from "@/components/ui/pill-link";
import { LogoMark } from "@/components/layout/logo-mark";

// Focus ring that shows on the ink panel.
const darkFocus = "focus-visible:ring-white focus-visible:ring-offset-brand-ink";

export function ContactCta() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mt-28 scroll-mt-28 md:pt-34">
      <div className="relative mx-auto w-[calc(100%-2rem)] max-w-content">
        {/* Decoration: the lime R rises 54px above the panel and is clipped at its bottom. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden [clip-path:inset(-14rem_0_0_0_round_0_0_1rem_1rem)] md:block"
        >
          <LogoMark shaded className="absolute -top-[54px] left-[49%] w-[43%] max-w-[483px]" />
          {contactCta.portrait ? null : (
            <span className="absolute top-1/2 left-[60%] -translate-y-1/2 rounded-full bg-brand-ink px-3 py-1.5 text-caption text-white">
              Portrait needed
            </span>
          )}
        </div>

        <div className="flex min-h-[410px] items-center rounded-lg bg-brand-ink px-6 py-14 sm:px-10 md:px-15">
          <div className="relative max-w-[25rem]">
            <h2 id="contact-title" className="text-heading text-white">
              {contactCta.title}
            </h2>
            <p className="mt-5 text-small text-white/80">{contactCta.body}</p>
            <div className="mt-7 flex flex-wrap gap-4">
              <PillLink href={contactCta.resume.href} size="md" className={darkFocus}>
                {contactCta.resume.label}
              </PillLink>
              <ArrowLink href={contactCta.primary.href} size="md" arrow="inline" className={darkFocus}>
                {contactCta.primary.label}
              </ArrowLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
