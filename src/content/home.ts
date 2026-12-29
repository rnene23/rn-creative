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
import { projectHref, showWorkDetails } from "@/content/projects";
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
    "I'm Randy Nene, a multidisciplinary designer with 7 years of UX/UI experience. I design digital products, websites and visual communications, while expanding my skills in front-end development.",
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
  },
};

/** A home works cover, with the page it opens (2026-12-28: the cards are links). */
export type HomeCover = ProjectCardItem & { href: string };

/**
 * A home page cover from public/images/Home/Cover (1074 x 801, supplied 2026-12-28), kept under the file names given.
 * category: the label line under the title, the project's service (2026-12-29: UX/UI Design, Front-end Development or Graphic Design), as in content/projects.ts.
 * project: the case study it opens (content/projects.ts); covers with no case study yet open the Work page.
 * dir: another cover folder, for a project with no home cover (Web development uses its Work cover).
 */
const homeCover = (
  file: string,
  title: string,
  category: string,
  alt: string,
  project?: string,
  dir = "Home/Cover",
): HomeCover => ({
  slug: file.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  title,
  category,
  image: { src: `/images/${dir}/${file}.jpg`, alt },
  href: project ? projectHref(project) : "/work",
});

export const works = {
  // Copy guide (2026-12-28): "Selected work", with a link to the Work page.
  title: "Selected work",
  intro: "Explore a selection of my work across digital products, websites and graphic design.",
  cta: { label: "View all projects", href: "/work" },
  // The home covers, kept apart from the work page's project covers (content/projects.ts). Six, for the 3 x 2 grid
  // (Selected work.png, 2026-12-29), with the titles and in the order given 2026-12-29. Graphics, Logos and
  // Information Architecture are left to the Work page.
  covers: [
    homeCover("Mobile", "Mobile applications", "UX/UI Design", "Mobile app screens: a profile menu, a face photo upload, a progress dashboard, events and ship reports", "mobile-apps"),
    homeCover("Scanner", "Scanner applications", "UX/UI Design", "Identity verification screens on handheld scanners: scanning a QR pass, capturing a face photo and a verified pass", "identity-verification"),
    homeCover("Web-based Systems", "Web applications", "UX/UI Design", "Web system dashboards: profile details, visitor statistics, a booking calendar and an employee list", "web-based-systems"),
    homeCover("Website", "Public website", "UX/UI Design", "Website pages: a compliance home page, a football league page, self-service kiosks and match tickets", "website"),
    homeCover("Design System", "Design systems", "UX/UI Design", "Design system sheets: colour scales, icons, avatars, buttons, a date picker, charts and typography", "design-system"),
    homeCover("Web development", "Web development", "Front-end Development", "The RN Creative website: the home page hero, and the About page in a browser window below it", "web-development", "Work/Project cover"),
  ],
};

export const services = {
  title: "Design services",
  // The home section title (Home.jpg, 2026-12-28 16:09): centred and solid, over four separate cards.
  homeTitle: "What I do",
  intro:
    "I work across different design disciplines, helping businesses and product teams develop and improve their digital experiences.",
  // The four services in one panel (redesign, 2026-12-27 23:36), shared with the About page's What I do.
  items: [
    {
      title: "Product Design",
      body: "Designing digital products around user needs, business goals and product requirements.",
      icon: Grid2x2Plus,
    },
    {
      title: "UX/UI Design",
      body: "Creating intuitive, visually considered interfaces for websites, mobile apps and web applications.",
      icon: MonitorSmartphone,
    },
    {
      title: "Graphic Design",
      body: "Creating brand assets, marketing materials and visual content for digital and print.",
      icon: Palette,
    },
    {
      title: "Front-end Development",
      body: "Turning designs into responsive websites while expanding my development expertise.",
      icon: CodeXml,
    },
  ] satisfies IconItem[],
};

