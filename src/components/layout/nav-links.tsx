"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";

/** Header links. The current page keeps its underline; on hover one draws in from the left and leaves to the right (smooth-underline). */
export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-8">
      {siteConfig.nav.map((item) => {
        const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              className="smooth-underline rounded-sm text-small font-medium text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring"
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
