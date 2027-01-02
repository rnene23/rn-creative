"use client";

import { useCallback, useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { siteConfig } from "@/config/site";
import { contactCta } from "@/content/home";
import { motionTokens, smooth } from "@/components/motion/tokens";
import { formStyles, type FormStyles, type FormTone } from "@/components/forms/form-styles";
import { submitContact } from "@/lib/contact-submit";
import { cn } from "@/lib/utils";

const { brief } = contactCta;
const STEPS = 4;


// Limits from supabase/migrations (contact_messages); the message box keeps its own 1000.
export const NAME_MAX = 100;
export const EMAIL_MAX = 254;
export const isEmail = (value: string) => value.length <= EMAIL_MAX && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

type Status = "idle" | "sending" | "sent" | "error";

/** A service or timeline choice: a native checkbox or radio inside a 44px pill. Picked: lime with ink text on ink, ink on the card. */
function Choice({ s, type, name, label, checked, onChange }: { s: FormStyles; type: "checkbox" | "radio"; name: string; label: string; checked: boolean; onChange: () => void }) {
  return (
    <label
      className={cn(
        "smooth-chip flex h-11 cursor-pointer items-center justify-center rounded-full px-3 text-center text-small transition-colors duration-600 ease-smooth",
        s.choice,
        checked ? s.choiceOn : s.choiceOff,
      )}
    >
      <input type={type} name={name} value={label} checked={checked} onChange={onChange} className="sr-only" />
      {label}
    </label>
  );
}

/**
 * The four-step project brief on the home contact card (form reference, 2026-12-28 16:09), on ink:
 * "Step n of 4" over four bars that fill with lime, then What do you need? (services, one or more), When would you
 * like to start? (one timeline), Your details (name and email, required; message optional) and Ready to send? (a
 * summary). Next stays off until the step is answered.
 *
 * Send calls the server action submitContact (lib/contact-submit.ts, 2027-01-03), which saves the brief in the
 * Supabase table contact_messages and emails the owner. A ref stops double sends; a hidden field (rn_trap) catches
 * bots, which the server answers with success and nothing else. On an error the answers stay and the old mailto link is
 * offered. The client is imported on Send, so a missing key or a network failure lands in the error state, not a crash.
 *
 * Each step slides in (Motion; only a fade with reduced motion), and focus moves to its title.
 *
 * tone (2027-01-02): ink (default, the home card) or card, the theme-following dialog look (form-styles.ts) for the
 * Start a project dialog on Contact, which then draws no card of its own.
 */
export function ProjectBrief({ className, tone = "ink" }: { className?: string; tone?: FormTone }) {
  const s = formStyles[tone];
  const id = useId();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [services, setServices] = useState<string[]>([]);
  const [timeline, setTimeline] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const sending = useRef(false);
  const moved = useRef(false);
  // Focus the new step's title as it mounts after Next or Back (not on first load). The old step is still fading out then.
  // Stable, so React calls it only when a title mounts: a new function each render would refocus the title on every
  // keystroke and pull focus out of the fields.
  const focusTitle = useCallback((el: HTMLHeadingElement | null) => {
    if (el && moved.current) el.focus({ preventScroll: true });
  }, []);

  const details = name.trim().length > 0 && isEmail(email.trim());
  const canNext = step === 1 ? services.length > 0 : step === 2 ? timeline !== null : step === 3 ? details : true;
  const go = (to: number) => {
    moved.current = true;
    setDirection(to > step ? 1 : -1);
    setStep(to);
    if (status === "error") setStatus("idle");
  };

  const send = async () => {
    if (sending.current || status === "sent" || !details) return;
    moved.current = true;
    sending.current = true;
    setStatus("sending");
    try {
      // The server action saves the brief and emails the owner; it ignores a filled bot trap (website).
      const result = await submitContact({
        kind: "brief",
        name: name.trim(),
        email: email.trim(),
        services: services.join(", "),
        timeline,
        message: message.trim() || null,
        trap: website,
      });
      setStatus(result.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
  };

  const subject = `New project: ${services.join(", ")}`;
  const body = [
    `${brief.review.labels.name}: ${name.trim()}`,
    `${brief.review.labels.email}: ${email.trim()}`,
    `${brief.review.labels.services}: ${services.join(", ")}`,
    `${brief.review.labels.timeline}: ${timeline ?? ""}`,
    "",
    message.trim() || brief.review.noMessage,
  ].join("\n");
  const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const current = [brief.services, brief.timeline, brief.message, brief.review][step - 1];
  const isSending = status === "sending";

  return (
    <form
      aria-labelledby={`${id}-title`}
      onSubmit={(e) => {
        e.preventDefault();
        if (step < STEPS) {
          if (canNext) go(step + 1);
        } else void send();
      }}
      className={cn("relative flex flex-col", s.root, tone === "ink" && "overflow-hidden rounded-card bg-brand-ink p-5 shadow-dash-ink", className)}
    >
      <p className={cn("text-caption", s.muted)}>
        Step {step} of {STEPS}
      </p>
      <div aria-hidden="true" className="mt-2.5 grid grid-cols-4 gap-3">
        {Array.from({ length: STEPS }, (_, i) => (
          <span key={i} className={cn("h-1 overflow-hidden rounded-full", s.track)}>
            <span
              className={cn(
                "block h-full origin-left transition-transform duration-1000 ease-smooth motion-reduce:transition-none",
                s.fill,
                i < step ? "scale-x-100" : "scale-x-0",
              )}
            />
          </span>
        ))}
      </div>

      {/* Honeypot for bots: off-screen, out of the tab order and hidden from screen readers. */}
      <div aria-hidden="true" className="sr-only">
        <label>
          Leave empty
          <input type="text" name="rn_trap" tabIndex={-1} autoComplete="off" data-1p-ignore="" data-lpignore="true" data-bwignore="" data-form-type="other" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>

      {/* Read out the sending and success states; the error is an alert of its own. */}
      <p aria-live="polite" className="sr-only">
        {isSending ? brief.status.sending : status === "sent" ? brief.status.successTitle : ""}
      </p>

      <AnimatePresence mode="wait" initial={false} custom={direction}>
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={smooth(motionTokens.duration.press * 2)}
            className="mt-6 flex flex-1 flex-col items-start justify-center"
          >
            <span className={cn("flex size-11 items-center justify-center rounded-full", s.successIcon)}>
              <Check className="size-5" aria-hidden="true" />
            </span>
            <h3 id={`${id}-title`} ref={focusTitle} tabIndex={-1} className="mt-5 font-heading text-title outline-none">
              {brief.status.successTitle}
            </h3>
            <p className={cn("mt-1.5 text-small", s.hint)}>{brief.status.successBody}</p>
          </motion.div>
        ) : (
          <motion.div
            key={step}
            custom={direction}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: 24 * d }),
              center: { opacity: 1, x: 0 },
              exit: (d: number) => ({ opacity: 0, x: -24 * d }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={smooth(motionTokens.duration.press * 2)}
            className="mt-6 flex flex-1 flex-col"
          >
            <h3 id={`${id}-title`} ref={focusTitle} tabIndex={-1} className="font-heading text-title outline-none">
              {current.title}
            </h3>
            <p id={`${id}-hint`} className={cn("mt-1.5 text-small", s.hint)}>
              {current.hint}
            </p>

            {step === 1 ? (
              <fieldset aria-describedby={`${id}-hint`} className="mt-5 grid grid-cols-2 gap-3">
                <legend className="sr-only">{brief.services.title}</legend>
                {brief.services.options.map((option) => (
                  <Choice
                    s={s}
                    key={option}
                    type="checkbox"
                    name="services"
                    label={option}
                    checked={services.includes(option)}
                    onChange={() =>
                      setServices((list) => (list.includes(option) ? list.filter((item) => item !== option) : [...list, option]))
                    }
                  />
                ))}
              </fieldset>
            ) : null}

            {step === 2 ? (
              <fieldset aria-describedby={`${id}-hint`} className="mt-5 grid grid-cols-2 gap-3">
                <legend className="sr-only">{brief.timeline.title}</legend>
                {brief.timeline.options.map((option) => (
                  <Choice s={s} key={option} type="radio" name="timeline" label={option} checked={timeline === option} onChange={() => setTimeline(option)} />
                ))}
              </fieldset>
            ) : null}

            {step === 3 ? (
              <div className="mt-4 flex flex-1 flex-col gap-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className={cn("flex min-w-0 flex-col gap-1", s.label)}>
                    {brief.message.name.label}
                    <input
                      type="text"
                      name="name"
                      required
                      autoComplete="name"
                      maxLength={NAME_MAX}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={brief.message.name.placeholder}
                      className={cn("h-10 w-full px-3", s.field)}
                    />
                  </label>
                  <label className={cn("flex min-w-0 flex-col gap-1", s.label)}>
                    {brief.message.email.label}
                    <input
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      inputMode="email"
                      maxLength={EMAIL_MAX}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={brief.message.email.placeholder}
                      className={cn("h-10 w-full px-3", s.field)}
                    />
                  </label>
                </div>
                <label className={cn("flex flex-1 flex-col gap-1", s.label)}>
                  {brief.message.messageLabel}
                  <textarea
                    name="message"
                    aria-describedby={`${id}-hint`}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    maxLength={1000}
                    placeholder={brief.message.placeholder}
                    className={cn("min-h-20 flex-1 resize-none p-3", s.field)}
                  />
                </label>
              </div>
            ) : null}

            {step === 4 ? (
              <>
                <dl className="mt-5 grid grid-cols-[6rem_1fr] gap-x-4 gap-y-2.5 text-small">
                  <dt className={s.muted}>{brief.review.labels.name}</dt>
                  <dd className="break-words">{name.trim()}</dd>
                  <dt className={s.muted}>{brief.review.labels.email}</dt>
                  <dd className="break-all">{email.trim()}</dd>
                  <dt className={s.muted}>{brief.review.labels.services}</dt>
                  <dd>{services.join(", ")}</dd>
                  <dt className={s.muted}>{brief.review.labels.timeline}</dt>
                  <dd>{timeline}</dd>
                  <dt className={s.muted}>{brief.review.labels.message}</dt>
                  <dd className="line-clamp-3 break-words whitespace-pre-line">{message.trim() || brief.review.noMessage}</dd>
                </dl>
                {status === "error" ? (
                  <p role="alert" className={cn("mt-4 text-small", s.text)}>
                    {brief.status.error}{" "}
                    <a href={mailto} className={cn("rounded-sm underline underline-offset-3", s.focus)}>
                      {brief.status.fallback}
                    </a>
                  </p>
                ) : null}
              </>
            ) : null}

            <div className="mt-auto flex items-center justify-between gap-4 pt-6">
              {step > 1 ? (
                <button
                  type="button"
                  disabled={isSending}
                  onClick={() => go(step - 1)}
                  className={cn("group/back inline-flex h-10 items-center gap-2 rounded-full px-2 text-small disabled:cursor-not-allowed disabled:opacity-40", s.focus)}
                >
                  <ArrowLeft className="size-4 transition-transform duration-600 ease-smooth group-hover/back:-translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
                  {brief.back}
                </button>
              ) : (
                <span />
              )}
              {step < STEPS ? (
                <button
                  type="submit"
                  disabled={!canNext}
                  className={cn(
                    "group/next inline-flex h-10 items-center gap-2 rounded-full px-4 text-small transition-[opacity,background-color] duration-600 ease-smooth disabled:cursor-not-allowed disabled:opacity-40",
                    s.next,
                    s.focus,
                  )}
                >
                  {brief.next}
                  <ArrowRight className="size-4 transition-transform duration-600 ease-smooth group-hover/next:translate-x-0.5 group-disabled/next:translate-x-0 motion-reduce:transition-none" aria-hidden="true" />
                </button>
              ) : (
                // aria-disabled, not disabled, while sending: the button keeps focus, and send() ignores the extra presses.
                <button
                  type="submit"
                  aria-disabled={isSending}
                  className={cn(
                    "group/send smooth-btn inline-flex h-11 items-center gap-2 rounded-full text-small font-medium aria-disabled:cursor-wait aria-disabled:opacity-70",
                    s.send,
                    s.focus,
                  )}
                >
                  {isSending ? brief.status.sending : brief.send}
                  {tone === "card" ? (
                    <ArrowRight className="size-4 transition-transform duration-600 ease-smooth group-hover/send:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
                  ) : null}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
