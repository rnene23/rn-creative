import "server-only";
import { createClient } from "@supabase/supabase-js";
import { connection } from "next/server";
import { cache } from "react";
import { dashboardEnabled } from "@/lib/dashboard/guard";

/*
 * The dashboard inbox (2027-01-03): the rows the site's forms insert into contact_messages. Visitors may only insert,
 * so reading, marking and deleting use the Supabase secret key, on the server only and only under npm run dev (the
 * dashboard's guard). The key is SUPABASE_SECRET_KEY in .env.local: never NEXT_PUBLIC_, and never set on Vercel.
 */

export const messageKinds = ["project", "brief", "resume"] as const;
export type MessageKind = (typeof messageKinds)[number];

export type InboxReply = { id: string; body: string; method: "email" | "gmail"; createdAt: string; /** File names sent with it. */ attachments: string[] };

export type InboxMessage = {
  id: string;
  kind: MessageKind;
  name: string;
  email: string;
  company: string | null;
  services: string | null;
  timeline: string | null;
  message: string | null;
  createdAt: string;
  readAt: string | null;
  /** Oldest first. */
  replies: InboxReply[];
};

export type InboxResult =
  | { ok: true; messages: InboxMessage[] }
  | { ok: false; reason: "disabled" | "no-key" | "error"; message: string };

type Row = {
  id: string;
  kind: string | null;
  name: string;
  email: string;
  company: string | null;
  services: string | null;
  timeline: string | null;
  message: string | null;
  created_at: string;
  read_at: string | null;
  contact_replies: { id: string; body: string; method: string; created_at: string; attachments?: string[] | null }[] | null;
};

const LIMIT = 500;

/** The secret-key client, or null when the key or the URL is not set. */
export function inboxClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!dashboardEnabled || !url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    // Never a stored response: after a change, a reload showed the old rows (the dev server reused an earlier read).
    global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
  });
}

const toKind = (kind: string | null): MessageKind => (messageKinds as readonly string[]).includes(kind ?? "") ? (kind as MessageKind) : "brief";

/** Newest first, up to 500. Once per request: the sidebar, the overview and the inbox page share it. */
export const getInbox = cache(async (): Promise<InboxResult> => {
  // The rows change without a deploy: always read them at request time.
  await connection();
  if (!dashboardEnabled) return { ok: false, reason: "disabled", message: "The inbox only works under npm run dev." };
  const client = inboxClient();
  if (!client) {
    return { ok: false, reason: "no-key", message: "Add SUPABASE_SECRET_KEY to .env.local, then restart npm run dev." };
  }
  try {
    const { data, error } = await client
      .from("contact_messages")
      .select("id, kind, name, email, company, services, timeline, message, created_at, read_at, contact_replies(*)")
      .order("created_at", { ascending: false })
      .limit(LIMIT)
      .returns<Row[]>();
    if (error) return { ok: false, reason: "error", message: error.message };
    return {
      ok: true,
      messages: (data ?? []).map((row) => ({
        id: row.id,
        kind: toKind(row.kind),
        name: row.name,
        email: row.email,
        company: row.company,
        services: row.services,
        timeline: row.timeline,
        message: row.message,
        createdAt: row.created_at,
        readAt: row.read_at,
        replies: (row.contact_replies ?? [])
          .map((reply) => ({ id: reply.id, body: reply.body, method: reply.method === "email" ? ("email" as const) : ("gmail" as const), createdAt: reply.created_at, attachments: reply.attachments ?? [] }))
          .sort((a, b) => a.createdAt.localeCompare(b.createdAt)),
      })),
    };
  } catch (error) {
    return { ok: false, reason: "error", message: error instanceof Error ? error.message : "The inbox could not be loaded." };
  }
});

/** Unread messages, or null when the inbox cannot be read. */
export async function getUnreadCount() {
  const inbox = await getInbox();
  return inbox.ok ? inbox.messages.filter((message) => !message.readAt).length : null;
}
