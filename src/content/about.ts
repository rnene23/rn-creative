import { CodeXml, PenTool, Shapes, Sparkles, type LucideIcon } from "lucide-react";
import { process, services } from "@/content/home";

/** Home's cards with About's own text (copy guide, 2026-12-28), matched by position. */
const withBodies = <T extends { body: string }>(items: T[], bodies: string[]) =>
  items.map((item, index) => ({ ...item, body: bodies[index] ?? item.body }));

/**
 * About page copy, laid out from the wireframe public/images/About.jpg
 * (updated 2026-12-27, 18:32): a hero split white and ink, What I do, How I work as a
 * grid of six cards, an Experience timeline and the tools in three stacked layers.
 * Facts not supplied yet are null and show as [Add …].
 */

/** A tool, shown by name on a pill (the redesign drops the logos). */
export type Tool = { name: string };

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
      "I'm Randy Nene, a multidisciplinary designer based in the Philippines, with 7 years of experience in UX/UI design. I've worked with startups and international teams across different industries.",
    build:
      "I'm also developing my front-end skills to better understand how digital products are built and to turn my own website designs into working experiences.",
  },
  services: {
    title: "My expertise",
    // The home page's four cards, with About's own text (copy guide, 2026-12-28).
    intro: "My experience brings together product thinking, visual design and hands-on design delivery.",
    items: withBodies(services.items, [
      "I work with stakeholders and product teams to turn business requirements and user needs into digital product experiences.",
      "I design user flows, wireframes, prototypes, interfaces and design systems for web and mobile products.",
      "I support businesses and marketing teams with brand assets, campaign materials and visual communications.",
      "I'm expanding my skills in responsive web development to bring my designs into functional websites.",
    ]),
  },
  process: {
    title: "How I work",
    intro:
      "I collaborate with stakeholders, product teams and developers throughout the design process, from early concepts to final delivery.",
    items: withBodies(process.items, [
      "Work with stakeholders to understand the problem, requirements and expected outcomes.",
      "Review existing experiences, user needs and relevant industry patterns to inform design decisions.",
      "Organise requirements, define user journeys and establish the direction of the design.",
      "Develop concepts, wireframes, prototypes and high-fidelity designs, refining them through feedback.",
      "Work with developers during implementation or build the website when it falls within my development scope.",
      "Review the final details, prepare design documentation and support handover or launch.",
    ]),
  },
  experience: {
    title: "Work experience",
    intro: "My professional journey across full-time roles and contract projects.",
    // TODO (copy guide): confirm every company, role, employment type and dates, including the ongoing
    // Financial Training Australia and Cloud Employee entries.
    // The timeline runs from the first year to this one. Update it each year.
    from: 2018,
    to: 2026,
    jobs: [
      {
        company: "Vipeso, Inc.",
        role: "UX/UI Designer",
        start: 2018,
        end: 2019,
        kind: "full-time",
      },
      {
        company: "Cloud Development Resources",
        role: "UX/UI Designer / Front-end Developer",
        start: 2019,
        end: 2021,
        kind: "contract",
      },
      {
        company: "Cloud Employee",
        role: "UX/UI Designer",
        start: 2021,
        end: null,
        kind: "full-time",
      },
      {
        company: "Diversified Robotics",
        role: "Senior UX/UI Designer",
        start: 2023,
        end: 2023,
        kind: "contract",
      },
      {
        company: "Financial Training Australia",
        role: "UX/UI Designer",
        start: 2023,
        end: null,
        kind: "contract",
      },
    ] satisfies Job[] as Job[],
  },
  tools: {
    // Copy guide (2026-12-28): "Tools &" solid, then "technologies" in italic outline, as the 16:09 redesign styled it.
    title: { solid: "Tools &", outline: "technologies" },
    intro: "The tools I use for design, development and day-to-day collaboration.",
    // Four groups from the copy guide (2026-12-28). WordPress and the "Other tools" title were asked for on 2026-12-28,
    // and Impeccable AI moved to the AI group. TODO (copy guide): confirm which tools are listed publicly.
    groups: [
      {
        title: "Design",
        icon: PenTool,
        body: "Interface design, prototyping, design systems and visual communications.",
        items: [{ name: "Figma" }, { name: "Adobe XD" }, { name: "Photoshop" }, { name: "Illustrator" }, { name: "Balsamiq" }, { name: "Canva" }],
      },
      {
        title: "Development",
        icon: CodeXml,
        body: "Tools and technologies I use while building responsive websites and expanding my front-end skills.",
        items: [{ name: "HTML" }, { name: "CSS" }, { name: "Next.js" }, { name: "TypeScript" }, { name: "Tailwind CSS" }, { name: "Git" }, { name: "GitHub" }],
      },
      {
        title: "AI-assisted workflow",
        icon: Sparkles,
        body: "Supporting research, design exploration, prototyping and development.",
        items: [{ name: "ChatGPT" }, { name: "Claude" }, { name: "Claude Code" }, { name: "Codex" }, { name: "Impeccable AI" }],
      },
      {
        title: "Other tools",
        icon: Shapes,
        body: "Additional tools for project collaboration and development.",
        items: [{ name: "Jira" }, { name: "OutSystems" }, { name: "WordPress" }],
      },
    ] satisfies { title: string; icon: LucideIcon; body: string; items: Tool[] }[],
  },
};
