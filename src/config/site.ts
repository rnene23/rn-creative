import data from "@/content/data/site.json";
import type { SiteConfig } from "@/types/site";

/**
 * Site name, navigation, CTA and social links, stored in content/data/site.json so the dashboard (/dashboard, dev
 * only) can edit them.
 * - summary: the dark footer's line (page redesign, 2026-12-28 16:09; copy guide, 2026-12-28).
 * - copyrightYear: fixed, not computed, so pages can be prerendered with Cache Components.
 * - email: the public address, as shown in the contact page design (Contact.jpg, 2026-12-27).
 * - social: LinkedIn links to the profile (added 2027-01-02). TODO add the Dribbble and Behance URLs. Until then the
 *   footer shows each of those icons as a "coming soon" placeholder that is not a link (href null).
 */
export const siteConfig = data as SiteConfig;
