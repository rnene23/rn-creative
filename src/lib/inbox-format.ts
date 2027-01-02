/*
 * How a reply from the inbox is addressed and written (2027-01-03). Shared by the server (Send) and the browser (the
 * Gmail draft and the email app link), so the three read the same.
 */

type Replyable = { kind: "project" | "brief" | "resume"; name: string; services: string | null; message: string | null; createdAt: string };

const topic = { project: "New project", brief: "Project brief", resume: "Resume request" } as const;

export const REPLY_MAX = 10000;

export function replySubject(m: Replyable) {
  return `Re: ${m.kind === "project" && m.services ? m.services : topic[m.kind]}`;
}

/** The first name, for "Hi …,". */
export const firstName = (name: string) => name.trim().split(/\s+/)[0] ?? name;

const sentOn = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

/** The reply, then their message quoted under it, as an email client does. */
export function replyText(m: Replyable, body: string) {
  const quote = m.message?.trim()
    ? `\n\n---\nOn ${sentOn.format(new Date(m.createdAt))}, ${m.name} wrote:\n${m.message
        .trim()
        .split(/\r?\n/)
        .map((line) => `> ${line}`)
        .join("\n")}`
    : "";
  return `${body.trim()}${quote}`;
}

/** A Gmail compose window in the browser, filled in. */
export function gmailComposeUrl(to: string, subject: string, body: string) {
  const q = (value: string) => encodeURIComponent(value);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${q(to)}&su=${q(subject)}&body=${q(body)}`;
}

export function mailtoUrl(to: string, subject: string, body: string) {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
