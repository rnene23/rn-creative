import { siteConfig } from "@/config/site";

/** About page copy. Facts not supplied yet are null and show as [Add …] placeholders. */
export const about = {
  eyebrow: "About",
  title: "Designer first, building what I design.",
  intro:
    "I'm Randy Nene, a multidisciplinary designer crafting meaningful digital experiences. I'm expanding into front-end development so that what I design launches the way it was designed.",
  servicesTitle: "What I do",
  processTitle: "How I work",
  toolsTitle: "Tools I use",
  // Tools this site is designed and built with.
  tools: ["Figma", "Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Motion"],
  experienceTitle: "Experience",
  // TODO: add real roles. Three empty rows keep the layout visible until then.
  experience: [
    { role: null, company: null, years: null },
    { role: null, company: null, years: null },
    { role: null, company: null, years: null },
  ] as { role: string | null; company: string | null; years: string | null }[],
  // TODO: point to the resume PDF (e.g. /resume.pdf) once it exists.
  resume: { label: "Request my resume", href: siteConfig.cta.href },
};
