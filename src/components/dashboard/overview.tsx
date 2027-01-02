import { ArrowRight, ArrowUpRight, CircleCheck, CornerDownLeft, Eye, EyeOff, FileText, GripVertical, Inbox, Layers, Shapes } from "lucide-react";
import Link from "next/link";
import { Banner, Card, CardHeader, CardLink, DashLink, Dot, InkKbd, MarkStrip, MonoLabel, PageHeader, StatusPill } from "@/components/dashboard/ui";
import type { DashboardStats, SectionFill } from "@/lib/dashboard/stats";
import type { InboxResult } from "@/lib/inbox";
import { cn } from "@/lib/utils";

const kindIcon = { "case-study": FileText, collection: Layers, work: Shapes } as const;
const docLabel = { home: "Home", about: "About", contact: "Contact", site: "Settings", projects: "Projects" } as const;

const dateFormat = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" });
const timeFormat = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });

/**
 * The content chart (the reference's dot histogram of runs): one column per page section, one dot per field, ink
 * when filled and a hollow ring when empty or not set. Tall sections are scaled so each dot stands for several fields.
 * The section with the most to fill is called out.
 */
function FillChart({ sections }: { sections: SectionFill[] }) {
  const rows = 12;
  const largest = Math.max(...sections.map((section) => section.filled + section.empty));
  const per = Math.max(1, Math.ceil(largest / rows));
  const focus = [...sections].sort((a, b) => b.empty - a.empty)[0];
  // The callout opens away from the nearer edge, so it never runs out of the card.
  const focusRight = sections.indexOf(focus) >= sections.length / 2;
  const groups = sections.reduce<{ doc: SectionFill["doc"]; items: SectionFill[] }[]>((list, section) => {
    const last = list.at(-1);
    if (last && last.doc === section.doc) last.items.push(section);
    else list.push({ doc: section.doc, items: [section] });
    return list;
  }, []);

  return (
    <figure className="min-w-0">
      <div className="scroll-fade-x flex items-end gap-4 overflow-x-auto pt-10 pb-1 lg:min-h-64">
        {groups.map((group) => (
          <div key={group.doc} className="flex min-w-fit flex-col gap-2" style={{ flexGrow: group.items.length }}>
            <div className="flex items-end justify-around gap-1.5 border-b border-dashed border-border pb-2">
              {group.items.map((section) => {
                const filled = Math.round(section.filled / per);
                const empty = Math.ceil(section.empty / per);
                const isFocus = focus && focus.empty > 0 && section === focus;
                return (
                  <Link
                    key={section.section}
                    href={section.href}
                    title={`${docLabel[section.doc]} · ${section.title}: ${section.filled} filled, ${section.empty} empty`}
                    className="group relative flex w-3.5 flex-col-reverse items-center gap-1 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="sr-only">
                      {docLabel[section.doc]} {section.title}: {section.filled} filled, {section.empty} empty
                    </span>
                    {Array.from({ length: filled }, (_, index) => (
                      <span key={`f${index}`} aria-hidden="true" className="size-2.5 rounded-full bg-brand-ink transition-transform duration-500 ease-smooth group-hover:scale-110" />
                    ))}
                    {Array.from({ length: empty }, (_, index) => (
                      <span key={`e${index}`} aria-hidden="true" className="size-2.5 rounded-full ring-[1.5px] ring-subtle-foreground ring-inset" />
                    ))}
                    {isFocus ? (
                      <span aria-hidden="true" className={cn("absolute bottom-full mb-2 flex flex-col", focusRight ? "right-0 items-end" : "left-0 items-start")}>
                        <span className="keep-light flex items-center gap-1.5 rounded-full bg-brand-ink px-2 py-1 font-mono text-micro whitespace-nowrap text-white shadow-dash-ink">
                          <span className="size-1.5 rounded-full bg-brand-lime" />
                          MOST TO FILL · {section.title.toUpperCase()}
                        </span>
                        <span className={cn("h-3 w-px bg-brand-ink", focusRight ? "mr-[6.5px]" : "ml-[6.5px]")} />
                      </span>
                    ) : null}
                  </Link>
                );
              })}
            </div>
            <MonoLabel>{docLabel[group.doc]}</MonoLabel>
          </div>
        ))}
      </div>
      <figcaption className="sr-only">Fields filled by page section. {per > 1 ? `Each dot is ${per} fields.` : "Each dot is one field."}</figcaption>
      {per > 1 ? <MonoLabel className="mt-2 block">1 dot ≈ {per} fields</MonoLabel> : null}
    </figure>
  );
}

const dayFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
/** Today: the time; earlier: the day and month. */
const sentAt = (iso: string) => {
  const date = new Date(iso);
  return date.toDateString() === new Date().toDateString() ? timeFormat.format(date) : dayFormat.format(date);
};

const inboxKind = { project: "Quick message", brief: "Project brief", resume: "Resume request" } as const;

/** New enquiries (2027-01-03): the unread count and the latest three messages, each opening in the inbox. */
function InboxCard({ inbox }: { inbox: InboxResult }) {
  const unread = inbox.ok ? inbox.messages.filter((m) => !m.readAt).length : 0;
  const latest = inbox.ok ? inbox.messages.slice(0, 3) : [];
  return (
    <Card className="mb-4">
      <CardHeader
        title="New enquiries"
        count={inbox.ok ? unread : undefined}
        countLime={unread > 0}
        description={inbox.ok ? `${inbox.messages.length} in the inbox from the site's forms.` : undefined}
        action={
          <CardLink href="/dashboard/inbox">
            Inbox
            <ArrowRight className="size-3.5" />
          </CardLink>
        }
      />
      {!inbox.ok ? (
        <Banner icon={<Inbox />}>{inbox.reason === "no-key" ? "Add SUPABASE_SECRET_KEY to .env.local to read the messages here." : inbox.message}</Banner>
      ) : latest.length === 0 ? (
        <p className="rounded-xl bg-dash-panel p-6 text-center text-ui text-muted-foreground">No messages yet.</p>
      ) : (
        <ul className="grid gap-2 md:grid-cols-3">
          {latest.map((m) => (
            <li key={m.id}>
              <Link href={`/dashboard/inbox?m=${m.id}`} className="flex h-full flex-col gap-1 rounded-xl bg-dash-panel p-3.5 outline-none hover:bg-dash-inset focus-visible:ring-2 focus-visible:ring-ring">
                <span className="flex items-center gap-2">
                  {m.readAt ? null : <Dot tone="ink" />}
                  <span className={cn("min-w-0 flex-1 truncate text-ui text-brand-ink", !m.readAt && "font-semibold")}>{m.name}</span>
                  <span className="font-mono text-micro text-subtle-foreground" suppressHydrationWarning>
                    {sentAt(m.createdAt)}
                  </span>
                </span>
                <span className="truncate text-micro text-muted-foreground">
                  {inboxKind[m.kind]}
                  {m.message ? ` · ${m.message}` : ""}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export function Overview({ stats, now, inbox }: { stats: DashboardStats; now: Date; inbox: InboxResult }) {
  const total = stats.fields.filled + stats.fields.empty;
  const pct = total ? Math.round((stats.fields.filled / total) * 100) : 0;
  const [first, ...rest] = stats.todos;

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        crumbs={["Overview"]}
        title="Overview"
        meta={
          <span suppressHydrationWarning>
            {dateFormat.format(now)} · {timeFormat.format(now)}
          </span>
        }
        actions={
          <>
            <a href="/" target="_blank" rel="noreferrer" className="smooth-chip inline-flex h-9 items-center gap-2 rounded-full bg-white px-4 text-ui font-medium text-brand-ink shadow-dash-raised outline-none focus-visible:ring-2 focus-visible:ring-ring">
              View site
              <ArrowUpRight className="size-4" />
            </a>
            <DashLink tone="ink" href="/dashboard/projects">
              Manage projects
              <ArrowRight className="size-4" />
            </DashLink>
          </>
        }
      />

      <Card className="mb-4">
        <header className="mb-2 flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex flex-wrap items-center gap-x-4 gap-y-1 font-heading text-body font-semibold text-brand-ink">
            Content
            <span className="flex items-center gap-3 font-sans font-normal">
              <span className="flex items-center gap-1.5">
                <Dot tone="ink" />
                <MonoLabel>Filled</MonoLabel>
              </span>
              <span className="flex items-center gap-1.5">
                <Dot tone="idle" />
                <MonoLabel>Empty or not set</MonoLabel>
              </span>
            </span>
          </h2>
          <CardLink href="/dashboard/settings">
            Settings
            <ArrowRight className="size-3.5" />
          </CardLink>
        </header>

        <div className="grid gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
          <div>
            <p className="font-heading text-stat text-brand-ink">{stats.fields.filled}</p>
            <p className="mt-3 flex items-center gap-2">
              <StatusPill attention>{pct}% filled</StatusPill>
              <span className="text-ui text-subtle-foreground">of {total} fields</span>
            </p>
            <p className="mt-3 text-ui text-muted-foreground">
              Fields across the five content files. {stats.fields.empty} are empty or waiting for a value.
            </p>
            <dl className="mt-5 divide-y divide-dashed divide-border border-y border-dashed border-border">
              {[
                ["Projects", String(stats.projects.length)],
                ["Pictures", String(stats.images)],
                ["Needs you", String(stats.todos.length)],
                ["Last saved", timeFormat.format(new Date(stats.lastSaved))],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between py-2.5">
                  <dt className="text-ui text-muted-foreground">{label}</dt>
                  <dd className="font-mono text-ui text-brand-ink" suppressHydrationWarning>
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <FillChart sections={stats.sections} />
        </div>

        <Banner
          icon={stats.showWorkDetails ? <Eye /> : <EyeOff />}
          className="mt-5"
          actions={
            <>
              <DashLink tone="ink" href="/dashboard/projects">
                {stats.showWorkDetails ? "Detail pages are live" : "Review and publish"}
              </DashLink>
              <a href="/work" target="_blank" rel="noreferrer" className="smooth-chip inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-3 text-ui font-medium text-brand-ink shadow-dash-raised outline-none focus-visible:ring-2 focus-visible:ring-ring">
                Work
                <ArrowRight className="size-3.5" />
              </a>
            </>
          }
        >
          {stats.showWorkDetails
            ? `The ${stats.projects.length} project detail pages are live at /work/<slug>.`
            : `The ${stats.projects.length} project detail pages are hidden. The work cards open the Work page until you publish them.`}
        </Banner>
      </Card>

      <InboxCard inbox={inbox} />

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Card>
          <CardHeader
            title="Projects"
            action={
              <CardLink href="/dashboard/projects">
                All {stats.projects.length}
                <ArrowRight className="size-3.5" />
              </CardLink>
            }
          />
          <div className="relative overflow-x-auto">
            <table className="w-full border-collapse text-left sm:min-w-[34rem]">
              <thead>
                <tr>
                  <th scope="col" className="pb-2 font-normal"><MonoLabel>Project</MonoLabel></th>
                  <th scope="col" className="pb-2 font-normal max-sm:hidden"><MonoLabel>Fields</MonoLabel></th>
                  <th scope="col" className="pb-2 font-normal"><MonoLabel>Status</MonoLabel></th>
                </tr>
              </thead>
              <tbody>
                {stats.projects.slice(0, 6).map((row) => {
                  const Icon = kindIcon[row.kind] ?? Shapes;
                  return (
                    <tr key={row.slug} className="border-t border-dash-line">
                      <td className="py-2.5 pr-4 max-sm:w-full max-sm:max-w-0">
                        <Link href={`/dashboard/projects/${row.slug}`} className="group flex items-center gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
                          <Icon className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
                          <span className="min-w-0">
                            <span className="block truncate text-ui font-medium text-brand-ink group-hover:underline group-hover:underline-offset-2">{row.title}</span>
                            <span className="block truncate font-mono text-micro text-subtle-foreground">
                              {row.kind} → {row.category.toLowerCase()}
                            </span>
                          </span>
                        </Link>
                      </td>
                      <td className="py-2.5 pr-4 max-sm:hidden">
                        <MarkStrip marks={row.marks} />
                      </td>
                      <td className="py-2.5">
                        {row.status === "needs-cover" ? <StatusPill tone="bad">Needs cover</StatusPill> : row.status === "close-ups" ? <StatusPill tone="idle">Close-ups</StatusPill> : <StatusPill tone="ok">Ready</StatusPill>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="flex flex-col">
          <CardHeader
            title="Needs you"
            count={stats.todos.length}
            countLime={stats.todos.length > 0}
            action={
              first ? (
                <CardLink href={first.href}>
                  Open first
                  <ArrowRight className="size-3.5" />
                </CardLink>
              ) : null
            }
          />
          {first ? (
            <ol className="flex flex-col gap-2">
              <li className="rounded-xl bg-white p-3.5 shadow-dash-raised">
                <div className="flex items-center gap-2">
                  <GripVertical aria-hidden="true" className="size-3.5 text-subtle-foreground" />
                  <span className="flex items-center gap-1.5 rounded-full bg-dash-panel px-2 py-0.5 font-mono text-micro text-muted-foreground">
                    <CircleCheck className="size-3" />
                    {first.code}
                  </span>
                </div>
                <p className="mt-2 text-ui font-semibold text-brand-ink">{first.title}</p>
                <p className="mt-0.5 text-micro text-subtle-foreground">{first.detail}</p>
                <DashLink tone="ink" href={first.href} className="mt-3 h-8 pr-1.5">
                  Open editor
                  <InkKbd>
                    <CornerDownLeft className="size-3" />
                  </InkKbd>
                </DashLink>
              </li>
              {rest.slice(0, 4).map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="block rounded-xl bg-dash-panel bg-[repeating-linear-gradient(135deg,var(--dash-line)_0_1px,transparent_1px_7px)] p-3.5 outline-none hover:bg-dash-inset focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="flex items-center gap-2">
                      <GripVertical aria-hidden="true" className="size-3.5 text-subtle-foreground" />
                      <span className="flex items-center gap-1.5 rounded-full bg-white/70 px-2 py-0.5 font-mono text-micro text-muted-foreground">
                        <CircleCheck className="size-3" />
                        {item.code}
                      </span>
                    </span>
                    <span className="mt-2 block text-ui font-semibold text-brand-ink">{item.title}</span>
                    <span className="mt-0.5 block text-micro text-subtle-foreground">{item.detail}</span>
                  </Link>
                </li>
              ))}
            </ol>
          ) : (
            <p className="rounded-xl bg-dash-panel p-6 text-center text-ui text-muted-foreground">Nothing is waiting on you.</p>
          )}
          <p className="mt-auto pt-4 font-mono text-micro text-subtle-foreground">
            {stats.todos.length > 5 ? `+${stats.todos.length - 5} more · ` : ""}read from your content files
          </p>
        </Card>
      </div>

      {stats.notes.length > 0 ? (
        <Card className="mt-4">
          <CardHeader title="Notes in the code" count={stats.notes.length} description="TODO notes left in the content modules while building. They need an answer from you, then a code change." />
          <ul className="grid gap-x-6 md:grid-cols-2">
            {stats.notes.map((note) => (
              <li key={`${note.file}:${note.line}`} className={cn("flex min-w-0 items-start gap-3 border-t border-dash-line py-2.5")}>
                <Dot tone="idle" className="mt-1.5" />
                <span className="min-w-0">
                  {note.context ? <span className="block text-micro text-subtle-foreground">{note.context}</span> : null}
                  <span className="block text-ui text-brand-ink">{note.text}</span>
                  <span className="block truncate font-mono text-micro text-subtle-foreground">
                    {note.file}:{note.line}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </Card>
      ) : null}
    </div>
  );
}
