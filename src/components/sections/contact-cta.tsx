import { contactCta } from "@/content/home";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PillLink } from "@/components/ui/pill-link";
import { ContactScene } from "@/components/motion/scroll-scenes";
import { GhostType } from "@/components/motion/ghost-type";
import { ProjectBrief } from "@/components/sections/project-brief";

/**
 * "Have a project in mind?" (Home.jpg and the form reference, 2026-12-28 16:09): one white card, 1120 x 434px at
 * 1920 wide. On the left, the title in ink, the copy and two buttons; on the right, 18px in from the card's edges, the
 * four-step brief on ink (400 x 400px). The light page grid behind it and the process cards is drawn by the home page (app/(site)/page.tsx).
 */
export function ContactCta() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mt-section scroll-mt-28">
      <ContactScene className="mx-auto w-[calc(100%-2rem)] max-w-content">
        <div className="grid gap-8 rounded-frame bg-white p-3 shadow-dash-card lg:grid-cols-[1fr_25rem] lg:gap-6">
          <div className="px-2 pt-6 pb-2 sm:px-4.5 lg:pt-12">
            {/* The 72px hero size, on two lines from lg up, as in the design. */}
            <h2 id="contact-title" data-scene-item className="font-heading text-hero leading-[1.1]">
              <GhostType
                delay={0.4}
                text={[
                  { text: contactCta.title.lead, className: "lg:block" },
                  { text: contactCta.title.rest },
                ]}
              />
            </h2>
            <p data-scene-item className="mt-6 max-w-[27rem] text-small text-muted-foreground">
              {contactCta.body}
            </p>
            <div data-scene-item className="mt-7 flex flex-wrap gap-4">
              <PillLink href={contactCta.resume.href} tone="outline-ink" size="lg">
                {contactCta.resume.label}
              </PillLink>
              <ArrowLink href={contactCta.primary.href} size="lg">
                {contactCta.primary.label}
              </ArrowLink>
            </div>
          </div>
          <div data-scene-item className="flex">
            <ProjectBrief className="min-h-100 flex-1" />
          </div>
        </div>
      </ContactScene>
    </section>
  );
}
