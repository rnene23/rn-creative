import Link from "next/link";
import {
  IconBrandBehance,
  IconBrandDribbble,
  IconBrandLinkedin,
} from "@tabler/icons-react";
import { siteConfig } from "@/config/site";
import type { SocialLink, SocialPlatform } from "@/types/site";
import { Logo } from "@/components/layout/logo";
import { Reveal } from "@/components/motion/reveal";

// Tabler is used for brand logos only.
const socialIcons: Record<SocialPlatform, typeof IconBrandDribbble> = {
  dribbble: IconBrandDribbble,
  behance: IconBrandBehance,
  linkedin: IconBrandLinkedin,
};

const social: SocialLink[] = siteConfig.social;

const linkStyles =
  "rounded-sm outline-none transition-[color,box-shadow] duration-600 ease-smooth focus-visible:ring-3 focus-visible:ring-ring";

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-18 w-[calc(100%-2rem)] max-w-content pb-7">
      <Reveal>
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <Link
            href="/"
            aria-label={`${siteConfig.name} home`}
            className={`${linkStyles} text-foreground`}
          >
            <Logo />
          </Link>

          <nav aria-label="Footer">
            <ul className="flex items-center gap-8">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`${linkStyles} smooth-underline text-small text-muted-foreground hover:text-foreground`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul aria-label="Social profiles" className="flex items-center gap-8">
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
                      className={`${linkStyles} smooth-chip block rounded-full p-1 text-foreground`}
                    >
                      {icon}
                    </a>
                  ) : (
                    // No profile URL yet (src/config/site.ts): the icon shows, but it is not a link.
                    <span
                      role="img"
                      aria-label={`${link.label}, coming soon`}
                      title={`${link.label}, coming soon`}
                      className="block cursor-default rounded-full p-1 text-subtle-foreground"
                    >
                      {icon}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-9 flex flex-col gap-2 border-t border-border pt-6 text-caption text-subtle-foreground sm:flex-row sm:justify-between">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.tagline}</p>
        </div>
      </Reveal>
    </footer>
  );
}
