import { documents, iconOptions, projectFields, type DocumentKey, type Field } from "@/lib/dashboard/schema";

/*
 * Checks a whole document against its schema before it is written. Every value must have the type its field says,
 * objects may hold only the keys the schema names, and nothing the schema requires may be missing. The result is a
 * list of problems, each with the path where it is ("home › works.covers › 2 › title").
 */

type Problem = { path: string; message: string };
type Json = unknown;

const isObject = (value: Json): value is Record<string, Json> => typeof value === "object" && value !== null && !Array.isArray(value);

/** The fields that make up each document, as a tree: dotted keys ("hero.title") become nested groups. */
function rootFields(key: DocumentKey): Field[] {
  if (key === "projects") {
    return [
      { kind: "boolean", key: "showWorkDetails", label: "Detail pages" },
      { kind: "list", key: "items", label: "Projects", itemLabel: "project", titleKey: "title", blank: {}, fields: projectFields },
    ];
  }
  return nest(documents[key].sections.flatMap((section) => section.fields));
}

/** Turns dotted keys into groups, so "hero.title" and "hero.intro" both sit in a "hero" group. */
export function nest(fields: Field[]): Field[] {
  const out: Field[] = [];
  const groups = new Map<string, Field[]>();
  for (const field of fields) {
    const dot = field.key.indexOf(".");
    if (dot === -1) {
      out.push(field);
      continue;
    }
    const head = field.key.slice(0, dot);
    let children = groups.get(head);
    if (!children) {
      children = [];
      groups.set(head, children);
      out.push({ kind: "group", key: head, label: head, fields: children });
    }
    children.push({ ...field, key: field.key.slice(dot + 1) } as Field);
  }
  return out.map((field) => (field.kind === "group" && groups.has(field.key) ? { ...field, fields: nest(field.fields) } : field));
}

function checkFields(fields: Field[], value: Json, path: string, problems: Problem[]) {
  if (!isObject(value)) {
    problems.push({ path, message: "should be a group of fields" });
    return;
  }
  const known = new Set(fields.map((field) => field.key));
  for (const key of Object.keys(value)) if (!known.has(key)) problems.push({ path: `${path} › ${key}`, message: "is not a known field" });
  for (const field of fields) {
    const at = `${path} › ${field.key}`;
    if (!(field.key in value)) {
      if (!field.optional) problems.push({ path: at, message: "is missing" });
      continue;
    }
    checkValue(field, value[field.key], at, problems);
  }
}

function checkValue(field: Field, value: Json, path: string, problems: Problem[]) {
  if (value === null) {
    if (!field.nullable) problems.push({ path, message: "needs a value" });
    return;
  }
  const fail = (message: string) => problems.push({ path, message });
  switch (field.kind) {
    case "text":
    case "image":
      if (typeof value !== "string") fail("should be text");
      else if (field.kind === "image" && !value.startsWith("/")) fail("should be a path under public, starting with /");
      return;
    case "number":
      if (typeof value !== "number" || !Number.isFinite(value)) fail("should be a number");
      else if ((field.min !== undefined && value < field.min) || (field.max !== undefined && value > field.max)) fail("is out of range");
      return;
    case "boolean":
      if (typeof value !== "boolean") fail("should be on or off");
      return;
    case "select":
      if (typeof value !== "string" || !field.options.includes(value)) fail(`should be one of ${field.options.join(", ")}`);
      return;
    case "icon":
      if (typeof value !== "string" || !(iconOptions as string[]).includes(value)) fail("should be a known icon");
      return;
    case "multi":
      if (!Array.isArray(value) || value.some((item) => typeof item !== "string" || !field.options.includes(item))) fail("has an unknown option");
      else if (new Set(value).size !== value.length) fail("lists an option twice");
      return;
    case "tuple":
      if (!Array.isArray(value) || value.length !== field.parts.length || value.some((item) => typeof item !== "number" || !Number.isFinite(item))) {
        fail(`should be ${field.parts.length} numbers`);
      }
      return;
    case "strings":
      if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) fail("should be a list of text");
      return;
    case "group":
      checkFields(field.fields, value, path, problems);
      return;
    case "list":
      if (!Array.isArray(value)) {
        fail("should be a list");
        return;
      }
      value.forEach((item, index) => checkFields(field.fields, item, `${path} › ${index + 1}`, problems));
      return;
  }
}

/** Rules a field-by-field check cannot see. */
function checkDocument(key: DocumentKey, value: Record<string, Json>, problems: Problem[]) {
  if (key !== "projects" || !Array.isArray(value.items)) return;
  const seen = new Set<string>();
  value.items.forEach((item, index) => {
    if (!isObject(item)) return;
    const at = `projects › ${index + 1}`;
    const slug = item.slug;
    if (typeof slug === "string") {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) problems.push({ path: `${at} › slug`, message: "should be lowercase letters, numbers and dashes" });
      if (seen.has(slug)) problems.push({ path: `${at} › slug`, message: `is used twice (${slug})` });
      seen.add(slug);
    }
    if (Array.isArray(item.gallery)) {
      item.gallery.forEach((slide, slideIndex) => {
        if (!isObject(slide)) return;
        const both = "crop" in slide && "image" in slide;
        const neither = !("crop" in slide) && !("image" in slide);
        if (both || neither) problems.push({ path: `${at} › gallery › ${slideIndex + 1}`, message: "needs a cover close-up or its own picture, not both" });
      });
    }
  });
}

export function validateDocument(key: DocumentKey, value: Json): Problem[] {
  const problems: Problem[] = [];
  checkFields(rootFields(key), value, key, problems);
  if (isObject(value)) checkDocument(key, value, problems);
  return problems;
}

export type { Problem };
