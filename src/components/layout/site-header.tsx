import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Logo } from "@/components/layout/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { HeaderBar } from "@/components/layout/header-bar";
import { NavLinks } from "@/components/layout/nav-links";
import { ThemeToggle } from "@/components/layout/theme-toggle";

/**
 * Floating header: 1120 x 60px with 14px corners (redesign, 2026-12-27 23:36), white at about 80% over the page, or raised ink over the dark bands.
 * The theme toggle is a placeholder: it shows the design's icon, but dark mode is not built yet.
 * HeaderBar adds the entrance and the scrolled state.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-4 z-40 [view-transition-name:site-header] mx-auto mt-6 w-[calc(100%-2rem)] max-w-content md:mt-8">
      <HeaderBar className="grid h-header grid-cols-[1fr_auto] items-center gap-4 rounded-lg pr-2.5 pl-4 shadow-xs backdrop-blur-md md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className="justify-self-start rounded-sm text-foreground outline-none transition-colors duration-1000 ease-smooth group-data-[tone=ink]/header:text-white focus-visible:ring-3 focus-visible:ring-ring group-data-[tone=ink]/header:focus-visible:ring-white"
        >
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <NavLinks />
        </nav>

        <div className="flex items-center gap-3 justify-self-end">
          <ThemeToggle />
          <ArrowLink href={siteConfig.cta.href} tone="header" className="hidden group-data-[tone=ink]/header:focus-visible:ring-white group-data-[tone=ink]/header:focus-visible:ring-offset-ink-raised sm:inline-flex">
            {siteConfig.cta.label}
          </ArrowLink>
          <MobileNav />
        </div>
      </HeaderBar>
    </header>
  );
}
