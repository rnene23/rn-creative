export type NavItem = {
  label: string;
  href: string;
};

export type SocialPlatform = "dribbble" | "behance" | "linkedin";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  /** Profile URL. null until it is supplied: the icon then shows as "coming soon". */
  href: string | null;
};

export type SiteConfig = {
  name: string;
  description: string;
  tagline: string;
  copyrightYear: number;
  nav: NavItem[];
  cta: NavItem;
  /** Public email address: the contact page's email card and mailto links. */
  email: string;
  social: SocialLink[];
};
