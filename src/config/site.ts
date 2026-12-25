import type { SiteConfig } from "@/types/site";

export const siteConfig = {
  name: "RN Creative",
  description:
    "Portfolio of Randy Nene, a multidisciplinary designer crafting meaningful digital experiences and expanding into front-end development.",
  tagline: "Design. Build. Deliver.",
  // Fixed, not computed, so pages can be prerendered with Cache Components.
  copyrightYear: 2026,
  // These routes are planned. Their pages are built one at a time, after approval.
  nav: [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  cta: { label: "Start a project", href: "/contact" },
  // TODO: add the Dribbble, Behance and LinkedIn profile URLs (shown in the footer design).
  social: [],
} satisfies SiteConfig;
