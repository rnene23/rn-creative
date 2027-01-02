"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, Check, Copy, FileText, Mail, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { siteConfig } from "@/config/site";
import { contact } from "@/content/contact";
import { motionTokens, smooth } from "@/components/motion/tokens";
import { ArrowButton } from "@/components/ui/arrow-link";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { EMAIL_MAX, NAME_MAX, ProjectBrief, isEmail } from "@/components/sections/project-brief";
import { Dot } from "@/components/dashboard/ui";
import { formStyles } from "@/components/forms/form-styles";
import { submitContact, type ContactInput } from "@/lib/contact-submit";
import { emailMeUrl, gmailLinkProps } from "@/lib/gmail";
import { cn } from "@/lib/utils";

/*
 * The Contact page's two dialogs (2027-01-02, after the reference contact page's forms, in this site's own look):
 * Start a project (a quick message, or the four-step brief from the home page) and Request my resume. Each is a card
 * in the site's component style (formStyles.card: white in the light theme, paper in the dark one; grey inset fields;
 * the ink button to send, no lime buttons; changed from ink panels on 2027-01-02, the user's request). Sending inserts a row into the Supabase table contact_messages
 * (approved 2027-01-02 for these forms): kind is "project" or "resume" (the brief keeps the default, "brief"). On an
 * error the answers stay and an email link, filled in with them, is offered instead.
 *
 * A click outside does not close a dialog, so a stray click cannot lose what was typed; Escape and the close button do.
 * The project dialog also opens from a link to /contact#start-a-project (the header's Start a project button).
 */

const PROJECT_HASH = "start-a-project";
const s = formStyles.card;
const focusRing = s.focus;
const field = s.field;
const MESSAGE_MAX = 1000;
const COMPANY_MAX = 200;

type Status = "idle" | "sending" | "sent" | "error";

// Opens a new email in Gmail (lib/gmail.ts, 2027-01-03); the links using it open in a new tab.
const mailto = (subject: string, lines: string[]) => emailMeUrl(subject, lines.join("\n"));

/** Sends through the server action (saves the row and emails the owner); false on any failure, the network included. */
async function submit(input: ContactInput) {
  try {
    return (await submitContact(input)).ok;
  } catch {
    return false;
  }
}

/** Sending state for one form: a ref stops double sends. The bot trap goes to the server, which ignores a filled one. */
function useSend() {
  const [status, setStatus] = useState<Status>("idle");
  const busy = useRef(false);
  const send = async (trap: string, row: Omit<ContactInput, "trap">) => {
    if (busy.current || status === "sent") return;
    busy.current = true;
    setStatus("sending");
    const ok = await submit({ ...row, trap });
    busy.current = false;
    setStatus(ok ? "sent" : "error");
  };
  return { status, send };
}

/** The ink dialog panel: eyebrow, title and intro, a close button, then the form. */
function InkDialog({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <DialogContent
      showCloseButton={false}
      onInteractOutside={(e) => e.preventDefault()}
      // Start in the name field, not on the close button.
      onOpenAutoFocus={(e) => {
        const first = (e.currentTarget as HTMLElement).querySelector<HTMLInputElement>("input[name='name']");
        if (first) {
          e.preventDefault();
          first.focus();
        }
      }}
      className={cn(
        "block max-h-[calc(100svh-2rem)] overflow-y-auto overscroll-contain rounded-frame bg-white p-5 text-brand-ink shadow-soft-lg ring-0 sm:max-w-120",
      )}
    >
      <p className="flex items-center gap-2 font-mono text-micro tracking-[0.08em] text-subtle-foreground uppercase">
        <Dot tone="ok" />
        {eyebrow}
      </p>
      <DialogTitle className="mt-3 pr-10 font-heading text-panel leading-tight font-medium text-brand-ink">{title}</DialogTitle>
      <DialogDescription className="mt-2 text-small text-muted-foreground">{intro}</DialogDescription>
      <DialogClose
        className={cn(
          "absolute top-3 right-3 grid size-10 cursor-pointer place-items-center rounded-full bg-dash-panel text-brand-ink transition-colors duration-600 ease-smooth hover:bg-dash-inset",
          focusRing,
        )}
      >
        <X className="size-4.5" aria-hidden="true" />
        <span className="sr-only">Close</span>
      </DialogClose>
      {children}
    </DialogContent>
  );
}

/** Label over a field, as on the home brief. */
function Field({ label, optional, children, className }: { label: string; optional?: boolean; children: React.ReactNode; className?: string }) {
  return (
    <label className={cn("flex min-w-0 flex-col gap-1.5", s.label, className)}>
      <span>
        {label}
        {optional ? <span className="font-normal text-subtle-foreground"> (optional)</span> : null}
      </span>
      {children}
    </label>
  );
}

