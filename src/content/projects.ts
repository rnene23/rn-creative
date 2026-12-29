/** The services the work page filters by (copy guide v2.0, section 4). Each is a filter on the work page, even with no entries yet. */
export const projectServices = ["UX/UI Design", "Graphic Design", "Front-End Development"] as const;
export type ProjectService = (typeof projectServices)[number];

/**
 * What an entry is (copy guide v2.0, section 4): one project told as a case study, a collection of
 * unrelated screens, or a single piece of work (a design artefact). Collections never get a problem,
 * process or outcome story.
 */
export type ProjectKind = "case-study" | "collection" | "work";

export type Project = {
  slug: string;
  kind: ProjectKind;
  title: string;
  /** Eyebrow on the detail page, e.g. "Portfolio collection · Mobile app design". */
  eyebrow: string;
  /** The type shown on the work card and the next link: Handheld app, Collection… */
  category: string;
  /** What was done on it, for the work page filter. Only work actually performed. */
  services: ProjectService[];
  /** Cover picture (1074 x 801), cropped to each card. null: not supplied yet, shown as "Image needed". */
  image: { src: string; alt: string } | null;
  /** One line, on the work card and as the detail page intro. */
  summary: string;
  /** Label on the work card's button: "View projects" on every card (2026-12-29). */
  cta: string;
  /** Search and sharing copy (copy guide v2.0, section 8). The title gets " · RN Creative" from the layout. */
  meta: { title: string; description: string };
  /** Confirmed facts only. A missing one is not shown. */
  facts: { label: string; value: string }[];
  /** Detail page sections, in order. Each is shown only when it has copy. */
  glance?: { label: string; value: string }[];
  sections: { title: string; body: string }[];
  /**
   * The items listed on the detail page (grid or list view), after the full cover, titled with the copy guide's
   * gallery captions. An item is either its own picture (image) or, until separate screens are supplied, a
   * close-up of the approved cover: crop is [x, y, width] in cover pixels (1074 x 801), and the tile is 4:3.
   * An item with href links to its own page (a related case study) instead of opening in the viewer.
   */
  gallery?: GallerySlide[];
};

type GalleryLink = { href?: string; tag?: string };
export type GallerySlide =
  | ({ caption: string; crop: [number, number, number] } & GalleryLink)
  | ({ caption: string; image: { src: string; alt: string; width: number; height: number }; fit?: "cover" | "contain" } & GalleryLink);

/**
 * Whether the project detail pages (/work/<slug>) are published. Off for now (2026-12-29): the pages return 404,
 * the work cards are not links and the home page links open the Work page. Turn on to bring them all back.
 */
export const showWorkDetails = false;

/** The page a project opens: its detail page, or the Work page while details are hidden. */
export function projectHref(slug: string) {
  return showWorkDetails ? `/work/${slug}` : "/work";
}

/** The cover's size in pixels, for the gallery close-ups. */
export const coverSize = { width: 1074, height: 801 } as const;

/** A cover from public/images/Work/Project cover (1074 x 801, supplied 2026-12-28), kept under the file names given. */
const cover = (file: string, alt: string) => ({ src: `/images/Work/Project cover/${file}.jpg`, alt });

/** A home page cover (public/images/Home/Cover, also 1074 x 801), for work with no project cover of its own yet. */
const homeCover = (file: string, alt: string) => ({ src: `/images/Home/Cover/${file}.jpg`, alt });

/*
 * Private to-do (copy guide v2.0): nothing below is published until Randy confirms it.
 * - Identity verification: project name (SQR?), role, year, tools, permitted assets, real process,
 *   feedback or results; full-resolution key screens.
 * - Every gallery: full-resolution screens to replace the cover close-ups, named products and verified contribution.
 * - Design systems: one named system, several, or a concept?
 * - Information architecture: the project, purpose and scope.
 * - A verified front-end example (RN Creative?) and graphic design / brand identity collections.
 */
