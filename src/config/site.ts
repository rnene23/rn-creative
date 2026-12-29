import type { SiteConfig } from "@/types/site";

export const siteConfig = {
  name: "RN Creative",
  description:
    "Portfolio of Randy Nene, a multidisciplinary designer with 7 years of UX/UI experience, designing digital products, websites and visual communications.",
  tagline: "Design. Build. Deliver.",
  // The dark footer (page redesign, 2026-12-28 16:09; copy guide, 2026-12-28).
  summary:
    "The personal design practice of Randy Nene, specialising in digital products, UX/UI design and visual communications.",
  location: "Metro Manila, Philippines · UTC+8",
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
