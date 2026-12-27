/** The services the work page filters by, in the design's order. */
export const projectServices = ["UX/UI Design", "Graphic Design", "Front-end Development"] as const;
export type ProjectService = (typeof projectServices)[number];

export type Project = {
  slug: string;
  title: string;
  /** What the project is (Mobile app, Website…), shown on the case study. */
  category: string;
  /** What was done on it, for the work page filter. A project can have several. */
  services: ProjectService[];
  /** Cover picture (1074 x 801), cropped to each card. Null until the image is supplied. */
  image: { src: string; alt: string } | null;
  /**
   * Case study details. null means "not supplied yet": the pages show a
   * visible [Add …] placeholder instead of invented facts.
   */
  summary: string | null;
  year: string | null;
  role: string | null;
  platform: string | null;
  tools: string[] | null;
  problem: string | null;
  solution: string | null;
  result: string | null;
};

const unknown = {
  image: null,
  summary: null,
  year: null,
  role: null,
  tools: null,
  problem: null,
  solution: null,
  result: null,
} as const;

/** A cover from public/images/Work/Project cover (1074 x 801, supplied 2026-12-28), kept under the file names given. */
const cover = (file: string, alt: string) => ({ src: `/images/Work/Project cover/${file}.jpg`, alt });

// TODO: the projects follow the six covers supplied on 2026-12-28. Confirm the
// titles, categories and services (a guess from each cover), and fill in the
// case study details.
export const projects: Project[] = [
  {
    ...unknown,
    slug: "identity-verification",
    title: "Digital Identity Verification App",
    category: "Handheld app",
    services: ["UX/UI Design"],
    platform: "Handheld scanners",
    image: cover("Scanner", "Identity verification screens on handheld scanners: scanning a QR pass, capturing a face photo and a verified pass"),
    // TODO: confirm this summary (drafted from the home page case study).
    summary:
      "An app that lets people verify their identity on a handheld scanner, with a simple flow for scanning a pass and taking a photo, and clear guidance at every step.",
  },
  {
    ...unknown,
    slug: "mobile-apps",
    title: "Mobile Apps",
    category: "Mobile app",
    services: ["UX/UI Design"],
    platform: "iOS and Android",
    image: cover("Mobile", "Mobile app screens: a profile menu, a face photo upload, a progress dashboard, events and ship reports"),
  },
  {
    ...unknown,
    slug: "web-based-systems",
    title: "Web-based Systems",
    category: "Web app",
    services: ["UX/UI Design"],
    platform: "Web",
    image: cover("Web-based Systems", "Web system dashboards: profile details, visitor statistics, a booking calendar and an employee list"),
  },
  {
    ...unknown,
    slug: "website",
    title: "Website",
    category: "Website",
    services: ["UX/UI Design", "Front-end Development"],
    platform: "Web",
    image: cover("Website", "Website pages: a compliance home page, a football league page, self-service kiosks and match tickets"),
  },
  {
    ...unknown,
    slug: "design-system",
    title: "Design System",
    category: "Design system",
    services: ["UX/UI Design", "Graphic Design"],
    platform: null,
    image: cover("Design System", "Design system sheets: colour scales, icons, avatars, buttons, a date picker, charts and typography"),
  },
  {
    ...unknown,
    slug: "information-architecture",
    title: "Information Architecture",
    category: "Information architecture",
    services: ["UX/UI Design"],
    platform: null,
    image: cover("IA", "Information architecture flow chart, from the start screen through login to the employee, booking and food ordering sections"),
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** The project after this one, wrapping round, for "Next project". */
export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
