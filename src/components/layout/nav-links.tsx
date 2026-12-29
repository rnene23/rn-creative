"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Whether a nav link points at the current page or one of its children (/work/recova marks Work). */
export function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Header links. Edge bar on a rule (chosen 2026-12-28 from the nav options
 * canvas, option H, with its animation): every link is the full header height,
 * a hairline runs along the header's bottom edge (SiteHeader), and the current
 * link's 2px bar sits on it, the full width of the link: ink on the light
 * header, lime on ink (lime as a line on ink only).
 * Each link owns its bar, drawn from its centre with scaleX on the smooth
 * curve (0.6s): hover grows it to 30%, the current link holds it at 100%. On
 * click the new link's bar carries on from the hover stub to full width while
 * the old one shrinks back into its centre. SiteHeader stretches the nav to
 * the header's height. Reduced motion: the bars change without growing.
 */
export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex h-full items-stretch gap-2">
      {siteConfig.nav.map((item) => {
        const current = isCurrent(pathname, item.href);
        return (
          <li key={item.href} className="flex">
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              className={cn(
                "relative flex items-center px-3.5 text-small text-foreground outline-none transition-colors duration-600 ease-smooth focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset motion-reduce:transition-none",
                "group-data-[tone=ink]/header:text-white group-data-[tone=ink]/header:focus-visible:ring-white",
                "after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-foreground after:transition-[scale,background-color] after:duration-600 after:ease-smooth after:content-[''] group-data-[tone=ink]/header:after:bg-brand-lime motion-reduce:after:transition-none",
                current ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-30",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
