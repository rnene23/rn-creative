import type { IconItem } from "@/content/home";

/** White card with an ink icon tile (64px, lime icon), title and body. */
export function IconCard({ item }: { item: IconItem }) {
  const Icon = item.icon;
  return (
    <article className="h-full rounded-lg bg-card p-6">
      <div className="grid size-16 place-items-center rounded-lg bg-brand-ink text-brand-lime">
        <Icon className="size-7" strokeWidth={1.75} aria-hidden="true" />
      </div>
      <h3 className="mt-6 text-title">{item.title}</h3>
      <p className="mt-2.5 text-small text-muted-foreground">{item.body}</p>
    </article>
  );
}
