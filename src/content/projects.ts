export type Project = {
  slug: string;
  title: string;
  category: string;
  /** Thumbnail, 349 x 276 in the design. Null until the image is supplied. */
  image: { src: string; alt: string } | null;
};

// TODO: titles and categories are read from the design thumbnails; confirm them
// and add the images (export them from Figma into public/images/work/).
export const projects: Project[] = [
  { slug: "finance-app", title: "Finance tracking app", category: "Mobile app", image: null },
  { slug: "analytics-dashboard", title: "Analytics dashboard", category: "Web app", image: null },
  { slug: "banking-website", title: "Banking for growing teams", category: "Website", image: null },
  { slug: "nortex", title: "Nortex brand identity", category: "Branding", image: null },
  { slug: "health-app", title: "Health tracking app", category: "Mobile app", image: null },
];
