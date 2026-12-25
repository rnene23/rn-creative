import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Logo } from "@/components/layout/logo";
import { MobileNav } from "@/components/layout/mobile-nav";

/**
 * Floating header: 1120 x 64px, white at about 80% over the page, 16px radius.
 * The design's theme toggle is left out until dark mode is approved.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-4 z-40 mx-auto mt-6 w-[calc(100%-2rem)] max-w-content md:mt-10">
      <div className="grid h-header grid-cols-[1fr_auto] items-center gap-4 rounded-full bg-white/80 pr-3 pl-6 shadow-xs backdrop-blur-md md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className="justify-self-start rounded-sm text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring"
        >
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-sm text-small font-medium text-foreground transition-colors outline-none hover:text-subtle-foreground focus-visible:ring-3 focus-visible:ring-ring"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3 justify-self-end">
          <ArrowLink href={siteConfig.cta.href} className="hidden sm:inline-flex">
            {siteConfig.cta.label}
          </ArrowLink>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
