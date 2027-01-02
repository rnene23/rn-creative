"use client";

import { ArrowLeft, Check, Copy, ExternalLink, Inbox as InboxIcon, Mail, MailOpen, Paperclip, Reply, Search, Send, Trash2, TriangleAlert, X } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { smooth, motionTokens } from "@/components/motion/tokens";
import { inputClass } from "@/components/dashboard/editor/fields";
import { Banner, Card, DashButton, Dot, MonoLabel, PageHeader, StatusPill } from "@/components/dashboard/ui";
import { deleteMessages, logGmailReply, sendReply, setMessagesRead } from "@/lib/inbox-actions";
import { ATTACH_MAX_BYTES, REPLY_MAX, attachmentProblem, fileSize, firstName, gmailComposeUrl, mailtoUrl, replySubject, replyText } from "@/lib/inbox-format";
import type { InboxMessage, InboxResult, MessageKind } from "@/lib/inbox";
import { cn } from "@/lib/utils";

/*
 * The dashboard inbox (2027-01-03): what the site's forms sent, newest first. The list (tabs, search) sits beside the
 * open message; below lg the list and the message take turns. Opening an unread message marks it read. Changes show
 * at once and are undone if the server refuses them; the server action then refreshes the page's data.
 */

const kindLabel: Record<MessageKind, string> = { project: "Quick message", brief: "Project brief", resume: "Resume request" };

type Filter = "all" | "unread" | "projects" | "resume";
const filters: { id: Filter; label: string; test: (m: InboxMessage) => boolean }[] = [
  { id: "all", label: "All", test: () => true },
  { id: "unread", label: "Unread", test: (m) => !m.readAt },
  { id: "projects", label: "Projects", test: (m) => m.kind !== "resume" },
  { id: "resume", label: "Resume", test: (m) => m.kind === "resume" },
];

const fullDate = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
const shortDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
const clock = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });

/** Today: the time. This year: day and month. Older: the short date with the year. */
function when(iso: string, now: Date) {
  const date = new Date(iso);
  if (date.toDateString() === now.toDateString()) return clock.format(date);
  if (date.getFullYear() === now.getFullYear()) return shortDate.format(date);
  return `${shortDate.format(date)} ${date.getFullYear()}`;
}

/** The first line of the message, else the services and timeline. The company is shown before it already. */
const preview = (m: InboxMessage) =>
  m.message?.trim() || [m.services, m.timeline].filter(Boolean).join(" · ") || (m.kind === "resume" ? "Wants your latest resume" : "No message");

type Override = { readAt?: string | null; deleted?: boolean };

export function InboxView({ result, initialId, canSend }: { result: InboxResult; initialId?: string; canSend: boolean }) {
  if (!result.ok) return <InboxUnavailable result={result} />;
  return <InboxLoaded messages={result.messages} initialId={initialId} canSend={canSend} />;
}

