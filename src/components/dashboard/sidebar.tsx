"use client";

import { ArrowUpRight, Folder, FolderOpen, Search } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { CommandMenu, type CommandItem } from "@/components/dashboard/command-menu";
import { ModKey } from "@/components/dashboard/mod-key";
import { activeNav, dashNav, type DashNavItem } from "@/components/dashboard/nav";
import { CountBadge, Dot, Kbd, MonoLabel } from "@/components/dashboard/ui";
import { cn } from "@/lib/utils";

export type SidebarData = {
  projects: number;
  /** Unread inbox messages; null when the inbox cannot be read (no secret key). */
  unread: number | null;
  todos: number;
  notes: number;
  showWorkDetails: boolean;
  lastSaved: string;
  byService: { service: string; count: number }[];
  commands: CommandItem[];
};

const timeFormat = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });

function NavRow({ item, current, count, lime }: { item: DashNavItem; current: boolean; count?: number; lime?: boolean }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      aria-current={current ? "page" : undefined}
      className={cn(
        "flex h-9 items-center gap-2.5 rounded-md px-2.5 text-ui font-medium text-muted-foreground outline-none transition-[background-color,box-shadow,color] duration-500 ease-smooth",
        "hover:bg-white/60 hover:text-brand-ink focus-visible:ring-2 focus-visible:ring-ring",
        current && "bg-white text-brand-ink shadow-dash-raised hover:bg-white",
      )}
    >
      <Icon className="size-4 shrink-0" strokeWidth={1.75} />
      <span className="flex-1 truncate">{item.label}</span>
      {count !== undefined ? <CountBadge lime={lime}>{count}</CountBadge> : null}
    </Link>
  );
}

/**
 * The sidebar: the studio card, search (Ctrl K / ⌘K), the places with counts, live status, projects by service, and
 * the owner card. Every number is read from the content files (lib/dashboard/stats.ts).
 */
