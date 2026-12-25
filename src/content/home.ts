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

export type IconItem = { title: string; body: string; icon: LucideIcon };

// TODO: placeholder copy from the design.
const serviceBody =
  "Lorem ipsum dolor sit amet consectetur. Turpis ornare ut sed purus cursus vulputate arcu quisque. Posuere neque dictum ornare sed non quam non placerat quis.";
const stepBody =
  "Lorem ipsum dolor sit amet consectetur. Dis metus metus lorem a amet enim nibh tellus integer. Lacus magna laoreet vulputate id.";

/** Home page copy. Text marked TODO is placeholder copy from the design. */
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
  secondaryCta: { label: "Explore my work", href: "/#works" },
  compare: {
    label: "Compare the dark and light versions of the Recova dashboard",
    // Both screens are 2880x1674. A new file name avoids stale cached resizes.
    width: 2880,
    height: 1674,
    before: {
      src: "/images/recova-customers-dark-v2.jpg",
      alt: "Recova customers dashboard, dark theme",
      name: "Dark",
    },
    after: {
      src: "/images/recova-customers-light-v2.jpg",
      alt: "Recova customers dashboard, light theme",
      name: "Light",
    },
    caption: "Drag the divider to compare the dark and light versions.",
  },
};

export const works = {
  title: "My works",
  intro:
    "A selection of my UX/UI, web and branding work. Drag the cards, or let them play, to browse each project.",
};

export const services = {
  title: "Design services",
  // TODO: the design reuses the "My works" intro here.
  intro: works.intro,
  items: [
    { title: "Product Design", body: serviceBody, icon: Grid2x2Plus },
    { title: "UX/UI Design", body: serviceBody, icon: MonitorSmartphone },
    { title: "Graphic Design", body: serviceBody, icon: Palette },
    { title: "Front-end", body: serviceBody, icon: CodeXml },
  ] satisfies IconItem[],
};

export const process = {
  title: "From idea to live website.",
  // TODO: the design reuses the "My works" intro here.
  intro: works.intro,
  items: [
    { title: "Discover", body: stepBody, icon: Search },
    { title: "Research", body: stepBody, icon: Telescope },
    { title: "Plan", body: stepBody, icon: MapIcon },
    { title: "Design", body: stepBody, icon: Palette },
    { title: "Develop", body: stepBody, icon: CodeXml },
    { title: "Deliver", body: stepBody, icon: Rocket },
  ] satisfies IconItem[],
};

export const caseStudy = {
  eyebrow: "Case study",
  title: "Digital Identity Verification App",
  // TODO: placeholder copy from the design.
  body: "Lorem ipsum dolor sit amet consectetur. Turpis ornare ut sed purus cursus vulputate arcu quisque. Posuere neque dictum ornare sed non quam non placerat quis.",
  // TODO: link to the case study once it exists (no case study pages yet).
  cta: { label: "Case study details", href: "/#case-study" },
  // TODO: phone mockup image (537 x 387 in the design).
  image: null as { src: string; alt: string } | null,
};

export const contactCta = {
  title: "Have a project in mind?",
  body: "I'm open to freelance projects, collaborations and full-time roles. Tell me what you need and I'll reply by email.",
  // TODO: point to the resume PDF (e.g. /resume.pdf) or an email link.
  resume: { label: "Request my resume", href: "/#contact" },
  // TODO: mailto: link once the public email address is confirmed.
  primary: { label: siteConfig.cta.label, href: "/#contact" },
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
