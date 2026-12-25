import { siteConfig } from "@/config/site";

/** Home page copy. Text marked TODO is placeholder copy from the design. */
export const hero = {
  title: {
    lead: "Designing",
    highlightOne: "digital",
    highlightTwo: "experiences",
    tail: "that work.",
  },
  intro:
    "I'm Randy Nene, a multidisciplinary designer crafting meaningful digital experiences and expanding my expertise into front-end development to turn my designs into functional digital products.",
  primaryCta: siteConfig.cta,
  secondaryCta: { label: "Explore my work", href: "/work" },
  compare: {
    label: "Compare the dark and light versions of the Recova dashboard",
    before: {
      src: "/images/recova-customers-dark.jpg",
      alt: "Recova customers dashboard, dark theme",
      name: "Dark",
    },
    after: {
      src: "/images/recova-customers-light.jpg",
      alt: "Recova customers dashboard, light theme",
      name: "Light",
    },
    caption: "Drag the divider to compare the dark and light versions.",
  },
};

export const works = {
  title: "My works",
  intro:
    "A selection of my UX/UI, web and branding work. Drag the cards, or let them play, to browse each project.",
};