export function Sidebar({ data }: { data: SidebarData }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const active = activeNav(pathname);
  const [searchOpen, setSearchOpen] = useState(false);
  const service = pathname === "/dashboard/projects" ? searchParams.get("service") : null;

  const counts: Record<string, { count?: number; lime?: boolean }> = {
    overview: { count: data?.todos, lime: Boolean(data?.todos) },
    projects: { count: data?.projects },
    inbox: { count: data?.unread || undefined, lime: Boolean(data?.unread) },
  };

  return (
    <>
    <aside className="hidden w-60 shrink-0 flex-col gap-5 overflow-y-auto rounded-card bg-dash-panel p-3 lg:flex">
      <Link href="/" target="_blank" className="flex items-center gap-3 rounded-md p-1.5 outline-none hover:bg-white/60 focus-visible:ring-2 focus-visible:ring-ring">
        <span className="keep-light grid size-9 shrink-0 place-items-center rounded-md bg-brand-ink shadow-dash-ink">
          {/* eslint-disable-next-line @next/next/no-img-element -- a fixed 18px SVG mark */}
          <img src="/images/logo-icon-on-dark.svg" alt="" className="size-[18px]" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-heading text-ui font-semibold text-brand-ink">RN Creative</span>
          <span className="block truncate text-micro text-subtle-foreground">Content studio</span>
        </span>
        <ArrowUpRight aria-label="Open the site" className="size-4 text-subtle-foreground" />
      </Link>

      <button
        type="button"
        onClick={() => setSearchOpen(true)}
        className="flex h-9 items-center gap-2 rounded-md bg-dash-inset px-2.5 text-left text-ui text-subtle-foreground outline-none hover:text-brand-ink focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Search className="size-4" strokeWidth={1.75} />
        <span className="flex-1">Search</span>
        <Kbd><ModKey />K</Kbd>
      </button>

      <nav aria-label="Workspace" className="flex flex-col gap-0.5">
        <MonoLabel className="mb-1.5 px-2.5">Workspace</MonoLabel>
        {dashNav
          .filter((item) => item.group === "workspace")
          .map((item) => (
            <NavRow key={item.id} item={item} current={item.id === active} {...counts[item.id]} />
          ))}
        <MonoLabel className="mt-4 mb-1.5 px-2.5">Pages</MonoLabel>
        {dashNav
          .filter((item) => item.group === "pages")
          .map((item) => (
            <NavRow key={item.id} item={item} current={item.id === active} />
          ))}
      </nav>

      <div className="flex flex-col gap-0.5">
        <MonoLabel className="mb-1.5 px-2.5">Live</MonoLabel>
        <p className="flex h-8 items-center gap-2.5 px-2.5 text-ui text-muted-foreground">
          <Dot tone="ok" />
          <span className="flex-1">Dev server</span>
          <span className="font-mono text-micro text-subtle-foreground">local</span>
        </p>
        <p className="flex h-8 items-center gap-2.5 px-2.5 text-ui text-muted-foreground">
          <Dot tone={data?.showWorkDetails ? "ok" : "idle"} />
          <span className="flex-1">Detail pages</span>
          <span className="font-mono text-micro text-subtle-foreground">{data ? (data.showWorkDetails ? "live" : "hidden") : "…"}</span>
        </p>
        <p className="flex h-8 items-center gap-2.5 px-2.5 text-ui text-muted-foreground">
          <Dot tone={data && data.todos > 0 ? "bad" : "idle"} />
          <span className="flex-1">Needs you</span>
          <span className="font-mono text-micro text-subtle-foreground">{data?.todos ?? "…"}</span>
        </p>
        <p className="flex h-8 items-center gap-2.5 px-2.5 text-ui text-muted-foreground">
          <Dot tone="ink" />
          <span className="flex-1">Last saved</span>
          <span className="font-mono text-micro text-subtle-foreground" suppressHydrationWarning>
            {data ? timeFormat.format(new Date(data.lastSaved)) : "…"}
          </span>
        </p>
      </div>

      <div>
        <MonoLabel className="mb-1.5 block px-2.5">By service</MonoLabel>
        <div className="rounded-xl bg-dash-inset/70 p-1.5">
          <Link
            href="/dashboard/projects"
            className={cn("flex h-8 items-center gap-2 rounded-md px-2 text-ui font-medium text-brand-ink outline-none hover:bg-white/60 focus-visible:ring-2 focus-visible:ring-ring", active === "projects" && !service && "bg-white/70")}
          >
            <FolderOpen className="size-4 shrink-0" strokeWidth={1.75} />
            <span className="flex-1">All work</span>
            <span className="font-mono text-micro text-subtle-foreground">{data?.projects ?? ""}</span>
          </Link>
          <div className="ml-4 border-l border-border pl-1.5">
            {(data?.byService ?? []).map((row) => (
              <Link
                key={row.service}
                href={`/dashboard/projects?service=${encodeURIComponent(row.service)}`}
                aria-current={service === row.service ? "page" : undefined}
                className={cn("flex h-8 items-center gap-2 rounded-md px-2 text-ui text-muted-foreground outline-none hover:bg-white/60 hover:text-brand-ink focus-visible:ring-2 focus-visible:ring-ring", service === row.service && "bg-white text-brand-ink shadow-dash-raised")}
              >
                <Folder className="size-4 shrink-0" strokeWidth={1.75} />
                <span className="flex-1 truncate">{row.service}</span>
                <span className="font-mono text-micro text-subtle-foreground">{row.count}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-auto flex items-center gap-3 rounded-xl bg-white/70 p-2 shadow-dash-raised">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-dash-inset font-mono text-micro font-semibold text-brand-ink">RN</span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-ui font-medium text-brand-ink">Randy Nene</span>
          <span className="block truncate text-micro text-subtle-foreground">Owner · editing locally</span>
        </span>
      </div>

    </aside>
    {/* Outside the aside: below lg the aside is display:none, and a dialog in it opened unseen and blocked the page. */}
    <CommandMenu open={searchOpen} onOpenChange={setSearchOpen} items={data?.commands ?? []} />
    </>
  );
}

/** The sidebar's place while its numbers load. */
export function SidebarSkeleton() {
  return (
    <aside aria-hidden="true" className="hidden w-60 shrink-0 flex-col gap-3 rounded-card bg-dash-panel p-3 lg:flex">
      <span className="h-12 rounded-md bg-dash-inset/60" />
      <span className="h-9 rounded-md bg-dash-inset" />
      {Array.from({ length: 6 }, (_, index) => (
        <span key={index} className="h-9 rounded-md bg-dash-inset/40" />
      ))}
    </aside>
  );
}
