import type { SiteConfig } from "@/types/site";

export const siteConfig = {
  name: "RN Creative",
  description:
    "Portfolio of Randy Nene, a multidisciplinary designer crafting meaningful digital experiences and expanding into front-end development.",
  tagline: "Design. Build. Deliver.",
  // Fixed, not computed, so pages can be prerendered with Cache Components.
  copyrightYear: 2026,
  // Single-page site for now: links go to home page sections. Written as
  // "/#id" so they keep working from other pages if those are added later.
  nav: [
    { label: "Work", href: "/#works" },
    { label: "About", href: "/#intro" },
    { label: "Contact", href: "/#contact" },
  ],
  cta: { label: "Start a project", href: "/#contact" },
  // TODO: add the Dribbble, Behance and LinkedIn profile URLs (shown in the footer design).
  social: [],
} satisfies SiteConfig;
