import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Logo } from "@/components/layout/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { HeaderBar } from "@/components/layout/header-bar";
import { NavLinks } from "@/components/layout/nav-links";
import { ThemeToggle } from "@/components/layout/theme-toggle";

/**
 * Frost site (2027-01-02, after the dashboard in public/images/Dashboard): a clear 64px bar whose parts float as
 * capsules, lined up with the 1120px content column. The logo on the left, the nav in the middle as the reference's
 * segmented control (a grey track with a raised white pill on the current page), the theme toggle and the ink CTA on
 * the right. HeaderBar adds the entrance and a panel wash once the page scrolls.
 * The theme toggle is a placeholder: dark mode is not built yet.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full [view-transition-name:site-header]">
      <HeaderBar className="relative h-header backdrop-blur-md">
        <div className="mx-auto grid h-full w-[calc(100%-2rem)] max-w-content grid-cols-[1fr_auto] items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            aria-label={`${siteConfig.name} home`}
            className="justify-self-start rounded-sm text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring"
          >
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <NavLinks />
          </nav>

          <div className="flex items-center gap-2 justify-self-end">
            <ThemeToggle />
            <ArrowLink href={siteConfig.cta.href} tone="header" className="hidden sm:inline-flex">
              {siteConfig.cta.label}
            </ArrowLink>
            <MobileNav />
          </div>
        </div>
      </HeaderBar>
    </header>
  );
}