export const process = {
  title: "From concept to delivery",
  // Home redesign (2026-12-28 03:14): the first words in outline, the rest italic on a lime block.
  titleParts: { outline: "From concept to", highlight: "delivery" },
  intro:
    "My approach adapts to each project's needs, from understanding the problem to preparing the final design for development or building a website.",
  items: [
    {
      title: "Discover",
      body: "Understand the problem, project requirements and business objectives.",
      icon: Search,
    },
    {
      title: "Research",
      body: "Explore user needs, market references and existing product experiences.",
      icon: Telescope,
    },
    {
      title: "Plan",
      body: "Define requirements, organise content and map out key user flows.",
      icon: MapIcon,
    },
    {
      title: "Design",
      body: "Create wireframes, prototypes and detailed interfaces, refining them through feedback.",
      icon: Palette,
    },
    {
      title: "Develop",
      body: "Collaborate with developers or build responsive websites, depending on the project.",
      icon: CodeXml,
    },
    {
      title: "Deliver",
      body: "Finalise the work, review the details and prepare everything for handover or launch.",
      icon: Rocket,
    },
  ] satisfies IconItem[],
};

export const caseStudy = {
  eyebrow: "Featured case study",
  intro: "A closer look at the problem, my design process and the decisions behind the final experience.",
  title: "Scanner applications",
  category: "Product Design · UX/UI Design",
  // TODO (copy guide): confirm this is the SQR project and use its actual imagery.
  body: "A digital identity verification experience designed to help users verify their identity and access regulated services.",
  // While the detail pages are hidden (content/projects.ts), the button opens the Work page.
  cta: showWorkDetails
    ? { label: "Read case study", href: projectHref("identity-verification") }
    : { label: "View all projects", href: "/work" },
  // The project's home cover until the phone mockup is supplied (TODO: 544 x 429 in Home.jpg, 2026-12-28 03:14).
  image: {
    src: "/images/Home/Cover/Scanner.jpg",
    alt: "Identity verification screens on handheld scanners: scanning a QR pass, capturing a face photo and a verified pass",
  } as { src: string; alt: string } | null,
};

/**
 * "Have a project in mind?" (Home.jpg and the form reference, 2026-12-28 16:09): the title, copy and buttons on a
 * white card, beside a four-step brief on ink. The step hints are placeholder text in the design, so they are written
 * here. TODO: confirm them. The brief opens the visitor's email app (no email service is approved).
 */
export const contactCta = {
  // Two lines from lg up, as in the design.
  title: { lead: "Let's work", rest: "together." },
  body: "Whether you need design support for a project or are looking for a designer to join your team, I'd love to hear from you.",
  // TODO: point to the resume PDF (e.g. /resume.pdf) or an email link.
  resume: { label: "Request my resume", href: "/contact" },
  primary: { label: siteConfig.cta.label, href: siteConfig.cta.href },
  // Cut-out portrait (transparent PNG), used by the About hero. Decorative.
  portrait: { src: "/images/randy-portrait.png", width: 1319, height: 1193 } as {
    src: string;
    width: number;
    height: number;
  } | null,
  brief: {
    services: {
      title: "What do you need help with?",
      hint: "Select the services you're interested in.",
      options: services.items.map((item) => item.title),
    },
    timeline: {
      title: "When would you like to start?",
      hint: "A rough idea is fine.",
      options: ["As soon as possible", "1 to 3 weeks", "1 to 3 months", "Just exploring"],
    },
    message: {
      title: "Message",
      hint: "Tell me a little about the project. This step is optional.",
      placeholder: "Enter your message...",
    },
    review: {
      title: "Ready to send?",
      hint: "Your email app opens with this brief and message, addressed to",
      labels: { services: "Services", timeline: "Timeline", message: "Message" },
      noMessage: "No message",
    },
    send: "Send an email",
    next: "Continue",
    back: "Back",
  },
};

/** Sections listed by the side dots, in page order. */
export const homeSections = [
  { id: "intro", label: "Intro" },
  { id: "works", label: "Selected work" },
  { id: "services", label: "What I do" },
  { id: "case-study", label: "Featured case study" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];
