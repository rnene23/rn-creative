import "server-only";
import nodemailer from "nodemailer";
import { siteConfig } from "@/config/site";
import { dashboardEnabled } from "@/lib/dashboard/guard";

/*
 * Email through the owner's own Gmail over SMTP (approved 2027-01-03), for two things only:
 * - a notification to the owner when a site form is sent (lib/contact-submit.ts), on the live site too;
 * - replies from the dashboard inbox (lib/inbox-actions.ts), under npm run dev only.
 * Mail comes from siteConfig.email and lands in its Sent folder. The Google app password is GMAIL_APP_PASSWORD (needs
 * 2-Step Verification on the account): .env.local locally, and a server-only variable in Vercel. Never NEXT_PUBLIC_.
 */

const password = () => process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "") || null;

/** Whether the inbox can send replies: the password is set and this is the dev server. */
export function mailConfigured() {
  return dashboardEnabled && Boolean(password());
}

export type MailResult = { ok: true } | { ok: false; message: string };

export type MailAttachment = { filename: string; content: Buffer; contentType?: string };

export async function sendMail({
  to,
  subject,
  text,
  replyTo,
  attachments,
}: {
  to: string;
  subject: string;
  text: string;
  replyTo?: { name: string; address: string };
  /** Inbox replies only (lib/inbox-actions.ts). */
  attachments?: MailAttachment[];
}): Promise<MailResult> {
  const pass = password();
  if (!pass) return { ok: false, message: "GMAIL_APP_PASSWORD is not set." };
  try {
    const transport = nodemailer.createTransport({ service: "gmail", auth: { user: siteConfig.email, pass } });
    await transport.sendMail({ from: { name: siteConfig.name, address: siteConfig.email }, to, subject, text, replyTo, attachments });
    return { ok: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "The email could not be sent.";
    // Gmail refuses a wrong or revoked app password with 535.
    return { ok: false, message: /535|Invalid login|Username and Password not accepted/i.test(message) ? "Gmail refused the app password. Check GMAIL_APP_PASSWORD." : message };
  }
}
