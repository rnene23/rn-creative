import { CodeXml, PenTool, Shapes, type LucideIcon } from "lucide-react";
import { process, services } from "@/content/home";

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
      "I'm Randy Nene, a visually focused UX/UI and product designer based in the Philippines. Over the past 7 years I've worked mostly with startups across countries, industries and cultures.",
    build:
      "I'm also growing as a front-end developer, building my skills with vibe coding, HTML and CSS, so what I design launches the way it was designed. I enjoy every kind of collaboration.",
  },
  services: {
    title: "What I do",
    // The same four services as the home page, in the same panel.
    items: services.items,
  },
  process: {
    title: "How I work",
    items: process.items,
  },
  experience: {
    title: "Experiences",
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
    // Grouped and ordered as in the redesign (2026-12-27 23:36). TODO: confirm the one-line descriptions; the design shows placeholder text.
    groups: [
      {
        title: "Design",
        icon: PenTool,
        body: "What I use to plan, design and prototype interfaces, brands and marketing visuals.",
        items: [{ name: "Canva" }, { name: "Figma" }, { name: "Adobe Photoshop" }, { name: "Adobe Illustrator" }, { name: "Adobe XD" }, { name: "Balsamiq" }],
      },
      {
        title: "Build",
        icon: CodeXml,
        body: "What I use to turn designs into fast, responsive websites and keep the code in order.",
        items: [{ name: "HTML" }, { name: "CSS" }, { name: "Tailwind CSS" }, { name: "GitHub" }, { name: "Claude Code" }, { name: "Codex" }],
      },
      {
        title: "Other",
        icon: Shapes,
        body: "Low-code, AI and project tools that help me work faster with a team.",
        items: [{ name: "OutSystems" }, { name: "Impeccable AI" }, { name: "Jira" }],
      },
    ] satisfies { title: string; icon: LucideIcon; body: string; items: Tool[] }[],
  },
};
