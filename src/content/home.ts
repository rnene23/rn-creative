import {
  CodeXml,
  Grid2x2Plus,
  Map as MapIcon,
  MonitorSmartphone,
  Palette,
  Rocket,
  Search,
  Telescope,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import type { ProjectCardItem } from "@/components/sections/project-card";

export type IconItem = { title: string; body: string; icon: LucideIcon };

/** Home page copy. */
export const hero = {
  title: {
    lead: "Designing",
    highlightOne: "digital",
    highlightTwo: "experiences",
    tail: "that work.",
  },
  intro:
    "I'm Randy Nene, a multidisciplinary designer crafting meaningful digital experiences and expanding my expertise into front-end development to turn my designs into functional digital products.",
  primaryCta: siteConfig.cta,
  // Redesign (2026-12-27 23:36): the white hero button asks for the resume. TODO: the resume PDF or mailto, as for contactCta.resume.
  secondaryCta: { label: "Request my resume", href: "/contact" },
  compare: {
    label: "Compare the low and high fidelity designs of the Recova dashboard",
    // Both images are 2880x1674 with the same layout, so the divider lines up.
    // The wireframe SVG is drawn over the light screen's layout.
    width: 2880,
    height: 1674,
    before: {
      src: "/images/recova-customers-wireframe.svg",
      alt: "Recova customers dashboard, low fidelity wireframe",
      name: "Low fidelity",
    },
    after: {
      src: "/images/recova-customers-light-v2.jpg",
      alt: "Recova customers dashboard, high fidelity design",
      name: "High fidelity",
    },
    // Notes that name each part of the wireframe as the divider passes it.
    // x and y are the note's top-left corner, in % of the screen.
    notes: [
      { label: "Sidebar navigation", x: 1.6, y: 40 },
      { label: "KPI cards", x: 14.6, y: 12 },
      { label: "Collection chart", x: 14.6, y: 31 },
      { label: "Customer table", x: 14.6, y: 52 },
      { label: "Trust chart", x: 47, y: 31 },
      { label: "Collection schedule", x: 79.6, y: 12 },
      { label: "Activity feed", x: 79.6, y: 52 },
    ],
    caption: "Drag the divider to compare the low and high fidelity designs.",
  },
};

/** A home page cover from public/images/Home/Cover (1074 x 801, supplied 2026-12-28), kept under the file names given. */
const homeCover = (file: string, title: string, category: string, alt: string) => ({
  slug: file.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  title,
  category,
  image: { src: `/images/Home/Cover/${file}.jpg`, alt },
});

export const works = {
  title: "My works",
  intro:
    "A selection of my UX/UI, web and branding work. Drag the cards, or let them play, to browse each project.",
  // The marquee's own covers: the home page only, so the work page keeps its
  // project covers (content/projects.ts). Ordered so similar covers do not sit side by side.
  covers: [
    homeCover("Scanner", "Digital Identity Verification App", "Handheld app", "Identity verification screens on handheld scanners: scanning a QR pass, capturing a face photo and a verified pass"),
    homeCover("Web-based Systems", "Web-based Systems", "Web app", "Web system dashboards: profile details, visitor statistics, a booking calendar and an employee list"),
    homeCover("Graphics", "Graphics", "Graphic design", "Marketing graphics: a recipe poster, an ID verification flyer, an app user guide and an entry kiosk"),
    homeCover("Mobile", "Mobile Apps", "Mobile app", "Mobile app screens: a profile menu, a face photo upload, a progress dashboard, events and ship reports"),
    homeCover("Design System", "Design System", "Design system", "Design system sheets: colour scales, icons, avatars, buttons, a date picker, charts and typography"),
    homeCover("Logo", "Logos", "Brand identity", "Logo designs on coloured panels: RR Designs, RN Designs, Verified Technologies and Coders Interactive"),
    homeCover("Website", "Website", "Website", "Website pages: a compliance home page, a football league page, self-service kiosks and match tickets"),
    homeCover("IA", "Information Architecture", "Information architecture", "Information architecture flow chart, from the start screen through login to the employee, booking and food ordering sections"),
  ] satisfies ProjectCardItem[],
};

export const services = {
  title: "Design services",
  intro:
    "From the first idea to the finished product, I help businesses design and build digital products that people enjoy using.",
  // The four services in one panel (redesign, 2026-12-27 23:36), shared with the About page's What I do.
  items: [
    {
      title: "Product Design",
      body: "I shape products end to end, from the first idea and user flows to a tested design that serves both your business goals and the people who use it.",
      icon: Grid2x2Plus,
    },
    {
      title: "UX/UI Design",
      body: "Clear, accessible interfaces for web and mobile, built on research, simple flows and a consistent design system that keeps every screen easy to use.",
      icon: MonitorSmartphone,
    },
    {
      title: "Graphic Design",
      body: "Logos, brand identities and marketing visuals that give your business a look people remember, and keep it consistent across print, web and social.",
      icon: Palette,
    },
    {
      title: "Front-end",
      body: "I turn my designs into fast, responsive websites with modern tools such as Next.js, React and Tailwind CSS, so what launches matches what was designed.",
      icon: CodeXml,
    },
  ] satisfies IconItem[],
};

export const process = {
  title: "From idea to live website",
  intro:
    "A clear, collaborative process that takes your project from the first conversation to a live, working website.",
  items: [
    {
      title: "Discover",
      body: "We talk through your goals, audience and constraints, so the project starts with a clear brief and a shared idea of success.",
      icon: Search,
    },
    {
      title: "Research",
      body: "I study your users, your competitors and any existing product to find the problems worth solving and the chances to stand out.",
      icon: Telescope,
    },
    {
      title: "Plan",
      body: "I map out the structure, user flows and content, and we agree on scope and timeline before any visual design begins.",
      icon: MapIcon,
    },
    {
      title: "Design",
      body: "Wireframes become polished, interactive prototypes, refined with your feedback until every screen looks and works right.",
      icon: Palette,
    },
    {
      title: "Develop",
      body: "I build the design as a responsive, accessible website, checking each page against the design and testing on real devices.",
      icon: CodeXml,
    },
    {
      title: "Deliver",
      body: "After final checks the site goes live, and you get the files, documentation and support you need to keep it running well.",
      icon: Rocket,
    },
  ] satisfies IconItem[],
};

export const caseStudy = {
  eyebrow: "Case study",
  title: "Digital Identity Verification App",
  // TODO: confirm this summary matches the real project.
  body: "A mobile app that lets people verify their identity from their phone. I designed a simple flow for scanning an ID and taking a selfie, with clear guidance at every step.",
  cta: { label: "Case study details", href: "/work/identity-verification" },
  // TODO: phone mockup image (537 x 387 in the design).
  image: null as { src: string; alt: string } | null,
};

export const contactCta = {
  // Redesign (2026-12-27 23:36): the first words sit above the panel in ink, the rest inside it in lime.
  title: { lead: "Have a", rest: "project in mind?" },
  body: "I'm open to freelance projects, collaborations and full-time roles. Tell me what you need and I'll reply by email.",
  // TODO: point to the resume PDF (e.g. /resume.pdf) or an email link.
  resume: { label: "Request my resume", href: "/contact" },
  // TODO: mailto: link once the public email address is confirmed.
  primary: { label: siteConfig.cta.label, href: siteConfig.cta.href },
  // Cut-out portrait (transparent PNG) that stands inside the lime R. Decorative.
  portrait: { src: "/images/randy-portrait.png", width: 1319, height: 1193 } as {
    src: string;
    width: number;
    height: number;
  } | null,
};

/** Sections listed by the side dots, in page order. */
export const homeSections = [
  { id: "intro", label: "Intro" },
  { id: "works", label: "My works" },
  { id: "services", label: "Design services" },
  { id: "case-study", label: "Case study" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];
