/*
 * Fixed choices shared by the content modules and the dashboard. Kept apart from the content (no JSON import), so the
 * dashboard can offer them without loading, and live-reloading on, the data it edits.
 */

/** The services the work page filters by (copy guide v2.0, section 4). Each is a filter on the work page, even with no entries yet. */
export const projectServices = ["UX/UI Design", "Graphic Design", "Front-End Development"] as const;
export type ProjectService = (typeof projectServices)[number];

/**
 * What an entry is (copy guide v2.0, section 4): one project told as a case study, a collection of
 * unrelated screens, or a single piece of work (a design artefact). Collections never get a problem,
 * process or outcome story.
 */
export const projectKinds = ["case-study", "collection", "work"] as const;
export type ProjectKind = (typeof projectKinds)[number];

export const socialPlatforms = ["dribbble", "behance", "linkedin"] as const;
export const jobKinds = ["full-time", "contract"] as const;
