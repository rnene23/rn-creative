import { process, services } from "@/content/home";

/** Contact page copy. */
export const contact = {
  eyebrow: "Contact",
  title: "Let's build something that works.",
  intro:
    "I'm open to freelance projects, collaborations and full-time roles. Tell me what you need and I'll reply by email.",
  channelsTitle: "Ways to reach me",
  // TODO: add the public email address and profile URLs (see src/config/site.ts).
  channels: [
    { label: "Email", value: null, href: null },
    { label: "LinkedIn", value: null, href: null },
    { label: "Dribbble", value: null, href: null },
    { label: "Behance", value: null, href: null },
  ] as { label: string; value: string | null; href: string | null }[],
  briefTitle: "What to include",
  briefIntro: "A few lines on each of these help me reply with a useful answer, not more questions.",
  brief: [
    "What you're building, and who it's for",
    "The goal, and how you'll know it worked",
    "Your timeline, and any fixed launch dates",
    "Your budget range",
    "Links to anything that exists today",
  ],
  faqTitle: "Questions",
  // Answers use only what the site already says.
  faqs: [
    {
      question: "What kind of work do you take on?",
      answer: `${services.items.map((item) => item.title).join(", ")}. ${services.intro}`,
    },
    {
      question: "Are you open to full-time roles?",
      answer: "Yes. I'm open to freelance projects, collaborations and full-time roles.",
    },
    {
      question: "How does a project run?",
      answer: `In six steps: ${process.items.map((item) => item.title.toLowerCase()).join(", ")}. ${process.intro}`,
    },
    {
      question: "Can you build what you design?",
      answer: services.items.find((item) => item.title === "Front-end")?.body ?? "",
    },
  ],
};
