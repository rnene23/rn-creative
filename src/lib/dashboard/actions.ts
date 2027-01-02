"use server";

import { refresh } from "next/cache";
import { dashboardEnabled } from "@/lib/dashboard/guard";
import { documentKeys, type DocumentKey } from "@/lib/dashboard/schema";
import { currentHash, writeDocument } from "@/lib/dashboard/store";
import { validateDocument, type Problem } from "@/lib/dashboard/validate";

export type SaveResult =
  | { ok: true; hash: string; savedAt: string }
  | { ok: false; reason: "disabled" | "conflict" | "invalid" | "error"; message: string; problems?: Problem[] };

/**
 * Saves one content document. Server actions can be called by any POST, so this checks everything itself: dev only,
 * a known document, the file unchanged since the editor loaded it (baseHash), and a value that matches the schema.
 */
export async function saveDocument(key: DocumentKey, value: unknown, baseHash: string): Promise<SaveResult> {
  if (!dashboardEnabled) return { ok: false, reason: "disabled", message: "The dashboard only saves under npm run dev." };
  if (!documentKeys.includes(key)) return { ok: false, reason: "error", message: "Unknown document." };

  try {
    if ((await currentHash(key)) !== baseHash) {
      return {
        ok: false,
        reason: "conflict",
        message: "This file changed on disk since you opened it. Reload to get the latest, then make your change again.",
      };
    }
    const problems = validateDocument(key, value);
    if (problems.length > 0) {
      return { ok: false, reason: "invalid", message: `${problems.length} ${problems.length === 1 ? "field needs" : "fields need"} fixing.`, problems };
    }
    const hash = await writeDocument(key, value);
    refresh();
    return { ok: true, hash, savedAt: new Date().toISOString() };
  } catch (error) {
    return { ok: false, reason: "error", message: error instanceof Error ? error.message : "The file could not be saved." };
  }
}
