"use server";

import { createClient } from "@supabase/supabase-js";
import { siteConfig } from "@/config/site";
import { sendMail } from "@/lib/mail";

/*
 * The site forms' Send (2027-01-03): the home brief and the Contact dialogs call this server action instead of
 * inserting from the browser. It checks the answers, saves the row with the publishable key (visitors still may only
 * insert), then emails the owner a notification through Gmail (lib/mail.ts) with Reply-To set to the visitor, so
 * Reply in Gmail answers them. The notification is best effort: the message is saved either way, and the inbox has it.
 * A filled bot trap (rn_trap) gets a success answer and nothing else.
 */

export type ContactInput = {
  kind: "project" | "brief" | "resume";
  name: string;
  email: string;
  company?: string | null;
  services?: string | null;
  timeline?: string | null;
  message?: string | null;
  trap?: string;
};

export type ContactResult = { ok: true } | { ok: false };

// The table's limits (supabase/migrations).
const limits = { name: 100, email: 254, company: 200, services: 300, timeline: 100, message: 5000 } as const;
const kinds = ["project", "brief", "resume"] as const;
const isEmail = (value: string) => value.length <= limits.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

/** A trimmed string within its limit, null when empty; undefined when it is not a string or too long. */
function field(value: unknown, max: number): string | null | undefined {
  if (value === undefined || value === null) return null;
  if (typeof value !== "string") return undefined;
  const text = value.trim();
  if (text.length > max) return undefined;
  return text || null;
}

const kindTitle = { project: "New project", brief: "Project brief", resume: "Resume request" } as const;

export async function submitContact(input: ContactInput): Promise<ContactResult> {
  if (!input || typeof input !== "object") return { ok: false };
  if (typeof input.trap === "string" && input.trap.trim()) return { ok: true };

  const kind = kinds.find((k) => k === input.kind);
  const name = field(input.name, limits.name);
  const email = field(input.email, limits.email);
  const company = field(input.company, limits.company);
  const services = field(input.services, limits.services);
  const timeline = field(input.timeline, limits.timeline);
  const message = field(input.message, limits.message);
  if (!kind || !name || !email || !isEmail(email) || [company, services, timeline, message].includes(undefined)) return { ok: false };

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return { ok: false };

  try {
    const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const { error } = await supabase.from("contact_messages").insert({ kind, name, email, company, services, timeline, message });
    if (error) {
      console.error("[contact] insert failed:", error.message);
      return { ok: false };
    }
  } catch (error) {
    console.error("[contact] insert failed:", error instanceof Error ? error.message : error);
    return { ok: false };
  }

  const lines = [
    `${kindTitle[kind]} from the site.`,
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    company ? `Company: ${company}` : null,
    services ? `${kind === "brief" ? "Services" : "Project type"}: ${services}` : null,
    timeline ? `Timeline: ${timeline}` : null,
    "",
    message ?? (kind === "resume" ? "They asked for your latest resume." : "No message."),
    "",
    "---",
    "Reply to this email to answer them. It is also in the dashboard inbox.",
  ].filter((line) => line !== null);

  const sent = await sendMail({
    to: siteConfig.email,
    subject: `${kindTitle[kind]}: ${name}${company ? ` (${company})` : ""}`,
    text: lines.join("\n"),
    replyTo: { name, address: email },
  });
  if (!sent.ok) console.error("[contact] notification not sent:", sent.message);
  return { ok: true };
}
