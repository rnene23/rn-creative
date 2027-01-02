import { emailMeUrl, gmailLinkProps } from "@/lib/gmail";
import Link from "next/link";
import { ComingSoonButton } from "@/components/ui/coming-soon";
import {
  IconBrandBehance,
  IconBrandDribbble,
  IconBrandLinkedin,
} from "@tabler/icons-react";
import { siteConfig } from "@/config/site";
import { services } from "@/content/home";
import type { SocialLink, SocialPlatform } from "@/types/site";
import { Logo } from "@/components/layout/logo";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { cn } from "@/lib/utils";

// Tabler is used for brand logos only.
const socialIcons: Record<SocialPlatform, typeof IconBrandDribbble> = {
  dribbble: IconBrandDribbble,
  behance: IconBrandBehance,
  linkedin: IconBrandLinkedin,
};

const social: SocialLink[] = siteConfig.social;

const linkStyles =
  "rounded-sm outline-none transition-[color,box-shadow] duration-600 ease-smooth focus-visible:ring-3 focus-visible:ring-ring";

/** The dashboard's mono micro label over each column. */
function ColumnLabel({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="font-mono text-micro tracking-[0.08em] text-subtle-foreground uppercase">
      {children}
    </h2>
  );
}

/**
 * Frost site (2027-01-02): the footer is a dash-frame window holding a white card, as the dashboard's frame holds its
 * panels, with mono column labels and ink text. Before it was the dark footer:
 * The dark footer (page redesign, 2026-12-28 16:09), an ink band the full width of the page with its contents in the
 * 1120px column. On the left: the logo, the tagline and a short summary. On the right, three columns: the pages, the
 * services, and the email, social icons and "Start a project". A hairline (white at 10%) runs above the bottom row,
 * with the copyright on the left and the location and time zone on the right.
 * The services are plain text: the site has no page for each one.
 */
export function SiteFooter() {
  return (
    <footer className="mt-section w-full px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="rounded-card bg-white shadow-dash-card">
      <Reveal className="mx-auto w-[calc(100%-2rem)] max-w-content pt-14 pb-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_auto]">
          <div>
            <Link href="/" aria-label={`${siteConfig.name} home`} className={`${linkStyles} inline-block text-brand-ink`}>
              <Logo />
            </Link>
            <p className="mt-6 font-heading text-panel text-brand-ink">{siteConfig.tagline}</p>
            <p className="mt-4 max-w-[22rem] text-small text-subtle-foreground">{siteConfig.summary}</p>
          </div>

          <div className="grid grid-cols-2 gap-x-14 gap-y-10 sm:grid-cols-[auto_auto_auto] sm:gap-x-16 lg:gap-x-14">
            <nav aria-labelledby="footer-pages">
              <ColumnLabel id="footer-pages">Pages</ColumnLabel>
              <ul className="mt-3 flex flex-col gap-2 text-small">
                {siteConfig.nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={`${linkStyles} smooth-underline text-small text-brand-ink`}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <section aria-labelledby="footer-services">
              <ColumnLabel id="footer-services">Services</ColumnLabel>
              <ul className="mt-3 flex flex-col gap-2 text-small text-muted-foreground">
                {services.items.map((item) => (
                  <li key={item.title}>{item.title}</li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="footer-contact" className="col-span-2 sm:col-span-1">
              {/* "Get in touch" (copy guide, 2026-12-28). */}
              <ColumnLabel id="footer-contact">Get in touch</ColumnLabel>
              <a href={emailMeUrl()} {...gmailLinkProps} className={`${linkStyles} smooth-underline mt-3 inline-block text-small text-brand-ink`}>
                {siteConfig.email}
              </a>
              <ul aria-label="Social profiles" className="mt-2.5 flex items-center gap-3">
                {social.map((link) => {
                  const Icon = socialIcons[link.platform];
                  const icon = <Icon className="size-5" stroke={1.75} aria-hidden="true" />;
                  return (
                    <li key={link.platform}>
                      {link.href ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${link.label} (opens in a new tab)`}
                          className={cn(linkStyles, "smooth-chip grid size-9 place-items-center rounded-full bg-dash-panel text-brand-ink")}
                        >
                          {icon}
                        </a>
                      ) : (
                        // No profile URL yet (src/config/site.ts): a click shows the "In build" pop-up.
                        <ComingSoonButton
                          message={`My ${link.label} profile is coming soon.`}
                          aria-label={`${link.label}, coming soon`}
                          title={`${link.label}, coming soon`}
                          className={`${linkStyles} smooth-chip grid size-9 place-items-center rounded-full bg-dash-panel text-brand-ink`}
                        >
                          {icon}
                        </ComingSoonButton>
                      )}
                    </li>
                  );
                })}
              </ul>
              <ArrowLink href={siteConfig.cta.href} className="mt-5">
                {siteConfig.cta.label}
              </ArrowLink>
            </section>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-dash-line pt-6 font-mono text-micro text-subtle-foreground sm:flex-row sm:justify-between">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.location}</p>
        </div>
      </Reveal>
      </div>
    </footer>
  );
}
