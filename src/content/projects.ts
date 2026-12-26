export type Project = {
  slug: string;
  title: string;
  category: string;
  /** Thumbnail, 349 x 276 in the design. Null until the image is supplied. */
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

// TODO: titles and categories are read from the design thumbnails; confirm them,
// add the images (public/images/work/) and fill in the case study details.
export const projects: Project[] = [
  {
    ...unknown,
    slug: "identity-verification",
    title: "Digital Identity Verification App",
    category: "Mobile app",
    platform: "iOS and Android",
    // TODO: confirm this summary (drafted from the home page case study).
    summary:
      "A mobile app that lets people verify their identity from their phone, with a simple flow for scanning an ID and taking a selfie, and clear guidance at every step.",
  },
  { ...unknown, slug: "finance-app", title: "Finance tracking app", category: "Mobile app", platform: null },
  { ...unknown, slug: "analytics-dashboard", title: "Analytics dashboard", category: "Web app", platform: null },
  { ...unknown, slug: "banking-website", title: "Banking for growing teams", category: "Website", platform: null },
  { ...unknown, slug: "nortex", title: "Nortex brand identity", category: "Branding", platform: null },
  { ...unknown, slug: "health-app", title: "Health tracking app", category: "Mobile app", platform: null },
];

/** Categories in the order they first appear, for the work filter. */
export const projectCategories = [...new Set(projects.map((project) => project.category))];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** The project after this one, wrapping round, for "Next project". */
export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
