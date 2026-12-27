import { process, services } from "@/content/home";

/**
 * About page copy, laid out as "Two halves" (option D, chosen 2026-12-27 from
 * the wireframe public/images/About.jpg): the designer on the left, the
 * developer on the right. Facts not supplied yet are null and show as [Add …].
 */

export type Job = {
  company: string;
  /** null until the user supplies it. */
  role: string | null;
  start: number;
  /** null means the job is current ("now"). */
  end: number | null;
  /** Read from the wireframe: brackets above its year line, contracts; below, full-time. TODO: confirm. */
  kind: "contract" | "full-time";
};

export const about = {
  sides: { design: "The designer", build: "The developer" },
  title: {
    design: "Designer first,",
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
    title: { design: "What I", build: "do", label: "What I do" },
    // Product, UX/UI and Graphic Design on the left; Front-end on the right.
    design: services.items.slice(0, 3),
    build: services.items.slice(3),
  },
  process: {
    title: { design: "How I", build: "work", label: "How I work" },
    // Discover to Design on the left; Develop and Deliver on the right.
    design: process.items.slice(0, 4),
    build: process.items.slice(4),
    note: "No hand-off gap: the person who drew step 04 builds step 05.",
  },
  experience: {
    // Split mid-word across the seam, as in the chosen design.
    title: { design: "Experi", build: "ence", label: "Experience" },
    labels: { contract: "Contracts", "full-time": "Full-time" },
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
    design: {
      title: "Design tools",
      items: [
        "Figma",
        "Adobe XD",
        "Adobe Photoshop",
        "Adobe Illustrator",
        "Canva",
      ],
    },
    build: {
      title: "Build tools",
      items: ["HTML", "CSS", "Tailwind CSS", "GitHub", "Claude Code", "Codex"],
    },
    other: {
      title: "Other tools",
      items: ["OutSystems", "Balsamiq", "Impeccable AI", "Jira"],
    },
  },
};
