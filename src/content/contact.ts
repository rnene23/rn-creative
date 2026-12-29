import { siteConfig } from "@/config/site";

const mailto = (subject?: string) =>
  `mailto:${siteConfig.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

/** Contact page copy, laid out as public/images/Contact.jpg; the text is from the copy guide (2026-12-28). */
export const contact = {
  intro: [
    "I'm open to freelance projects, creative collaborations and full-time design opportunities.",
    "Let's talk about how we can work together.",
  ],
  location: {
    title: "Based in Metro Manila, Philippines",
    description: "Available to work remotely with local and international teams.",
    timeZone: "Asia/Manila",
    // value null: the live local time in timeZone. The coordinates were removed (copy guide, 2026-12-28).
    details: [
      { label: "Location", value: "Metro Manila, Philippines" },
      { label: "Local time", value: null },
      { label: "Time zone", value: "Philippine Time (UTC+8)" },
      { label: "Work setup", value: "Remote, Hybrid, On-site" },
    ],
    fly: "Zoom to Metro Manila",
  },
  employers: {
    title: "For employers",
    body: "I'm open to full-time Product Design and UX/UI Design roles. Get in touch to discuss an opportunity or request my latest resume.",
    cta: { label: "Request my resume", href: mailto("Resume request") },
  },
  clients: {
    title: "For clients",
    body: "Need help with a digital product, website or visual design project? Tell me what you're working on.",
    cta: { label: siteConfig.cta.label, href: mailto("New project") },
  },
  email: {
    title: "Email me directly",
    body: "For general enquiries or anything else you'd like to discuss.",
    address: siteConfig.email,
    href: mailto(),
    cta: { label: "Send an email", href: mailto() },
  },
};
