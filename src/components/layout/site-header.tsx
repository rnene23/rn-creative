import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Logo } from "@/components/layout/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { HeaderBar } from "@/components/layout/header-bar";
import { NavLinks } from "@/components/layout/nav-links";
import { ThemeToggle } from "@/components/layout/theme-toggle";

/**
 * Full-width bar, 64px tall, flush with the top of the page. Its contents line up with the 1120px content column (page redesign, 2026-12-28 16:09): the logo on the column's left edge, the CTA on its right.
 * Raised ink over the dark bands, white at about 92% over the light page (HeaderBar).
 * The theme toggle is a placeholder: it shows the design's icon, but dark mode is not built yet.
 * HeaderBar adds the entrance and the scrolled state. A hairline runs along the bottom edge (border grey, white at 10% on ink): the nav's active bar sits on it (option H, 2026-12-28).
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full [view-transition-name:site-header]">
      <HeaderBar className="relative h-header backdrop-blur-md before:pointer-events-none before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-border before:transition-colors before:duration-1000 before:ease-smooth before:content-[''] data-[tone=ink]:before:bg-white/10">
        <div className="mx-auto grid h-full w-[calc(100%-2rem)] max-w-content grid-cols-[1fr_auto] items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className="justify-self-start rounded-sm text-foreground outline-none transition-colors duration-1000 ease-smooth group-data-[tone=ink]/header:text-white focus-visible:ring-3 focus-visible:ring-ring group-data-[tone=ink]/header:focus-visible:ring-white"
        >
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden self-stretch md:block">
          <NavLinks />
        </nav>

        <div className="flex items-center gap-3 justify-self-end">
          <ThemeToggle />
          <ArrowLink href={siteConfig.cta.href} tone="header" className="hidden group-data-[tone=ink]/header:focus-visible:ring-white group-data-[tone=ink]/header:focus-visible:ring-offset-ink-raised sm:inline-flex">
            {siteConfig.cta.label}
          </ArrowLink>
          <MobileNav />
        </div>
        </div>
      </HeaderBar>
    </header>
  );
}
