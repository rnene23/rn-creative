"use server";

import { refresh } from "next/cache";
import { dashboardEnabled } from "@/lib/dashboard/guard";
import { inboxClient } from "@/lib/inbox";
import { REPLY_MAX, replySubject, replyText } from "@/lib/inbox-format";
import { sendMail } from "@/lib/mail";

export type InboxActionResult = { ok: true } | { ok: false; message: string };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Server actions can be called by any POST, so each checks for itself: dev only, the key set, real row ids. */
function prepare(ids: string[]): { error: string } | { client: NonNullable<ReturnType<typeof inboxClient>> } {
  if (!dashboardEnabled) return { error: "The inbox only works under npm run dev." };
  if (!Array.isArray(ids) || ids.length === 0 || ids.length > 500 || !ids.every((id) => typeof id === "string" && UUID.test(id))) {
    return { error: "Unknown message." };
  }
  const client = inboxClient();
  if (!client) return { error: "Add SUPABASE_SECRET_KEY to .env.local, then restart npm run dev." };
  return { client };
}

/** Marks messages read (now) or unread. */
export async function setMessagesRead(ids: string[], read: boolean): Promise<InboxActionResult> {
  const ready = prepare(ids);
  if ("error" in ready) return { ok: false, message: ready.error };
  const { error } = await ready.client
    .from("contact_messages")
    .update({ read_at: read ? new Date().toISOString() : null })
    .in("id", ids);
  if (error) return { ok: false, message: error.message };
  return { ok: true };
}

/** Deletes messages for good. */
export async function deleteMessages(ids: string[]): Promise<InboxActionResult> {
  const ready = prepare(ids);
  if ("error" in ready) return { ok: false, message: ready.error };
  const { error } = await ready.client.from("contact_messages").delete().in("id", ids);
  if (error) return { ok: false, message: error.message };
  refresh();
  return { ok: true };
}

export type ReplyResult = { ok: true; note?: string } | { ok: false; message: string };

const cleanBody = (body: unknown) => (typeof body === "string" ? body.trim() : "");

/** Sends a reply from the inbox through Gmail, then saves it under the message. */
export async function sendReply(id: string, body: string): Promise<ReplyResult> {
  const ready = prepare([id]);
  if ("error" in ready) return { ok: false, message: ready.error };
  const text = cleanBody(body);
  if (!text || text.length > REPLY_MAX) return { ok: false, message: "Write a reply first (up to 10,000 characters)." };

  const { data: m, error: readError } = await ready.client
    .from("contact_messages")
    .select("kind, name, email, services, message, created_at")
    .eq("id", id)
    .maybeSingle<{ kind: string | null; name: string; email: string; services: string | null; message: string | null; created_at: string }>();
  if (readError) return { ok: false, message: readError.message };
  if (!m) return { ok: false, message: "That message is gone." };

  const message = { kind: (["project", "brief", "resume"].includes(m.kind ?? "") ? m.kind : "brief") as "project" | "brief" | "resume", name: m.name, services: m.services, message: m.message, createdAt: m.created_at };
  const sent = await sendMail({ to: m.email, subject: replySubject(message), text: replyText(message, text) });
  if (!sent.ok) return sent;

  // No refresh() here: it kept the action from answering the page. The reply box refreshes the page itself.
  const { error } = await ready.client.from("contact_replies").insert({ message_id: id, body: text, method: "email" });
  // The email is out either way; only the copy in the inbox is missing.
  return error ? { ok: true, note: `Sent, but the copy was not saved here: ${error.message}` } : { ok: true };
}

/** Saves a reply that was opened as a Gmail draft (it is sent from Gmail, not from here). */
export async function logGmailReply(id: string, body: string): Promise<ReplyResult> {
  const ready = prepare([id]);
  if ("error" in ready) return { ok: false, message: ready.error };
  const text = cleanBody(body);
  if (!text || text.length > REPLY_MAX) return { ok: false, message: "Write a reply first (up to 10,000 characters)." };
  const { error } = await ready.client.from("contact_replies").insert({ message_id: id, body: text, method: "gmail" });
  if (error) return { ok: false, message: error.message };
  refresh();
  return { ok: true };
}
