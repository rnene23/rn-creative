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

/** A Gmail compose window in the browser, filled in (lib/gmail.ts). */
export { gmailComposeUrl } from "@/lib/gmail";

export function mailtoUrl(to: string, subject: string, body: string) {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/*
 * Attachments on a reply (2027-01-03). They go with Send only (a Gmail draft link cannot carry files). Gmail takes up
 * to 25 MB per message after encoding, which grows files by about a third, so the files may add up to 18 MB. The server
 * action's body limit (next.config.ts, dev only) leaves room for that. Gmail refuses the blocked types outright.
 */
export const ATTACH_MAX_FILES = 10;
export const ATTACH_MAX_BYTES = 18 * 1024 * 1024;
const blockedTypes = new Set(
  "ade adp apk appx appxbundle bat cab chm cmd com cpl dll dmg ex_ exe hta ins isp iso jar js jse lib lnk mde msc msi msix msixbundle msp mst nsh pif ps1 scr sct shb sys vb vbe vbs vxd wsc wsf wsh".split(" "),
);

export function fileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** Why these files cannot go with a reply, or null when they can. */
export function attachmentProblem(files: { name: string; size: number }[]) {
  if (files.length > ATTACH_MAX_FILES) return `Attach up to ${ATTACH_MAX_FILES} files.`;
  const blocked = files.find((file) => blockedTypes.has(file.name.split(".").pop()?.toLowerCase() ?? ""));
  if (blocked) return `Gmail does not allow files like ${blocked.name}. Send a link instead.`;
  const empty = files.find((file) => file.size === 0);
  if (empty) return `${empty.name} is empty.`;
  const total = files.reduce((sum, file) => sum + file.size, 0);
  if (total > ATTACH_MAX_BYTES) return `The files come to ${fileSize(total)}; Gmail takes up to ${fileSize(ATTACH_MAX_BYTES)}. Send a link for large files.`;
  return null;
}
