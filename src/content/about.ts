import { CodeXml, Grid2x2Plus, MonitorSmartphone, Palette } from "lucide-react";
import {
  IconBrandAdobeIllustrator,
  IconBrandAdobePhotoshop,
  IconBrandAdobeXd,
  IconBrandClaude,
  IconBrandCss3,
  IconBrandFigma,
  IconBrandGithub,
  IconBrandHtml5,
  IconBrandJira,
  IconBrandOpenai,
  IconBrandTailwind,
  type Icon,
} from "@tabler/icons-react";
import { process, type IconItem } from "@/content/home";

// The four services as icon cards. The home page now shows three numbered
// cards instead (content/home.ts), so the About page keeps its own list.
const serviceItems = [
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
] satisfies IconItem[];

/**
 * About page copy, laid out from the wireframe public/images/About.jpg
 * (updated 2026-12-27, 18:32): a hero split white and ink, What I do, How I work as a
 * grid of six cards, an Experience timeline and the tools in three stacked layers.
 * Facts not supplied yet are null and show as [Add …].
 */

/** A tool and its brand logo (Tabler). Where Tabler has no logo, the chip shows initials instead. */
export type Tool =
  | { name: string; logo: Icon; initials?: never }
  | { name: string; logo: null; initials: string };

export type Job = {
  company: string;
  /** null until the user supplies it. */
  role: string | null;
  start: number;
  /** null means the job is current ("now"). */
  end: number | null;
  /** As the wireframe shows it (lime bar full-time, outlined bar contract). TODO: confirm. */
  kind: "contract" | "full-time";
};

export const about = {
  title: {
    // The h1 reads "Designer first, building what I design."
    design: "Designer first",
    highlight: "building",
    build: "what I design.",
  },
  bio: {
    design:
      "I'm Randy Nene, a visually focused UX/UI and product designer based in the Philippines. Over the past 7 years I've worked mostly with startups across countries, industries and cultures.",
    build:
      "I'm also growing as a front-end developer, building my skills with vibe coding, HTML and CSS, so what I design launches the way it was designed. I enjoy every kind of collaboration.",
  },
  services: {
    title: "What I do",
    // Product, UX/UI and Graphic Design in a row; Front-end in its own wide card below.
    design: serviceItems.slice(0, 3),
    build: serviceItems[3],
  },
  process: {
    title: "How I work",
    items: process.items,
  },
  experience: {
    title: "Experience",
    labels: { "full-time": "Full-time", contract: "Contract" },
    // The timeline runs from the first year to this one. Update it each year.
    from: 2018,
    to: 2026,
    jobs: [
      {
        company: "Vipeso, Inc.",
        role: null,
        start: 2018,
        end: 2019,
        kind: "full-time",
      },
      {
        company: "Cloud Development Resources",
        role: null,
        start: 2019,
        end: 2021,
        kind: "contract",
      },
      {
        company: "Cloud Employee",
        role: null,
        start: 2021,
        end: null,
        kind: "full-time",
      },
      {
        company: "Diversified Robotics",
        role: null,
        start: 2023,
        end: 2023,
        kind: "contract",
      },
      {
        company: "Financial Training Australia",
        role: null,
        start: 2023,
        end: null,
        kind: "contract",
      },
    ] satisfies Job[] as Job[],
  },
  tools: {
    title: "Tech stacked",
    groups: [
      {
        title: "Design",
        items: [
          { name: "Figma", logo: IconBrandFigma },
          { name: "Adobe XD", logo: IconBrandAdobeXd },
          { name: "Adobe Photoshop", logo: IconBrandAdobePhotoshop },
          { name: "Adobe Illustrator", logo: IconBrandAdobeIllustrator },
          { name: "Canva", logo: null, initials: "Ca" },
        ],
      },
      {
        title: "Build",
        items: [
          { name: "HTML", logo: IconBrandHtml5 },
          { name: "CSS", logo: IconBrandCss3 },
          { name: "Tailwind CSS", logo: IconBrandTailwind },
          { name: "GitHub", logo: IconBrandGithub },
          { name: "Claude Code", logo: IconBrandClaude },
          { name: "Codex", logo: IconBrandOpenai },
        ],
      },
      {
        title: "Other",
        items: [
          { name: "OutSystems", logo: null, initials: "Os" },
          { name: "Balsamiq", logo: null, initials: "Bq" },
          { name: "Impeccable AI", logo: null, initials: "Im" },
          { name: "Jira", logo: IconBrandJira },
        ],
      },
    ] satisfies { title: string; items: Tool[] }[],
  },
};
