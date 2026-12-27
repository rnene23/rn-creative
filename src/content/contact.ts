import { siteConfig } from "@/config/site";

const mailto = (subject?: string) =>
  `mailto:${siteConfig.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

/** Contact page copy, as in public/images/Contact.jpg (2026-12-27 20:30). */
export const contact = {
  intro: [
    "I'm open to freelance projects, collaborations and full-time roles.",
    "Tell me what you need and I'll reply by email.",
  ],
  location: {
    title: "Based in Metro Manila, Philippines",
    timeZone: "Asia/Manila",
    details: [
      { label: "Time zone", value: "GMT+8 (PHT)" },
      { label: "Coordinates", value: "14.60° N, 121.00° E" },
    ],
    fly: "Zoom to Metro Manila",
  },
  employers: {
    title: "For employers",
    body: "Open to full-time design roles. Request my latest resume and I'll send it over.",
    cta: { label: "Request my resume", href: mailto("Resume request") },
  },
  clients: {
    title: "For clients",
    body: "UX/UI design, brand & graphic design, and static front-end development.",
    cta: { label: siteConfig.cta.label, href: mailto("New project") },
  },
  email: {
    title: "Email",
    lead: "Email me at",
    address: siteConfig.email,
    href: mailto(),
    cta: { label: "Send an email", href: mailto() },
  },
};