export const projects: Project[] = [
  {
    slug: "mobile-apps",
    kind: "collection",
    title: "Mobile applications",
    eyebrow: "Portfolio collection · Mobile app design",
    category: "Collection",
    services: ["UX/UI Design"],
    image: cover("Mobile", "Mobile app screens: a profile menu, a face photo upload, a progress dashboard, events and ship reports"),
    summary: "Mobile interfaces for account management, verification, events and everyday tasks.",
    cta: "View projects",
    meta: { title: "Mobile applications", description: "A collection of mobile app interface designs by Randy Nene." },
    facts: [],
    sections: [
      {
        title: "Overview",
        body: "A selection of mobile interfaces covering identity verification, user profiles, progress tracking, events and reporting.",
      },
      {
        title: "What you'll see",
        body: "Screen designs for everyday tasks, such as viewing a profile, submitting a photo, checking progress and exploring events.",
      },
    ],
    gallery: [
      {
        // The collection overview names identity verification, so the case study is listed here too.
        caption: "Scanner applications",
        tag: "Case study",
        href: "/work/identity-verification",
        image: { ...cover("Scanner", "Identity verification screens on handheld scanners"), width: 1074, height: 801 },
        fit: "cover",
      },
      { caption: "Profile and account screens", crop: [10, 100, 400] },
      { caption: "Photo capture and upload", crop: [240, 20, 400] },
      { caption: "Progress and activity", crop: [230, 500, 400] },
      { caption: "Event and reporting screens", crop: [560, 300, 480] },
    ],
  },
  {
    slug: "identity-verification",
    kind: "case-study",
    title: "Scanner applications",
    eyebrow: "Case study · Handheld app",
    category: "Handheld app",
    services: ["UX/UI Design"],
    image: cover("Scanner", "Identity verification screens on handheld scanners: scanning a QR pass, capturing a face photo and a verified pass"),
    summary:
      "A handheld app for scanning digital passes, capturing a face photo and guiding users through identity verification.",
    // "Read case study" once the case study is complete (copy guide v2.0).
    cta: "View projects",
    meta: {
      title: "Scanner applications",
      description: "A handheld interface design for digital pass scanning, photo capture and identity verification.",
    },
    facts: [{ label: "Platform", value: "Handheld scanners" }],
    glance: [
      { label: "Challenge", value: "Guide users and on-site operators through identity checks with clear next steps." },
      { label: "Design approach", value: "A step-by-step flow for pass scanning, photo capture and verification status." },
      { label: "Design deliverables", value: "Handheld interface designs for key steps in the verification journey." },
    ],
    sections: [
      {
        title: "The challenge",
        body: "Identity checks can involve several steps. The design aims to make the sequence easy to follow and help users understand what to do next.",
      },
      {
        title: "The solution",
        body: "The screens organise the process into a clear sequence: scan the digital pass, capture a face photo and display verification status. Each screen focuses on the current task.",
      },
      { title: "The outcome", body: "The design illustrates the core verification flow on a handheld device." },
    ],
    gallery: [
      { caption: "Scan a digital pass", crop: [220, 60, 360] },
      { caption: "Capture a face photo", crop: [640, 180, 360] },
      { caption: "View verification status", crop: [40, 280, 360] },
    ],
  },
  {
    slug: "web-based-systems",
    kind: "collection",
    title: "Web applications",
    eyebrow: "Portfolio collection · Web app design",
    category: "Collection",
    services: ["UX/UI Design"],
    image: cover("Web-based Systems", "Web system dashboards: profile details, visitor statistics, a booking calendar and an employee list"),
    summary: "Dashboards and web interfaces for managing users, bookings, visitor activity and daily operations.",
    cta: "View projects",
    meta: { title: "Web applications", description: "A collection of dashboard, booking and management interface designs." },
    facts: [],
    sections: [
      {
        title: "Overview",
        body: "A selection of dashboard and web application interfaces for managing information, bookings, visitors and operational tasks.",
      },
      { title: "What you'll see", body: "Examples of data tables, dashboards, calendars, user profiles and management interfaces." },
    ],
    gallery: [
      {
        // The Recova dashboard already shown on the home page (copy guide v2.0: "Recova customer dashboard").
        caption: "Recova customer dashboard",
        image: {
          src: "/images/recova-customers-light-v2.jpg",
          alt: "Recova customers dashboard, high fidelity design",
          width: 2880,
          height: 1674,
        },
      },
      { caption: "User details", crop: [340, 35, 360] },
      { caption: "Visitor activity dashboard", crop: [0, 220, 400] },
      { caption: "Booking calendar", crop: [370, 235, 220] },
      { caption: "Employee management", crop: [250, 561, 320] },
    ],
  },
  {
    slug: "website",
    kind: "collection",
    title: "Public website",
    eyebrow: "Portfolio collection · Web design",
    category: "Collection",
    // Not "Front-End Development": the build work is not verified (copy guide v2.0).
    services: ["UX/UI Design"],
    image: cover("Website", "Website pages: a compliance home page, a football league page, self-service kiosks and match tickets"),
    summary: "Website interfaces for businesses and services, from information pages to ticketing experiences.",
    cta: "View projects",
    meta: { title: "Public website", description: "Selected website interfaces for businesses and services." },
    facts: [],
    sections: [
      {
        title: "Overview",
        body: "A selection of website interfaces for businesses and services, including compliance information, football events, ticketing and self-service experiences.",
      },
      {
        title: "What you'll see",
        body: "Landing pages and product or service pages that organise information and guide visitors toward the next action.",
      },
    ],
    gallery: [
      { caption: "Compliance website", crop: [0, 205, 440] },
      { caption: "Football events website", crop: [440, 40, 390] },
      { caption: "Self-service experience", crop: [680, 380, 394] },
      { caption: "Ticketing page", crop: [380, 561, 320] },
    ],
  },
  {
    slug: "design-system",
    kind: "work",
    title: "Design systems",
    eyebrow: "Portfolio work · Design systems",
    category: "Design systems",
    // Design systems belong under UX/UI Design, not graphics (copy guide v2.0).
    services: ["UX/UI Design"],
    image: cover("Design System", "Design system sheets: colour scales, icons, avatars, buttons, a date picker, charts and typography"),
    summary: "Design foundations and reusable UI components for consistent digital products.",
    cta: "View projects",
    meta: { title: "Design systems", description: "Examples of design foundations and reusable interface components." },
    facts: [],
    sections: [
      {
        title: "Overview",
        body: "Design foundations and reusable interface components that support consistent visual design across digital products.",
      },
      { title: "What you'll see", body: "Colour scales, typography, icons, avatars, buttons, date pickers, charts and other interface components." },
      {
        title: "Design approach",
        body: "The examples show how visual foundations and common UI elements can be organised into a shared library.",
      },
    ],
    gallery: [
      { caption: "Colour and typography foundations", crop: [20, 22, 520] },
      { caption: "Icons and avatars", crop: [620, 22, 440] },
      { caption: "Interactive components", crop: [440, 430, 380] },
      { caption: "Data visualisation components", crop: [180, 560, 300] },
    ],
  },
  {
    slug: "information-architecture",
    kind: "work",
    title: "Information architecture",
    eyebrow: "Portfolio work · UX design",
    category: "Design artefact",
    services: ["UX/UI Design"],
    image: cover("IA", "Information architecture flow chart, from the start screen through login to the employee, booking and food ordering sections"),
    summary: "User flows and product structures that map how people navigate between key tasks and features.",
    cta: "View projects",
    meta: { title: "Information architecture", description: "A product structure and user-flow design example." },
    facts: [],
    sections: [
      {
        title: "Overview",
        body: "A flow diagram showing how core product areas are connected, from sign-in to employee features, bookings and food ordering.",
      },
      { title: "What you'll see", body: "A visual map of product areas, navigation paths and key tasks." },
      {
        title: "Design approach",
        body: "Information architecture helps make the relationship between features visible before detailed interface design begins.",
      },
    ],
  },
  // Added 2026-12-29. TODO (Randy): confirm the copy, and supply a project cover for Graphic designs.
  {
    slug: "graphic-designs",
    kind: "collection",
    title: "Graphic designs",
    eyebrow: "Portfolio collection · Graphic design",
    category: "Collection",
    services: ["Graphic Design"],
    image: homeCover("Graphics", "Marketing graphics: a recipe poster, an ID verification flyer, an app user guide and an entry kiosk"),
    summary: "Marketing and print graphics, from posters and flyers to user guides and on-site signage.",
    cta: "View projects",
    meta: { title: "Graphic designs", description: "A collection of marketing and print graphic design by Randy Nene." },
    facts: [],
    sections: [
      {
        title: "Overview",
        body: "A selection of graphic design work, including a recipe poster, an identity verification flyer, an app user guide and an entry kiosk.",
      },
    ],
  },
  {
    slug: "brand-logo",
    kind: "collection",
    title: "Brand logo",
    eyebrow: "Portfolio collection · Brand identity",
    category: "Collection",
    services: ["Graphic Design"],
    image: cover("Logo", "Logo designs on coloured panels: RR Designs, the RN Creative mark with its construction grid and wordmark, Verified Technologies and Coders Interactive"),
    summary: "Logo designs for studios and technology companies.",
    cta: "View projects",
    meta: { title: "Brand logo", description: "A collection of logo and brand identity designs by Randy Nene." },
    facts: [],
    sections: [
      {
        title: "Overview",
        body: "Logo designs for RR Designs, RN Creative, Verified Technologies and Coders Interactive.",
      },
    ],
  },
  {
    slug: "web-development",
    kind: "work",
    title: "Web development",
    eyebrow: "Portfolio work · Web development",
    category: "Web development",
    services: ["Front-End Development"],
    image: cover("Web development", "The RN Creative website: the home page hero, and the About page in a browser window below it"),
    summary: "Websites built with modern front-end tools, from layout to responsive, accessible pages.",
    cta: "View projects",
    meta: { title: "Web development", description: "Front-end web development work by Randy Nene." },
    facts: [],
    sections: [
      {
        title: "Overview",
        body: "Front-end web development work, turning designs into responsive, accessible websites.",
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** The entry after this one, wrapping round, for the next link. */
export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}

/** "Next collection" before a collection, "Next project" before anything else (copy guide v2.0). */
export function nextLabel(project: Project) {
  return project.kind === "collection" ? "Next collection" : "Next project";
}
