import "server-only";
import { createHash } from "node:crypto";
import { readdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { connection } from "next/server";
import { documentKeys, type DocumentKey } from "@/lib/dashboard/schema";

/*
 * Reads and writes src/content/data/*.json. Only the dashboard's server code uses this, and only in dev
 * (lib/dashboard/guard.ts). Writes go to a temporary file first and are then renamed over the original, so a page
 * never reads a half-written file.
 */

const dataDir = path.join(process.cwd(), "src", "content", "data");
const publicDir = path.join(process.cwd(), "public");

export type StoredDocument<T = unknown> = { key: DocumentKey; value: T; hash: string };

const hashOf = (raw: string) => createHash("sha1").update(raw).digest("hex").slice(0, 12);

const fileOf = (key: DocumentKey) => {
  if (!documentKeys.includes(key)) throw new Error(`Unknown document: ${key}`);
  return path.join(dataDir, `${key}.json`);
};

/** A document as it is on disk now, with a hash to spot edits made elsewhere (in the code) before saving. */
export async function readDocument<T = unknown>(key: DocumentKey): Promise<StoredDocument<T>> {
  await connection();
  const raw = await readFile(fileOf(key), "utf8");
  return { key, value: JSON.parse(raw) as T, hash: hashOf(raw) };
}

export async function readAllDocuments() {
  const entries = await Promise.all(documentKeys.map(async (key) => [key, await readDocument(key)] as const));
  return Object.fromEntries(entries) as Record<DocumentKey, StoredDocument>;
}

/** Writes a document, formatted as the repo keeps it (2 spaces, a final newline). Returns the new hash. */
export async function writeDocument(key: DocumentKey, value: unknown) {
  const file = fileOf(key);
  const raw = `${JSON.stringify(value, null, 2)}\n`;
  const temp = `${file}.${process.pid}.tmp`;
  await writeFile(temp, raw, "utf8");
  await rename(temp, file);
  return hashOf(raw);
}

export async function currentHash(key: DocumentKey) {
  return hashOf(await readFile(fileOf(key), "utf8"));
}

export type ImageFile = { src: string; folder: string; name: string };

const imageExtensions = /\.(avif|gif|jpe?g|png|svg|webp)$/i;

/** Every picture under public/images, for the image picker. The dashboard's own reference shots are left out. */
export async function listImages(): Promise<ImageFile[]> {
  await connection();
  const root = path.join(publicDir, "images");
  const entries = await readdir(root, { recursive: true, withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && imageExtensions.test(entry.name))
    .map((entry) => {
      const relative = path.relative(publicDir, path.join(entry.parentPath, entry.name)).split(path.sep).join("/");
      const folder = path.relative(root, entry.parentPath).split(path.sep).join("/");
      return { src: `/${relative}`, folder: folder || "images", name: entry.name };
    })
    .filter((image) => !image.folder.startsWith("Dashboard"))
    .sort((a, b) => a.folder.localeCompare(b.folder) || a.name.localeCompare(b.name));
}

/** Whether a public path points at a file that exists. */
export async function publicFileExists(src: string) {
  if (!src.startsWith("/")) return false;
  const file = path.join(publicDir, ...src.split("/").filter(Boolean));
  if (!file.startsWith(publicDir)) return false;
  try {
    return (await stat(file)).isFile();
  } catch {
    return false;
  }
}

/** When a content file was last written. */
export async function modifiedAt(key: DocumentKey) {
  return (await stat(fileOf(key))).mtime;
}
