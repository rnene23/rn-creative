import { emailMeUrl } from "@/lib/gmail";
import { siteConfig } from "@/config/site";
import data from "@/content/data/contact.json";

// Email links open a new email in Gmail (lib/gmail.ts, 2027-01-03), not the mail app.
const mailto = (subject?: string) => emailMeUrl(subject);

/**
 * Contact page copy, laid out as public/images/Contact.jpg; the text is from the copy guide (2026-12-28) and lives in
 * content/data/contact.json, edited from the dashboard (/dashboard, dev only). The email links are built here from
 * siteConfig.email and each card's subject line.
 */
export const contact = {
  intro: data.intro,
  // details: a value of null is the live local time in timeZone. The coordinates were removed (copy guide, 2026-12-28).
  location: data.location as Omit<typeof data.location, "details"> & { details: { label: string; value: string | null }[] },
  employers: {
    title: data.employers.title,
    body: data.employers.body,
    cta: { label: data.employers.cta.label, href: mailto(data.employers.cta.subject) },
  },
  clients: {
    title: data.clients.title,
    body: data.clients.body,
    // The button opens the Start a project form (components/pages/contact-forms.tsx); it has no email link of its own.
    cta: { label: siteConfig.cta.label },
  },
  email: {
    title: data.email.title,
    body: data.email.body,
    address: siteConfig.email,
    href: mailto(),
    cta: { label: data.email.ctaLabel, href: mailto() },
  },
  // The Start a project and Request my resume dialogs (2027-01-02). The resume email uses the employers button's subject.
  forms: {
    project: data.forms.project,
    resume: { ...data.forms.resume, subject: data.employers.cta.subject },
  },
};
