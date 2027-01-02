"use client";

import { ArrowDown, ArrowUp, ChevronDown, ChevronRight, ImageIcon, Plus, Trash2, X } from "lucide-react";
import { createElement, useId, useState, type ReactNode } from "react";
import { move } from "@/components/dashboard/editor/path";
import type { ImageFile } from "@/components/dashboard/editor/image-picker";
import { ImagePicker } from "@/components/dashboard/editor/image-picker";
import { MonoLabel } from "@/components/dashboard/ui";
import { contentIcon } from "@/content/icons";
import { iconOptions, type Field } from "@/lib/dashboard/schema";
import { cn } from "@/lib/utils";

/*
 * One control per field kind. Each gets the field's value and returns a new one through onChange; undefined takes an
 * optional field away, null clears a nullable one.
 */

type Json = unknown;
type Props = { field: Field; value: Json; onChange: (value: Json) => void; images: ImageFile[]; /** A list that is its card's heading. */ headline?: boolean };

export const inputClass =
  "w-full min-w-0 rounded-md bg-dash-inset px-3 text-ui text-brand-ink outline-none transition-shadow duration-500 ease-smooth placeholder:text-subtle-foreground focus:bg-white focus:ring-2 focus:ring-ring";

const iconButton =
  "grid size-8 shrink-0 place-items-center rounded-md text-subtle-foreground outline-none hover:bg-dash-panel hover:text-brand-ink focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-30";

const isObject = (value: Json): value is Record<string, Json> => typeof value === "object" && value !== null && !Array.isArray(value);

/** A field's label, hint and the clear or remove switch for nullable and optional fields. */
function FieldShell({ field, id, children, onClear, clearLabel, className }: { field: Field; id: string; children: ReactNode; onClear?: () => void; clearLabel?: string; className?: string }) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", field.wide && "md:col-span-2", className)}>
      <div className="flex min-h-5 items-center justify-between gap-2">
        <label htmlFor={id} className="text-ui font-medium text-brand-ink">
          {field.label}
        </label>
        {onClear ? (
          <button type="button" onClick={onClear} className="flex items-center gap-1 rounded-sm text-micro text-subtle-foreground outline-none hover:text-brand-ink focus-visible:ring-2 focus-visible:ring-ring">
            <X className="size-3" />
            {clearLabel}
          </button>
        ) : null}
      </div>
      {children}
      {field.hint ? <p className="text-micro text-subtle-foreground">{field.hint}</p> : null}
    </div>
  );
}

/** The value a field starts with when it is set or added. */
function emptyValue(field: Field): Json {
  switch (field.kind) {
    case "text":
    case "image":
      return "";
    case "number":
      return 0;
    case "boolean":
      return false;
    case "select":
      return field.options[0];
    case "icon":
      return "Shapes";
    case "multi":
    case "strings":
    case "list":
      return [];
    case "tuple":
      return field.parts.map(() => 0);
    case "group":
      return Object.fromEntries(field.fields.filter((child) => !child.optional).map((child) => [child.key, child.nullable ? null : emptyValue(child)]));
  }
}

/** Renders a field, with its Add or Set state when it is optional and absent or nullable and null. */
export function FieldControl(props: Props) {
  const { field, value, onChange } = props;
  const id = useId();

  if (value === undefined && field.optional) {
    return (
      <Placeholder field={field} id={id} label={`Add ${field.label.toLowerCase()}`} onAdd={() => onChange(emptyValue(field))} />
    );
  }
  if (value === null && field.nullable) {
    return <Placeholder field={field} id={id} label="Not set · add" onAdd={() => onChange(emptyValue(field))} />;
  }

  const clear = field.optional ? () => onChange(undefined) : field.nullable ? () => onChange(null) : undefined;
  const clearLabel = field.optional ? "Remove" : "Clear";

  if (field.kind === "group") return <GroupControl {...props} id={id} onClear={clear} clearLabel={clearLabel} />;
  if (field.kind === "list") return <ListControl {...props} id={id} onClear={clear} clearLabel={clearLabel} />;

  return (
    <FieldShell field={field} id={id} onClear={clear} clearLabel={clearLabel}>
      <Input {...props} id={id} />
    </FieldShell>
  );
}

