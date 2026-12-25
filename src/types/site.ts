export type NavItem = {
  label: string;
  href: string;
};

export type SocialPlatform = "dribbble" | "behance" | "linkedin";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  href: string;
};

export type SiteConfig = {
  name: string;
  description: string;
  tagline: string;
  copyrightYear: number;
  nav: NavItem[];
  cta: NavItem;
  social: SocialLink[];
};