function InboxLoaded({ messages: source, initialId, canSend }: { messages: InboxMessage[]; initialId?: string; canSend: boolean }) {
  const [overrides, setOverrides] = useState<Record<string, Override>>({});
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(initialId ?? null);
  const [problem, setProblem] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const now = useMemo(() => new Date(), []);

  const messages = useMemo(
    () => source.filter((m) => !overrides[m.id]?.deleted).map((m) => (overrides[m.id] && "readAt" in overrides[m.id] ? { ...m, readAt: overrides[m.id].readAt ?? null } : m)),
    [source, overrides],
  );
  const unread = messages.filter((m) => !m.readAt).length;
  const needle = query.trim().toLowerCase();
  const active = filters.find((f) => f.id === filter) ?? filters[0];
  const shown = messages.filter(
    (m) => active.test(m) && (!needle || [m.name, m.email, m.company, m.message, m.services].some((v) => v?.toLowerCase().includes(needle))),
  );
  const open = messages.find((m) => m.id === openId) ?? null;

  /** Applies a change at once, then asks the server; puts it back if the server says no. */
  const apply = (ids: string[], change: Override, run: () => Promise<{ ok: true } | { ok: false; message: string }>) => {
    const before = Object.fromEntries(ids.map((id) => [id, overrides[id]]));
    setOverrides((list) => ({ ...list, ...Object.fromEntries(ids.map((id) => [id, { ...list[id], ...change }])) }));
    setProblem(null);
    startTransition(async () => {
      const outcome = await run();
      if (!outcome.ok) {
        setOverrides((list) => {
          const next = { ...list };
          for (const id of ids) {
            if (before[id]) next[id] = before[id];
            else delete next[id];
          }
          return next;
        });
        setProblem(outcome.message);
      }
    });
  };

  const markRead = (ids: string[], read: boolean) =>
    apply(ids, { readAt: read ? new Date().toISOString() : null }, () => setMessagesRead(ids, read));
  const remove = (id: string) => {
    const index = shown.findIndex((m) => m.id === id);
    const next = shown[index + 1] ?? shown[index - 1] ?? null;
    setOpenId(next?.id ?? null);
    apply([id], { deleted: true }, () => deleteMessages([id]));
  };

  const openMessage = (m: InboxMessage) => {
    setOpenId(m.id);
    if (!m.readAt) markRead([m.id], true);
  };

  // Opened from a link (?m=…): mark it read once, on the server; its refresh brings the new state.
  const opened = useRef(false);
  useEffect(() => {
    if (opened.current || !initialId) return;
    opened.current = true;
    const m = source.find((item) => item.id === initialId);
    if (m && !m.readAt) void setMessagesRead([m.id], true);
  }, [initialId, source]);

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        crumbs={["Inbox"]}
        title="Inbox"
        meta={
          <>
            <span>
              {messages.length} {messages.length === 1 ? "message" : "messages"}
            </span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1.5">
              <Dot tone={unread ? "ok" : "idle"} />
              {unread} unread
            </span>
          </>
        }
        actions={
          <DashButton disabled={unread === 0} onClick={() => markRead(messages.filter((m) => !m.readAt).map((m) => m.id), true)}>
            <MailOpen className="size-4" />
            Mark all read
          </DashButton>
        }
      />

      {problem ? (
        <Banner icon={<TriangleAlert />} tone="white" className="mb-4" actions={<DashButton tone="ghost" onClick={() => setProblem(null)}>Dismiss</DashButton>}>
          That change did not save: {problem}
        </Banner>
      ) : null}

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <Card className={cn("p-3 sm:p-3", open && "max-lg:hidden")}>
          <LayoutGroup id="inbox-filter">
            <div role="group" aria-label="Show" className="grid grid-cols-4 rounded-full bg-dash-inset/85 p-1 shadow-dash-track">
              {filters.map((f) => {
                const on = f.id === filter;
                const count = messages.filter(f.test).length;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setFilter(f.id)}
                    className={cn(
                      "relative flex h-8 items-center justify-center gap-1 rounded-full px-2 text-ui font-medium outline-none transition-colors duration-600 ease-smooth focus-visible:ring-2 focus-visible:ring-ring",
                      on ? "text-brand-ink" : "text-subtle-foreground hover:text-brand-ink",
                    )}
                  >
                    {on ? <motion.span layoutId="inbox-filter" transition={smooth(motionTokens.duration.settle)} className="absolute inset-0 rounded-full bg-white shadow-dash-raised" /> : null}
                    <span className="relative">{f.label}</span>
                    <span className="relative font-mono text-micro text-subtle-foreground">{count}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <label className="relative mt-3 block">
            <span className="sr-only">Search messages</span>
            <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-subtle-foreground" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, email or text" className={cn(inputClass, "h-9 pl-9")} />
          </label>

          {shown.length === 0 ? (
            <div className="grid place-items-center gap-2 px-4 py-14 text-center">
              <span className="grid size-10 place-items-center rounded-tile bg-dash-panel text-subtle-foreground">
                <InboxIcon className="size-5" strokeWidth={1.75} />
              </span>
              <p className="text-ui text-muted-foreground">{messages.length === 0 ? "No messages yet. They arrive here from the site's forms." : "Nothing matches."}</p>
            </div>
          ) : (
            <ul aria-label="Messages" className="mt-3 flex flex-col gap-0.5">
              {shown.map((m) => {
                const current = m.id === openId;
                return (
                  <li key={m.id}>
                    <button
                      type="button"
                      onClick={() => openMessage(m)}
                      aria-current={current ? "true" : undefined}
                      className={cn(
                        "grid w-full grid-cols-[0.5rem_minmax(0,1fr)_auto] items-start gap-x-2.5 gap-y-0.5 rounded-xl px-3 py-2.5 text-left outline-none transition-colors duration-500 ease-smooth hover:bg-dash-panel focus-visible:ring-2 focus-visible:ring-ring",
                        current && "bg-dash-panel",
                      )}
                    >
                      <span className="pt-1.5">{m.readAt ? <span className="sr-only">Read</span> : <><Dot tone="ink" /><span className="sr-only">Unread</span></>}</span>
                      <span className={cn("truncate text-ui text-brand-ink", !m.readAt && "font-semibold")}>{m.name}</span>
                      <span className="flex items-center gap-1.5 font-mono text-micro text-subtle-foreground" suppressHydrationWarning>
                        {m.replies.length ? (
                          <>
                            <Reply aria-hidden="true" className="size-3" />
                            <span className="sr-only">Replied,</span>
                          </>
                        ) : null}
                        {when(m.createdAt, now)}
                      </span>
                      <span aria-hidden="true" />
                      <span className="col-span-2 truncate text-micro text-muted-foreground">
                        <span className="font-medium text-brand-ink/80">{kindLabel[m.kind]}</span>
                        {m.company ? ` · ${m.company}` : ""} · {preview(m)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        {open ? (
          <MessageDetail
            key={open.id}
            message={open}
            canSend={canSend}
            onBack={() => setOpenId(null)}
            onToggleRead={() => markRead([open.id], !open.readAt)}
            onDelete={() => remove(open.id)}
          />
        ) : (
          <Card className="grid min-h-80 place-items-center text-center max-lg:hidden">
            <div className="grid justify-items-center gap-2">
              <span className="grid size-10 place-items-center rounded-tile bg-dash-panel text-subtle-foreground">
                <Mail className="size-5" strokeWidth={1.75} />
              </span>
              <p className="text-ui text-muted-foreground">Pick a message to read it.</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

function MessageDetail({
  message: m,
  canSend,
  onBack,
  onToggleRead,
  onDelete,
}: {
  message: InboxMessage;
  canSend: boolean;
  onBack: () => void;
  onToggleRead: () => void;
  onDelete: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const composer = useRef<HTMLTextAreaElement>(null);
  useEffect(() => title.current?.focus({ preventScroll: true }), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(m.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // No clipboard: the address is shown and linked.
    }
  };

  const rows: [string, string | null][] = [
    ["Company", m.company],
    [m.kind === "brief" ? "Services" : "Project type", m.kind === "resume" ? null : m.services],
    ["Timeline", m.timeline],
    ["Received", fullDate.format(new Date(m.createdAt))],
  ];

  return (
    <Card aria-labelledby={`message-${m.id}`} className="min-h-80">
      <button type="button" onClick={onBack} className="mb-4 inline-flex h-8 items-center gap-1.5 rounded-full px-2 text-ui font-medium text-muted-foreground outline-none hover:text-brand-ink focus-visible:ring-2 focus-visible:ring-ring lg:hidden">
        <ArrowLeft className="size-4" />
        All messages
      </button>

      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="flex flex-wrap items-center gap-2">
            <StatusPill tone={m.kind === "resume" ? "ink" : "ok"}>{kindLabel[m.kind]}</StatusPill>
            {m.replies.length ? <StatusPill tone="idle">Replied</StatusPill> : null}
          </span>
          <h2 id={`message-${m.id}`} ref={title} tabIndex={-1} className="mt-3 font-heading text-title text-brand-ink outline-none">
            {m.name}
          </h2>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-ui">
            <a href={`mailto:${m.email}`} className="rounded-sm font-mono text-brand-ink underline-offset-2 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
              {m.email}
            </a>
            <button type="button" onClick={copy} className="grid size-7 place-items-center rounded-full text-subtle-foreground outline-none hover:bg-dash-panel hover:text-brand-ink focus-visible:ring-2 focus-visible:ring-ring">
              {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
              <span className="sr-only">{copied ? "Copied" : "Copy email address"}</span>
            </button>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <DashButton tone="ink" onClick={() => composer.current?.focus()}>
            <Reply className="size-4" />
            Reply
          </DashButton>
          <DashButton onClick={onToggleRead}>
            {m.readAt ? <Mail className="size-4" /> : <MailOpen className="size-4" />}
            {m.readAt ? "Mark unread" : "Mark read"}
          </DashButton>
        </div>
      </header>

      <dl className="mt-5 divide-y divide-dashed divide-border border-y border-dashed border-border">
        {rows
          .filter(([, value]) => value)
          .map(([label, value]) => (
            <div key={label} className="flex items-baseline justify-between gap-4 py-2.5">
              <dt className="text-ui text-muted-foreground">{label}</dt>
              <dd className="text-right text-ui text-brand-ink" suppressHydrationWarning>
                {value}
              </dd>
            </div>
          ))}
      </dl>

      <div className="mt-5">
        <MonoLabel>Message</MonoLabel>
        <p className="mt-2 rounded-xl bg-dash-panel p-4 text-small leading-relaxed whitespace-pre-wrap text-brand-ink">
          {m.message?.trim() || <span className="text-subtle-foreground">No message. {m.kind === "resume" ? "They asked for your latest resume." : ""}</span>}
        </p>
      </div>

      {m.replies.length ? (
        <div className="mt-5">
          <MonoLabel>Your replies</MonoLabel>
          <ol className="mt-2 grid gap-2">
            {m.replies.map((reply) => (
              <li key={reply.id} className="ml-6 rounded-xl p-4 ring-1 ring-border ring-inset">
                <p className="flex flex-wrap items-center justify-between gap-2 font-mono text-micro text-subtle-foreground">
                  <span className="flex items-center gap-1.5">
                    {reply.method === "email" ? <Send className="size-3" /> : <ExternalLink className="size-3" />}
                    {reply.method === "email" ? "SENT FROM THE INBOX" : "OPENED IN GMAIL"}
                  </span>
                  <span suppressHydrationWarning>{fullDate.format(new Date(reply.createdAt))}</span>
                </p>
                <p className="mt-2 text-small leading-relaxed whitespace-pre-wrap text-brand-ink">{reply.body}</p>
                {reply.attachments.length ? (
                  <ul aria-label="Attachments" className="mt-3 flex flex-wrap gap-1.5">
                    {reply.attachments.map((name, i) => (
                      <li key={i} className="flex max-w-full items-center gap-1.5 rounded-full bg-dash-panel px-2.5 py-1 text-micro text-muted-foreground">
                        <Paperclip aria-hidden="true" className="size-3 shrink-0" />
                        <span className="truncate">{name}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      <ReplyComposer message={m} canSend={canSend} textarea={composer} />

      <footer className="mt-6 flex flex-wrap items-center justify-end gap-2 border-t border-dash-line pt-4">
        {confirming ? (
          <>
            <p className="mr-auto text-ui text-brand-ink" role="alert">
              Delete this message{m.replies.length ? " and your replies" : ""} for good?
            </p>
            <DashButton tone="ghost" onClick={() => setConfirming(false)}>
              Cancel
            </DashButton>
            <DashButton tone="ink" onClick={onDelete}>
              <Trash2 className="size-4" />
              Delete
            </DashButton>
          </>
        ) : (
          <DashButton tone="ghost" onClick={() => setConfirming(true)}>
            <Trash2 className="size-4" />
            Delete
          </DashButton>
        )}
      </footer>
    </Card>
  );
}

type ReplyStatus = { tone: "ok" | "bad"; text: string } | null;

/**
 * Write a reply under the message. Send (with GMAIL_APP_PASSWORD set) emails it from your Gmail and saves it here;
 * Open in Gmail fills in a Gmail draft in a new tab and saves it here; the email app link opens the default mail
 * app and saves nothing. The box starts with "Hi <first name>," and their message is quoted under the reply.
 * Attachments (Attach, or drop files on the box) go with Send only; their names are saved with the reply.
 */
function ReplyComposer({ message: m, canSend, textarea }: { message: InboxMessage; canSend: boolean; textarea: React.RefObject<HTMLTextAreaElement | null> }) {
  const greeting = `Hi ${firstName(m.name)},\n\n`;
  const [body, setBody] = useState(greeting);
  const [status, setStatus] = useState<ReplyStatus>(null);
  // The reply actions do not call refresh() (it kept them from answering, so the box stayed on "Sending..."); the
  // page is refreshed here once a reply is saved, to show it under the message.
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [dropping, setDropping] = useState(false);
  const picker = useRef<HTMLInputElement>(null);
  const addFiles = (list: FileList | null) => {
    if (!list?.length || !canSend) return;
    const key = (f: File) => `${f.name}|${f.size}|${f.lastModified}`;
    setFiles((current) => {
      const seen = new Set(current.map(key));
      return [...current, ...Array.from(list).filter((f) => !seen.has(key(f)))];
    });
    setStatus(null);
  };
  const fileProblem = attachmentProblem(files);
  const totalSize = files.reduce((sum, f) => sum + f.size, 0);
  const run = async (action: () => Promise<void>) => {
    setPending(true);
    try {
      await action();
    } catch {
      setStatus({ tone: "bad", text: "The dev server could not be reached. Try again." });
    } finally {
      setPending(false);
    }
  };
  const written = body.trim().length > 0 && body.trim() !== greeting.trim();
  const subject = replySubject(m);
  const full = replyText(m, body);

  const send = () => {
    if (!written || pending || fileProblem) return;
    setStatus(null);
    const form = new FormData();
    form.set("id", m.id);
    form.set("body", body);
    for (const file of files) form.append("files", file);
    void run(async () => {
      const result = await sendReply(form);
      if (result.ok) {
        setBody(greeting);
        setFiles([]);
        setStatus({ tone: "ok", text: result.note ?? `Sent to ${m.email}. It is in your Gmail Sent folder too.` });
        router.refresh();
      } else setStatus({ tone: "bad", text: result.message });
    });
  };

  const openGmail = () => {
    if (!written) return;
    window.open(gmailComposeUrl(m.email, subject, full), "_blank", "noopener,noreferrer");
    setStatus(null);
    void run(async () => {
      const result = await logGmailReply(m.id, body);
      if (result.ok) {
        setBody(greeting);
        setStatus({ tone: "ok", text: files.length ? "Opened in Gmail. Add the files there (a link cannot carry them), then press Send; a copy is saved here." : "Opened in Gmail. Press Send there; a copy is saved here." });
        router.refresh();
      } else setStatus({ tone: "bad", text: `Opened in Gmail, but the copy was not saved here: ${result.message}` });
    });
  };

  return (
    <section
      aria-label={`Reply to ${m.name}`}
      className={cn("mt-5 rounded-xl bg-dash-panel p-3", dropping && "ring-2 ring-ring")}
      onDragOver={(e) => {
        if (!canSend || !e.dataTransfer.types.includes("Files")) return;
        e.preventDefault();
        setDropping(true);
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDropping(false);
      }}
      onDrop={(e) => {
        if (!canSend) return;
        e.preventDefault();
        setDropping(false);
        addFiles(e.dataTransfer.files);
      }}
    >
      <label className="block">
        <span className="flex flex-wrap items-center justify-between gap-2 px-1">
          <MonoLabel>Reply</MonoLabel>
          <span className="truncate text-micro text-subtle-foreground">
            To {m.email} · {subject}
          </span>
        </span>
        <textarea
          ref={textarea}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && canSend) {
              e.preventDefault();
              send();
            }
          }}
          maxLength={REPLY_MAX}
          rows={6}
          className="mt-2 block w-full resize-y rounded-lg bg-white p-3 text-small leading-relaxed text-brand-ink shadow-dash-raised outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>
      {m.message ? <p className="mt-2 px-1 text-micro text-subtle-foreground">Their message is quoted under your reply.</p> : null}

      {files.length ? (
        <div className="mt-3 px-1">
          <ul aria-label="Attachments" className="flex flex-wrap gap-1.5">
            {files.map((file, i) => (
              <li key={`${file.name}-${file.lastModified}-${i}`} className="flex max-w-full items-center gap-1.5 rounded-full bg-white py-1 pr-1 pl-2.5 text-micro text-brand-ink shadow-dash-raised">
                <Paperclip aria-hidden="true" className="size-3 shrink-0 text-muted-foreground" />
                <span className="truncate">{file.name}</span>
                <span className="shrink-0 text-subtle-foreground">{fileSize(file.size)}</span>
                <button
                  type="button"
                  aria-label={`Remove ${file.name}`}
                  disabled={pending}
                  onClick={() => setFiles((current) => current.filter((_, j) => j !== i))}
                  className="grid size-5 shrink-0 place-items-center rounded-full text-muted-foreground outline-none hover:bg-dash-panel hover:text-brand-ink focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X aria-hidden="true" className="size-3" />
                </button>
              </li>
            ))}
          </ul>
          <p className={cn("mt-1.5 text-micro", fileProblem ? "text-destructive" : "text-subtle-foreground")} aria-live="polite">
            {fileProblem ?? `${files.length} ${files.length === 1 ? "file" : "files"} · ${fileSize(totalSize)} of ${fileSize(ATTACH_MAX_BYTES)}. Sent with Send only.`}
          </p>
        </div>
      ) : null}

      <p aria-live="polite" className={cn("px-1 text-ui empty:hidden", status && "mt-3", status?.tone === "bad" ? "text-destructive" : "text-brand-ink")}>
        {status?.text ?? ""}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <DashButton tone="ink" disabled={!canSend || !written || pending || Boolean(fileProblem)} onClick={send} title={canSend ? "Send (Ctrl Enter)" : undefined}>
          <Send className="size-4" />
          {pending ? "Sending..." : "Send"}
        </DashButton>
        <DashButton disabled={!written || pending} onClick={openGmail}>
          <ExternalLink className="size-4" />
          Open in Gmail
        </DashButton>
        <DashButton tone="ghost" disabled={!canSend || pending} onClick={() => picker.current?.click()} title={canSend ? "Attach files (or drop them here)" : "Attachments need GMAIL_APP_PASSWORD"}>
          <Paperclip className="size-4" />
          Attach
        </DashButton>
        <input
          ref={picker}
          type="file"
          multiple
          hidden
          tabIndex={-1}
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <a
          href={mailtoUrl(m.email, subject, full)}
          className="ml-auto rounded-sm px-1 text-ui text-muted-foreground underline-offset-2 outline-none hover:text-brand-ink hover:underline focus-visible:ring-2 focus-visible:ring-ring"
        >
          Email app
        </a>
      </div>
      {!canSend ? (
        <p className="mt-3 px-1 text-micro text-subtle-foreground">
          To send from here, add <code className="font-mono">GMAIL_APP_PASSWORD</code> to .env.local and restart npm run dev.
        </p>
      ) : null}
    </section>
  );
}

function InboxUnavailable({ result }: { result: Extract<InboxResult, { ok: false }> }) {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader crumbs={["Inbox"]} title="Inbox" meta={<span>Messages from the site&apos;s forms</span>} />
      <Card>
        <Banner icon={<TriangleAlert />}>
          {result.reason === "no-key" ? "The inbox needs your Supabase secret key to read the messages." : `The inbox could not be loaded: ${result.message}`}
        </Banner>
        {result.reason === "no-key" ? (
          <ol className="mt-5 grid gap-3 text-ui text-brand-ink">
            {[
              <>In Supabase, open Project Settings, then API Keys, and copy the secret key (it starts with sb_secret_).</>,
              <>
                Add it to <code className="font-mono">.env.local</code> as <code className="font-mono">SUPABASE_SECRET_KEY=</code> followed by the key. Keep it
                there only: not in Vercel, and never with a NEXT_PUBLIC_ name.
              </>,
              <>Restart npm run dev, then open the inbox again.</>,
            ].map((step, index) => (
              <li key={index} className="flex gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-dash-panel font-mono text-micro">{index + 1}</span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        ) : null}
      </Card>
    </div>
  );
}
