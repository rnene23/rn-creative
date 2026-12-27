import type { SiteConfig } from "@/types/site";

export const siteConfig = {
  name: "RN Creative",
  description:
    "Portfolio of Randy Nene, a multidisciplinary designer crafting meaningful digital experiences and expanding into front-end development.",
  tagline: "Design. Build. Deliver.",
  // Fixed, not computed, so pages can be prerendered with Cache Components.
  copyrightYear: 2026,
  nav: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  cta: { label: "Start a project", href: "/contact" },
  // Public address, as shown in the contact page design (Contact.jpg, 2026-12-27).
  email: "randy23nene@gmail.com",
  // TODO: add the Dribbble, Behance and LinkedIn profile URLs. Until then the
  // footer shows each icon as a "coming soon" placeholder that is not a link.
  social: [
    { platform: "dribbble", label: "Dribbble", href: null },
    { platform: "behance", label: "Behance", href: null },
    { platform: "linkedin", label: "LinkedIn", href: null },
  ],
} satisfies SiteConfig;
