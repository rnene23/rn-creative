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
  description: "Start a project with Randy Nene: freelance, collaborations and full-time roles.",
};

/**
 * Contact, as in public/images/Contact.jpg (2026-12-27 20:43): the Work page's
 * dark band (640px, 175 x 160px grid) holds the centred title and intro. Three
 * staggered white cards (For employers, For clients, Email) start 85px over the
 * band's bottom edge; the location card (details beside a zoomable map, option
 * E of the map canvas) follows 60px below the lowest one.
 * No form: sending one needs an email service, which is not approved, so
 * every action is a mailto link.
 */
export default function ContactPage() {
  const { location, employers, clients, email } = contact;
  return (
    <PageTransition>
      <div className="relative isolate">
        {/* The band starts 160px above the page header's slot, so it also fills the space behind the header. */}
        <div aria-hidden="true" data-header-ink className="pointer-events-none absolute inset-x-0 -top-40 bottom-0 -z-10 overflow-hidden bg-ink-band">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--ink-raised)_1px,transparent_1px),linear-gradient(to_bottom,var(--ink-raised)_1px,transparent_1px)] bg-[size:175px_160px] bg-[position:center_135px]" />
        </div>

        <PageIntro className="mx-auto w-[calc(100%-2rem)] max-w-content pt-16 pb-32 text-center md:pt-24 md:pb-46">
          <h1 id="contact-title" data-intro-title data-intro-reveal className="text-display text-white">
            <span className="md:block">
              Let&apos;s{" "}
              {/* 104px block at 80px, as on the Work page. Ink text: lime is only ever a background. */}
              <em className="ml-[0.15em] inline-block bg-brand-lime px-[0.35em] leading-[1.3] text-brand-ink">build something</em>
            </span>{" "}
            <span className="md:block">that works</span>
          </h1>
          <p data-intro-item data-intro-reveal className="mx-auto mt-5 max-w-[42rem] text-body text-white md:mt-2.5">
            {contact.intro.map((line, i) => (
              <span key={line} className="sm:block">
                {i > 0 && " "}
                {line}
              </span>
            ))}
          </p>
        </PageIntro>
      </div>

      <div className="mx-auto mb-10 w-[calc(100%-2rem)] max-w-content lg:-mb-2">
        {/* Staggered as in the design: the middle card sits 123px lower, the email card 49px. */}
        <StaggerList className="relative -mt-21.25 grid items-start gap-6 md:grid-cols-3">
          <StaggerItem>
            <ContactCard icon={Handshake} title={employers.title} body={employers.body}>
              <ArrowLink href={employers.cta.href} tone="ink">
                {employers.cta.label}
              </ArrowLink>
            </ContactCard>
          </StaggerItem>
          <StaggerItem className="md:mt-30.75">
            <ContactCard icon={BriefcaseBusiness} title={clients.title} body={clients.body}>
              <ArrowLink href={clients.cta.href} tone="ink">
                {clients.cta.label}
              </ArrowLink>
            </ContactCard>
          </StaggerItem>
          <StaggerItem className="md:mt-12.25">
            <ContactCard
              icon={Mail}
              title={email.title}
              body={
                <>
                  {email.lead}{" "}
                  <a
                    href={email.href}
                    className="font-semibold break-all text-foreground underline underline-offset-2 outline-none focus-visible:rounded-sm focus-visible:ring-3 focus-visible:ring-ring"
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

        <Reveal className="mt-15">
          <LocationCard {...location} />
        </Reveal>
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

/** White card: 52px ink icon tile (lime icon), title, copy and a button at the bottom. */
function ContactCard({ icon: Icon, title, body, children }: ContactCardProps) {
  return (
    <HoverCard className="flex flex-col items-start rounded-lg bg-card p-6 md:min-h-65">
      <HoverTile className="grid size-13 place-items-center rounded-lg bg-brand-ink text-brand-lime">
        <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
      </HoverTile>
      <h2 className="mt-6 text-title">{title}</h2>
      <p className="mt-2 text-small text-muted-foreground">{body}</p>
      <div className="mt-auto pt-6">{children}</div>
    </HoverCard>
  );
}
