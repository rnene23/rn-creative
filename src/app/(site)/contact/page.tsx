import type { Metadata } from "next";
import { BriefcaseBusiness, Handshake, Mail, SendHorizontal, type LucideIcon } from "lucide-react";
import { contact } from "@/content/contact";
import { PageIntro } from "@/components/motion/page-intro";
import { PageTransition } from "@/components/motion/page-transition";
import { HoverCard, HoverTile, Reveal, StaggerItem, StaggerList } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { LocationCard } from "@/components/pages/location-map";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Randy Nene about freelance projects, creative collaborations and full-time design opportunities.",
};

/**
 * Contact, laid out as public/images/Contact.jpg (redesign, 2026-12-27 23:36), in the Frost look (2027-01-02): the
 * Work page's rounded dash-frame band (frost-grid) holds the centred 96px title and intro. Three white cards in a row (For employers, For
 * clients, Email) start 67px over the band's bottom edge; the location card
 * (details beside a zoomable map, option E of the map canvas) follows 24px below.
 * No form: sending one needs an email service, which is not approved, so
 * every action is a mailto link.
 */
export default function ContactPage() {
  const { location, employers, clients, email } = contact;
  return (
    <PageTransition>
      <div className="relative isolate">
        {/* Frost site (2027-01-02): the band is a rounded dash-frame window, reaching up behind the clear header. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-2 -top-[calc(var(--spacing-header)-0.5rem)] bottom-0 -z-10 overflow-hidden rounded-frame bg-dash-frame sm:inset-x-3 sm:-top-[calc(var(--spacing-header)-0.75rem)]">
          <div className="frost-grid absolute inset-0 [--grid-rows:4]" />
        </div>

        <PageIntro className="mx-auto w-[calc(100%-2rem)] max-w-content pt-16 pb-32 text-center md:pt-23.25 md:pb-45">
          <h1 id="contact-title" data-intro-title data-intro-reveal className="text-display text-brand-ink">
            <span className="md:block">
              Let&apos;s{" "}
              {/* A 1.2em block on a 1.15 line, as on the Work page. Ink text: lime is only ever a background. */}
              <em className="relative isolate ml-[0.15em] inline-block px-[0.35em] leading-[1.15] text-brand-ink">
                <span aria-hidden="true" className="absolute inset-x-0 -inset-y-[0.025em] -z-10 bg-brand-lime" />
                {/* Ink outline on the lime block (page redesign, 2026-12-28 16:09). */}
                <span className="text-outline">build something</span>
              </em>
            </span>{" "}
            <span className="md:block">that works</span>
          </h1>
          <p data-intro-item data-intro-reveal className="mx-auto mt-5 max-w-[42rem] text-body text-muted-foreground md:mt-1.5">
            {contact.intro.map((line, i) => (
              <span key={line} className="sm:block">
                {i > 0 && " "}
                {line}
              </span>
            ))}
          </p>
        </PageIntro>
      </div>

      {/* The light page grid behind the cards (page redesign, 2026-12-28 16:09). */}
      <div className="relative isolate">
      <div aria-hidden="true" className="page-grid pointer-events-none absolute inset-x-0 top-0 -bottom-25 -z-10" />
      <div className="mx-auto mb-10 w-[calc(100%-2rem)] max-w-content lg:mb-0">
        <StaggerList className="relative -mt-16.75 grid items-stretch gap-6 md:grid-cols-3">
          <StaggerItem>
            <ContactCard icon={Handshake} title={employers.title} body={employers.body}>
              <ArrowLink href={employers.cta.href} tone="ink">
                {employers.cta.label}
              </ArrowLink>
            </ContactCard>
          </StaggerItem>
          <StaggerItem>
            <ContactCard icon={BriefcaseBusiness} title={clients.title} body={clients.body}>
              <ArrowLink href={clients.cta.href} tone="ink">
                {clients.cta.label}
              </ArrowLink>
            </ContactCard>
          </StaggerItem>
          <StaggerItem>
            <ContactCard
              icon={Mail}
              title={email.title}
              body={
                <>
                  {email.body}
                  <a
                    href={email.href}
                    className="mt-2 block w-fit font-mono text-ui font-medium break-all text-foreground underline underline-offset-2 outline-none focus-visible:rounded-sm focus-visible:ring-3 focus-visible:ring-ring"
                  >
                    {email.address}
                  </a>
                </>
              }
            >
              <ArrowLink href={email.cta.href} icon={SendHorizontal}>
                {email.cta.label}
              </ArrowLink>
            </ContactCard>
          </StaggerItem>
        </StaggerList>

        <Reveal className="mt-6">
          <LocationCard {...location} />
        </Reveal>
      </div>
      </div>
    </PageTransition>
  );
}

type ContactCardProps = {
  icon: LucideIcon;
  title: string;
  body: React.ReactNode;
  children: React.ReactNode;
};

/** White card (Frost site, 2027-01-02: 20px corners, the dashboard card shadow, the icon on a grey 44px tile), title, copy and a button at the bottom; 20px padding. */
function ContactCard({ icon: Icon, title, body, children }: ContactCardProps) {
  return (
    <HoverCard className="flex h-full flex-col items-start rounded-card bg-white p-6 shadow-dash-card md:min-h-62">
      <HoverTile className="grid size-11 origin-center place-items-center rounded-tile bg-dash-panel text-brand-ink">
        <Icon className="size-5.5" strokeWidth={1.6} aria-hidden="true" />
      </HoverTile>
      <h2 className="mt-6 text-title">{title}</h2>
      <p className="mt-2 text-small text-muted-foreground">{body}</p>
      <div className="mt-auto pt-6">{children}</div>
    </HoverCard>
  );
}