function Placeholder({ field, id, label, onAdd }: { field: Field; id: string; label: string; onAdd: () => void }) {
  return (
    <FieldShell field={field} id={id}>
      <button
        id={id}
        type="button"
        onClick={onAdd}
        className="flex h-9 items-center gap-2 rounded-md border border-dashed border-border px-3 text-left text-ui text-subtle-foreground outline-none hover:border-brand-ink hover:text-brand-ink focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Plus className="size-3.5" />
        {label}
      </button>
    </FieldShell>
  );
}

function Input({ field, value, onChange, images, id }: Props & { id: string }) {
  switch (field.kind) {
    case "text": {
      const text = typeof value === "string" ? value : "";
      const className = cn(inputClass, field.mono && "font-mono");
      return field.multiline ? (
        <textarea id={id} value={text} placeholder={field.placeholder} onChange={(event) => onChange(event.target.value)} rows={2} className={cn(className, "field-sizing-content min-h-16 resize-none py-2 leading-relaxed")} />
      ) : (
        <input id={id} value={text} placeholder={field.placeholder} onChange={(event) => onChange(event.target.value)} className={cn(className, "h-9")} />
      );
    }
    case "number":
      return (
        <input
          id={id}
          type="number"
          inputMode="decimal"
          step={field.step ?? 1}
          min={field.min}
          max={field.max}
          value={typeof value === "number" ? value : ""}
          onChange={(event) => onChange(event.target.value === "" ? (field.nullable ? null : 0) : Number(event.target.value))}
          className={cn(inputClass, "h-9 font-mono")}
        />
      );
    case "boolean": {
      const on = value === true;
      return (
        <button id={id} type="button" role="switch" aria-checked={on} onClick={() => onChange(!on)} className="flex h-9 items-center gap-3 self-start rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span className={cn("relative h-6 w-10 rounded-full transition-colors duration-500 ease-smooth", on ? "bg-brand-ink" : "bg-dash-inset")}>
            <span className={cn("absolute top-1 left-1 size-4 rounded-full shadow-dash-raised transition-transform duration-500 ease-smooth", on ? "translate-x-4 bg-brand-lime" : "bg-white")} />
          </span>
          <span className="text-ui text-brand-ink">{on ? (field.on ?? "On") : (field.off ?? "Off")}</span>
        </button>
      );
    }
    case "select":
      return (
        <span className="relative">
          <select id={id} value={String(value)} onChange={(event) => onChange(event.target.value)} className={cn(inputClass, "h-9 appearance-none pr-8")}>
            {field.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-subtle-foreground" />
        </span>
      );
    case "multi": {
      const chosen = Array.isArray(value) ? (value as string[]) : [];
      return (
        <div id={id} role="group" aria-label={field.label} className="flex flex-wrap gap-1.5">
          {field.options.map((option) => {
            const on = chosen.includes(option);
            return (
              <button
                key={option}
                type="button"
                aria-pressed={on}
                onClick={() => onChange(on ? chosen.filter((item) => item !== option) : field.options.filter((item) => item === option || chosen.includes(item)))}
                className={cn("smooth-chip h-8 rounded-full px-3 text-ui font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "bg-brand-ink text-white" : "bg-dash-inset text-muted-foreground hover:text-brand-ink")}
              >
                {option}
              </button>
            );
          })}
        </div>
      );
    }
    case "icon":
      return <IconPicker id={id} value={String(value)} onChange={onChange} />;
    case "image":
      return <ImageInput id={id} value={typeof value === "string" ? value : ""} onChange={onChange} images={images} />;
    case "tuple": {
      const parts = Array.isArray(value) ? (value as number[]) : [];
      return (
        <div id={id} role="group" aria-label={field.label} className="grid grid-cols-3 gap-2">
          {field.parts.map((part, index) => (
            <label key={part} className="flex items-center gap-2 rounded-md bg-dash-inset pl-3 focus-within:ring-2 focus-within:ring-ring">
              <MonoLabel>{part}</MonoLabel>
              <input
                type="number"
                value={parts[index] ?? 0}
                onChange={(event) => onChange(parts.map((item, itemIndex) => (itemIndex === index ? Number(event.target.value || 0) : item)))}
                className="h-9 w-full min-w-0 bg-transparent pr-2 font-mono text-ui outline-none"
              />
            </label>
          ))}
        </div>
      );
    }
    case "strings":
      return <StringsInput id={id} field={field} value={Array.isArray(value) ? (value as string[]) : []} onChange={onChange} />;
    default:
      return null;
  }
}

/** A content icon by its stored name. */
function NamedIcon({ name, className }: { name: string; className?: string }) {
  return createElement(contentIcon(name), { className });
}

function IconPicker({ id, value, onChange }: { id: string; value: string; onChange: (value: Json) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button id={id} type="button" aria-expanded={open} onClick={() => setOpen((state) => !state)} className={cn(inputClass, "flex h-9 items-center gap-2 text-left")}>
        <span className="grid size-6 place-items-center rounded-sm bg-brand-ink text-brand-lime">
          <NamedIcon name={value} className="size-3.5" />
        </span>
        <span className="flex-1 font-mono text-micro">{value}</span>
        <ChevronDown className="size-4 text-subtle-foreground" />
      </button>
      {open ? (
        <div role="listbox" aria-label="Icons" className="absolute top-10 left-0 z-20 grid w-[min(18rem,100%)] grid-cols-[repeat(auto-fill,2.5rem)] justify-between gap-1 rounded-xl bg-white p-2 shadow-soft-lg">
          {iconOptions.map((name) => {
            return (
              <button
                key={name}
                type="button"
                role="option"
                aria-selected={name === value}
                title={name}
                aria-label={name}
                onClick={() => {
                  onChange(name);
                  setOpen(false);
                }}
                className={cn("grid size-10 place-items-center rounded-md outline-none hover:bg-dash-panel focus-visible:ring-2 focus-visible:ring-ring", name === value && "bg-brand-ink text-brand-lime hover:bg-brand-ink")}
              >
                <NamedIcon name={name} className="size-4" />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

function ImageInput({ id, value, onChange, images }: { id: string; value: string; onChange: (value: Json) => void; images: ImageFile[] }) {
  const [picking, setPicking] = useState(false);
  const known = images.some((image) => image.src === value);
  return (
    // In a narrow card the path takes its own row under the preview and Choose, so it stays readable (2027-01-02).
    <div className="@container">
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => setPicking(true)}
        aria-label="Choose an image"
        className="grid h-14 w-20 shrink-0 place-items-center overflow-hidden rounded-md bg-dash-inset outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element -- a small preview of any file under public
          <img src={value} alt="" className="size-full object-cover" />
        ) : (
          <ImageIcon className="size-4 text-subtle-foreground" />
        )}
      </button>
      <div className="flex min-w-0 flex-1 flex-col gap-1 @max-sm:order-last @max-sm:basis-full">
        <input id={id} value={value} onChange={(event) => onChange(event.target.value)} placeholder="/images/…" className={cn(inputClass, "h-9 font-mono text-micro")} />
        {value && !known ? (
          <span className="flex items-center gap-1.5 text-micro text-muted-foreground">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-signal-red" />
            Not found under public/images
          </span>
        ) : null}
      </div>
      <button type="button" onClick={() => setPicking(true)} className="smooth-chip h-9 shrink-0 rounded-full bg-white px-3 text-ui font-medium text-brand-ink shadow-dash-raised outline-none focus-visible:ring-2 focus-visible:ring-ring">
        Choose
      </button>
      <ImagePicker open={picking} onOpenChange={setPicking} images={images} value={value} onPick={(src) => onChange(src)} />
    </div>
    </div>
  );
}

function StringsInput({ id, field, value, onChange }: { id: string; field: Extract<Field, { kind: "strings" }>; value: string[]; onChange: (value: Json) => void }) {
  const long = value.some((item) => item.length > 60);
  const itemLabel = field.itemLabel ?? "item";
  return (
    <div id={id} role="group" aria-label={field.label} className="flex flex-col gap-1.5">
      {value.map((item, index) => (
        <div key={index} className="flex items-start gap-1.5">
          <MonoLabel className="w-6 shrink-0 pt-2.5 text-right">{String(index + 1).padStart(2, "0")}</MonoLabel>
          {long ? (
            <textarea aria-label={`${field.label} ${index + 1}`} value={item} onChange={(event) => onChange(value.map((entry, entryIndex) => (entryIndex === index ? event.target.value : entry)))} className={cn(inputClass, "field-sizing-content min-h-9 resize-none py-2 leading-relaxed")} />
          ) : (
            <input aria-label={`${field.label} ${index + 1}`} value={item} onChange={(event) => onChange(value.map((entry, entryIndex) => (entryIndex === index ? event.target.value : entry)))} className={cn(inputClass, "h-9")} />
          )}
          <button type="button" aria-label={`Move item ${index + 1} up`} disabled={index === 0} onClick={() => onChange(move(value, index, index - 1))} className={iconButton}>
            <ArrowUp className="size-4" />
          </button>
          <button type="button" aria-label={`Move item ${index + 1} down`} disabled={index === value.length - 1} onClick={() => onChange(move(value, index, index + 1))} className={iconButton}>
            <ArrowDown className="size-4" />
          </button>
          <button type="button" aria-label={`Remove ${itemLabel} ${index + 1}`} onClick={() => onChange(value.filter((_, entryIndex) => entryIndex !== index))} className={iconButton}>
            <Trash2 className="size-4" />
          </button>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...value, ""])} className="ml-7 flex h-8 items-center gap-1.5 self-start rounded-full px-2 text-ui font-medium text-muted-foreground outline-none hover:bg-dash-panel hover:text-brand-ink focus-visible:ring-2 focus-visible:ring-ring">
        <Plus className="size-3.5" />
        Add {itemLabel}
      </button>
    </div>
  );
}

/** The fields of an object, in a two-column grid. */
export function FieldGrid({ fields, value, onChange, images }: { fields: Field[]; value: Json; onChange: (value: Json) => void; images: ImageFile[] }) {
  const object = isObject(value) ? value : {};
  return (
    <div className="grid gap-x-4 gap-y-4 md:grid-cols-2">
      {fields.map((field) => (
        <FieldControl
          key={field.key}
          field={field}
          value={object[field.key]}
          images={images}
          onChange={(next) => {
            const copy = { ...object };
            if (next === undefined) delete copy[field.key];
            else copy[field.key] = next;
            onChange(copy);
          }}
        />
      ))}
    </div>
  );
}

function GroupControl({ field, value, onChange, images, onClear, clearLabel }: Props & { id: string; onClear?: () => void; clearLabel?: string }) {
  if (field.kind !== "group") return null;
  return (
    <fieldset className={cn("min-w-0 rounded-xl bg-dash-panel/70 p-4", field.wide && "md:col-span-2")}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <legend className="contents">
          <MonoLabel className="text-muted-foreground">{field.label}</MonoLabel>
        </legend>
        {onClear ? (
          <button type="button" onClick={onClear} className="flex items-center gap-1 rounded-sm text-micro text-subtle-foreground outline-none hover:text-brand-ink focus-visible:ring-2 focus-visible:ring-ring">
            <X className="size-3" />
            {clearLabel}
          </button>
        ) : null}
      </div>
      <FieldGrid fields={field.fields} value={value} onChange={onChange} images={images} />
      {field.hint ? <p className="mt-3 text-micro text-subtle-foreground">{field.hint}</p> : null}
    </fieldset>
  );
}

/** A list as rows: number, title, move and remove; a row opens to its fields. */
export function ListControl({ field, value, onChange, images, onClear, clearLabel, headline }: Props & { id: string; onClear?: () => void; clearLabel?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  if (field.kind !== "list") return null;
  const items = Array.isArray(value) ? value : [];

  return (
    <div className={cn("min-w-0", field.wide && "md:col-span-2")}>
      <div className={cn("flex items-center justify-between gap-2", headline ? "mb-4" : "mb-2")}>
        {headline ? (
          <h2 className="flex items-center gap-2 font-heading text-body font-semibold text-brand-ink">
            {field.label}
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-dash-inset px-1.5 font-mono text-micro font-medium text-subtle-foreground">{items.length}</span>
          </h2>
        ) : (
          <span className="flex items-center gap-2">
            <MonoLabel className="text-muted-foreground">{field.label}</MonoLabel>
            <MonoLabel>{items.length}</MonoLabel>
          </span>
        )}
        <span className="flex items-center gap-1">
          {onClear ? (
            <button type="button" onClick={onClear} className="flex h-8 items-center gap-1 rounded-full px-2 text-micro text-subtle-foreground outline-none hover:text-brand-ink focus-visible:ring-2 focus-visible:ring-ring">
              <X className="size-3" />
              {clearLabel}
            </button>
          ) : null}
          {field.fixed ? null : (
            <button
              type="button"
              onClick={() => {
                onChange([...items, structuredClone(field.blank)]);
                setOpen(items.length);
              }}
              className="smooth-chip flex h-8 items-center gap-1.5 rounded-full bg-white px-3 text-ui font-medium text-brand-ink shadow-dash-raised outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Plus className="size-3.5" />
              Add {field.itemLabel}
            </button>
          )}
        </span>
      </div>
      {field.hint ? <p className="mb-2 text-micro text-subtle-foreground">{field.hint}</p> : null}
      {/* In a narrow card a row puts its title on its own line and the buttons under it (2027-01-02: titles cut to ~7 letters). */}
      <ol className="@container divide-y divide-dash-line rounded-xl ring-1 ring-dash-line">
        {items.length === 0 ? <li className="px-4 py-5 text-center text-ui text-subtle-foreground">No {field.itemLabel}s yet.</li> : null}
        {items.map((item, index) => {
          const title = isObject(item) ? item[field.titleKey] : undefined;
          const expanded = open === index;
          return (
            <li key={index} className={cn(expanded && "bg-white")}>
              <div className="flex flex-wrap items-center justify-end gap-x-2 px-3 py-2">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : index)}
                  className="flex min-w-0 flex-1 items-center gap-3 rounded-md py-1 text-left @max-sm:basis-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <MonoLabel className="w-6 shrink-0">{String(index + 1).padStart(2, "0")}</MonoLabel>
                  <span className={cn("min-w-0 flex-1 truncate text-ui font-medium", title ? "text-brand-ink" : "text-subtle-foreground")}>{typeof title === "string" && title ? title : `Untitled ${field.itemLabel}`}</span>
                  <ChevronRight className={cn("size-4 shrink-0 text-subtle-foreground transition-transform duration-500 ease-smooth", expanded && "rotate-90")} />
                </button>
                {field.fixed ? null : (
                  <>
                    <button type="button" aria-label={`Move ${field.itemLabel} ${index + 1} up`} disabled={index === 0} onClick={() => onChange(move(items, index, index - 1))} className={iconButton}>
                      <ArrowUp className="size-4" />
                    </button>
                    <button type="button" aria-label={`Move ${field.itemLabel} ${index + 1} down`} disabled={index === items.length - 1} onClick={() => onChange(move(items, index, index + 1))} className={iconButton}>
                      <ArrowDown className="size-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${field.itemLabel} ${index + 1}`}
                      onClick={() => {
                        onChange(items.filter((_, itemIndex) => itemIndex !== index));
                        setOpen(null);
                      }}
                      className={iconButton}
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </>
                )}
              </div>
              {expanded ? (
                <div className="px-4 pt-1 pb-4 sm:pl-12">
                  <FieldGrid fields={field.fields} value={item} images={images} onChange={(next) => onChange(items.map((entry, itemIndex) => (itemIndex === index ? next : entry)))} />
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
