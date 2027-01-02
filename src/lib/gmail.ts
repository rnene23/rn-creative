import { siteConfig } from "@/config/site";

/*
 * Email links open Gmail (2027-01-03, the user's choice over mailto, which does nothing without a mail app): a new
 * email in Gmail in the browser, filled in. Open them in a new tab (gmailLinkProps).
 */

/** A Gmail new-email window, filled in. */
export function gmailComposeUrl(to: string, subject = "", body = "") {
  const q = (value: string) => encodeURIComponent(value);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${q(to)}${subject ? `&su=${q(subject)}` : ""}${body ? `&body=${q(body)}` : ""}`;
}

/** A new email to the site's address (siteConfig.email). */
export const emailMeUrl = (subject?: string, body?: string) => gmailComposeUrl(siteConfig.email, subject, body);

/** For every link made with these: Gmail opens in a new tab. */
export const gmailLinkProps = { target: "_blank", rel: "noopener noreferrer" } as const;