/** Off-screen field for bots: out of the tab order and hidden from screen readers. */
function Honeypot({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div aria-hidden="true" className="sr-only">
      <label>
        Leave empty
        <input type="text" name="rn_trap" tabIndex={-1} autoComplete="off" data-1p-ignore="" data-lpignore="true" data-bwignore="" data-form-type="other" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}

/** The ink send button (light on the dark theme), as the site's main buttons. */
function SendButton({ sending, label, sendingLabel }: { sending: boolean; label: string; sendingLabel: string }) {
  return (
    // aria-disabled, not disabled, while sending: the button keeps focus, and the send ignores extra presses.
    <button
      type="submit"
      aria-disabled={sending}
      className={cn(
        "group/send smooth-btn inline-flex h-11 cursor-pointer items-center gap-2 rounded-full text-small font-medium aria-disabled:cursor-wait aria-disabled:opacity-70",
        s.send,
        focusRing,
      )}
    >
      {sending ? sendingLabel : label}
      <ArrowRight
        className="size-4 transition-transform duration-600 ease-smooth group-hover/send:translate-x-0.5 motion-reduce:transition-none"
        aria-hidden="true"
      />
    </button>
  );
}

/** The success view that replaces a form; focus moves to its title. */
function Sent({ title, body }: { title: string; body: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={smooth(motionTokens.duration.press * 2)}
      className="mt-6 flex flex-col items-start"
    >
      <span className={cn("flex size-11 items-center justify-center rounded-full", s.successIcon)}>
        <Check className="size-5" aria-hidden="true" />
      </span>
      <h3 ref={(el) => el?.focus({ preventScroll: true })} tabIndex={-1} className="mt-5 font-heading text-title outline-none">
        {title}
      </h3>
      <p className="mt-1.5 text-small text-muted-foreground">{body}</p>
    </motion.div>
  );
}

/** The error line with the filled-in email link. */
function SendError({ text, fallback, href }: { text: string; fallback: string; href: string }) {
  return (
    <p role="alert" className="text-small text-brand-ink">
      {text}{" "}
      <a href={href} {...gmailLinkProps} className={cn("rounded-sm underline underline-offset-3", focusRing)}>
        {fallback}
      </a>
    </p>
  );
}

// ---------------------------------------------------------------- Start a project

const copy = contact.forms.project;

/** Name, email, project type and message on one screen. */
function QuickProjectForm() {
  const id = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState("");
  const [typeMissing, setTypeMissing] = useState(false);
  const typeRef = useRef<HTMLButtonElement>(null);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const { status, send } = useSend();

  if (status === "sent") return <Sent title={copy.status.successTitle} body={copy.status.successBody} />;

  const href = mailto(`${copy.subject}${type ? `: ${type}` : ""}`, [
    `${copy.name.label}: ${name.trim()}`,
    `${copy.email.label}: ${email.trim()}`,
    `${copy.type.label}: ${type}`,
    "",
    message.trim(),
  ]);

  return (
    <form
      aria-label={copy.modes.quick}
      onSubmit={(e) => {
        e.preventDefault();
        // The project type is not a native control, so it is checked here (the browser checks the others first).
        if (!type) {
          setTypeMissing(true);
          typeRef.current?.focus();
          return;
        }
        if (!name.trim() || !isEmail(email.trim()) || !message.trim()) return;
        void send(website, { kind: "project", name: name.trim(), email: email.trim(), services: type, message: message.trim() });
      }}
      className="mt-5 grid gap-4"
    >
      <Honeypot value={website} onChange={setWebsite} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={copy.name.label}>
          <input
            type="text"
            name="name"
            required
            autoComplete="name"
            maxLength={NAME_MAX}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={copy.name.placeholder}
            className={cn("h-11 w-full px-3.5", field)}
          />
        </Field>
        <Field label={copy.email.label}>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            inputMode="email"
            maxLength={EMAIL_MAX}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={copy.email.placeholder}
            className={cn("h-11 w-full px-3.5", field)}
          />
        </Field>
      </div>
      {/* The project type (shadcn Select, 2027-01-03): the trigger is a grey inset field like the others; the list drops
          below it at its width, a white card with the soft shadow, the hovered option on grey and a check on the chosen one.
          Not inside a <label>: the trigger is named by aria-labelledby. */}
      <div className="flex min-w-0 flex-col gap-1.5">
        <span id={`${id}-type`} className={s.label}>
          {copy.type.label}
        </span>
        <Select
          name="type"
          value={type}
          onValueChange={(value) => {
            setType(value);
            setTypeMissing(false);
          }}
        >
          <SelectTrigger
            ref={typeRef}
            aria-labelledby={`${id}-type`}
            aria-invalid={typeMissing || undefined}
            aria-describedby={typeMissing ? `${id}-type-error` : undefined}
            className={cn(
              "w-full cursor-pointer border-0 px-3.5 data-[size=default]:h-11 data-placeholder:text-subtle-foreground dark:bg-dash-inset dark:hover:bg-dash-inset",
              "aria-invalid:ring-3 aria-invalid:ring-destructive/30 [&[data-state=open]>svg]:rotate-180 [&>svg]:size-4 [&>svg]:text-subtle-foreground [&>svg]:transition-transform [&>svg]:duration-500 [&>svg]:ease-smooth",
              field,
            )}
          >
            <SelectValue placeholder={copy.type.placeholder} />
          </SelectTrigger>
          <SelectContent
            position="popper"
            sideOffset={4}
            className="w-(--radix-select-trigger-width) min-w-0 rounded-xl bg-white p-1.5 text-brand-ink shadow-soft-lg ring-brand-ink/5 duration-300 ease-smooth *:data-[position=popper]:min-w-0"
          >
            {copy.type.options.map((option) => (
              <SelectItem
                key={option}
                value={option}
                className="h-10 cursor-pointer rounded-lg pr-9 pl-3 text-small text-brand-ink transition-colors duration-300 ease-smooth focus:bg-dash-panel focus:text-brand-ink data-[state=checked]:font-medium [&>span:first-child]:right-3"
              >
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {typeMissing ? (
          <p id={`${id}-type-error`} className="text-caption text-destructive">
            {copy.type.error}
          </p>
        ) : null}
      </div>
      <Field label={copy.message.label}>
        <textarea
          name="message"
          required
          maxLength={MESSAGE_MAX}
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={copy.message.placeholder}
          aria-describedby={`${id}-note`}
          className={cn("min-h-32 w-full resize-y p-3.5", field)}
        />
      </Field>
      <p id={`${id}-note`} className="-mt-2 text-caption text-subtle-foreground">
        {copy.note}
      </p>
      <p aria-live="polite" className="sr-only">
        {status === "sending" ? copy.status.sending : ""}
      </p>
      {status === "error" ? <SendError text={copy.status.error} fallback={copy.status.fallback} href={href} /> : null}
      <div>
        <SendButton sending={status === "sending"} label={copy.send} sendingLabel={copy.status.sending} />
      </div>
    </form>
  );
}

type Mode = "quick" | "steps";

/** Quick message or step by step: a two-way switch over the two forms (tabs). */
function ProjectForms() {
  const id = useId();
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>("quick");
  const modes: Mode[] = ["quick", "steps"];
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  return (
    <>
      <div role="tablist" aria-label={copy.title} className="mt-5 grid grid-cols-2 gap-1 rounded-full bg-dash-inset/85 p-1 shadow-dash-track">
        {modes.map((value, i) => {
          const active = mode === value;
          return (
            <button
              key={value}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${value}`}
              aria-selected={active}
              aria-controls={`${id}-panel`}
              tabIndex={active ? 0 : -1}
              onClick={() => setMode(value)}
              onKeyDown={(e) => {
                if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
                e.preventDefault();
                const next = modes[(i + 1) % modes.length];
                setMode(next);
                tabs.current[modes.indexOf(next)]?.focus();
              }}
              className={cn(
                "relative h-9 cursor-pointer rounded-full text-small font-medium transition-colors duration-600 ease-smooth",
                focusRing,
                active ? "text-brand-ink" : "text-subtle-foreground hover:text-brand-ink",
              )}
            >
              {active ? (
                <motion.span
                  layoutId={`${id}-pill`}
                  transition={reduce ? { duration: 0 } : smooth(motionTokens.duration.settle)}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-white shadow-dash-raised"
                />
              ) : null}
              <span className="relative">{copy.modes[value]}</span>
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${mode}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={mode}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={smooth(motionTokens.duration.press)}
          >
            {mode === "quick" ? <QuickProjectForm /> : <ProjectBrief tone="card" className="mt-5 min-h-100" />}
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}

/** The For clients button and its dialog. Opens on /contact#start-a-project too. */
export function ProjectDialog({ label }: { label: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const check = () => {
      if (window.location.hash === `#${PROJECT_HASH}`) setOpen(true);
    };
    check();
    window.addEventListener("hashchange", check);
    // A link to this page's own hash (the header button while on Contact) changes the URL without a hashchange.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (a && a.hash === `#${PROJECT_HASH}` && a.pathname === window.location.pathname) {
        e.preventDefault();
        setOpen(true);
      }
    };
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("hashchange", check);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    // Drop the hash on close, so the link works again and a reload does not reopen the dialog.
    if (!next && window.location.hash === `#${PROJECT_HASH}`) {
      history.replaceState(history.state, "", window.location.pathname + window.location.search);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <ArrowButton tone="ink">{label}</ArrowButton>
      </DialogTrigger>
      <InkDialog eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro}>
        <ProjectForms />
      </InkDialog>
    </Dialog>
  );
}

// ---------------------------------------------------------------- Request my resume

const resume = contact.forms.resume;

/** Name, company (optional) and work email, then the "Prefer email?" box. */
function ResumeForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const { status, send } = useSend();

  if (status === "sent") return <Sent title={resume.status.successTitle} body={resume.status.successBody} />;

  const href = mailto(resume.subject, [
    `${resume.name.label}: ${name.trim()}`,
    `${resume.company.label}: ${company.trim()}`,
    `${resume.email.label}: ${email.trim()}`,
  ]);

  return (
    <>
      <form
        aria-label={resume.title}
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim() || !isEmail(email.trim())) return;
          void send(website, { kind: "resume", name: name.trim(), email: email.trim(), company: company.trim() || null });
        }}
        className="mt-5 grid gap-4"
      >
        <Honeypot value={website} onChange={setWebsite} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={resume.name.label}>
            <input
              type="text"
              name="name"
              required
              autoComplete="name"
              maxLength={NAME_MAX}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={resume.name.placeholder}
              className={cn("h-11 w-full px-3.5", field)}
            />
          </Field>
          <Field label={resume.company.label} optional>
            <input
              type="text"
              name="company"
              autoComplete="organization"
              maxLength={COMPANY_MAX}
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder={resume.company.placeholder}
              className={cn("h-11 w-full px-3.5", field)}
            />
          </Field>
        </div>
        <Field label={resume.email.label}>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            inputMode="email"
            maxLength={EMAIL_MAX}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={resume.email.placeholder}
            className={cn("h-11 w-full px-3.5", field)}
          />
        </Field>
        <p aria-live="polite" className="sr-only">
          {status === "sending" ? resume.status.sending : ""}
        </p>
        {status === "error" ? <SendError text={resume.status.error} fallback={resume.status.fallback} href={href} /> : null}
        <div>
          <SendButton sending={status === "sending"} label={resume.send} sendingLabel={resume.status.sending} />
        </div>
      </form>
      <PreferEmail />
    </>
  );
}

/** The address as an email link, a copy button and the suggested subject. */
function PreferEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // No clipboard (an insecure page or a refused permission): the address is still shown and linked.
    }
  };

  return (
    <div className="mt-5 rounded-card bg-dash-panel p-4">
      <p className="text-caption text-subtle-foreground">{resume.preferEmail}</p>
      <div className="mt-3 flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-tile bg-white text-brand-ink shadow-dash-raised">
          <Mail className="size-4.5" aria-hidden="true" />
        </span>
        <a
          href={mailto(resume.subject, [])}
          {...gmailLinkProps}
          className={cn("min-w-0 flex-1 rounded-sm text-small font-medium break-all underline-offset-3 hover:underline", focusRing)}
        >
          {siteConfig.email}
        </a>
        <button
          type="button"
          onClick={copyAddress}
          className={cn(
            "grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors duration-600 ease-smooth hover:bg-dash-inset hover:text-brand-ink",
            focusRing,
          )}
        >
          {copied ? <Check className="size-4.5 text-brand-ink" aria-hidden="true" /> : <Copy className="size-4.5" aria-hidden="true" />}
          <span className="sr-only">{resume.copy}</span>
        </button>
      </div>
      <p aria-live="polite" className="sr-only">
        {copied ? resume.copied : ""}
      </p>
      <p className="mt-3 flex items-center gap-2 text-caption text-subtle-foreground">
        <FileText className="size-3.5 shrink-0" aria-hidden="true" />
        {resume.subjectNote}: &ldquo;{resume.subject}&rdquo;
      </p>
    </div>
  );
}

/** The For employers button and its dialog. */
export function ResumeDialog({ label }: { label: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <ArrowButton tone="ink">{label}</ArrowButton>
      </DialogTrigger>
      <InkDialog eyebrow={resume.eyebrow} title={resume.title} intro={resume.intro}>
        <ResumeForm />
      </InkDialog>
    </Dialog>
  );
}
