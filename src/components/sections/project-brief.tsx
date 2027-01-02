"use client";

import { useCallback, useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { siteConfig } from "@/config/site";
import { contactCta } from "@/content/home";
import { motionTokens, smooth } from "@/components/motion/tokens";
import { cn } from "@/lib/utils";

const { brief } = contactCta;
const STEPS = 4;

// White focus ring for the ink panel.
const focusRing = "outline-none focus-visible:ring-3 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink";

/** A service or timeline choice: a native checkbox or radio inside a 44px box. Lime with ink text when picked (lime as a background). */
function Choice({ type, name, label, checked, onChange }: { type: "checkbox" | "radio"; name: string; label: string; checked: boolean; onChange: () => void }) {
  return (
    <label
      className={cn(
        "smooth-chip flex h-11 cursor-pointer items-center justify-center rounded-full border px-3 text-center text-small transition-colors duration-600 ease-smooth",
        "has-focus-visible:ring-3 has-focus-visible:ring-white has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-brand-ink",
        checked ? "border-brand-lime bg-brand-lime text-brand-ink" : "border-white/25 text-white hover:border-white/60",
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
 * like to start? (one timeline), Message (optional) and Ready to send? (a summary). Next stays off until a choice is
 * made. "Send an email" opens the visitor's email app with the brief filled in: no email service is approved.
 * Each step slides in (Motion; only a fade with reduced motion), and focus moves to its title.
 */
export function ProjectBrief({ className }: { className?: string }) {
  const id = useId();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [services, setServices] = useState<string[]>([]);
  const [timeline, setTimeline] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const moved = useRef(false);
  // Focus the new step's title as it mounts after Next or Back (not on first load). The old step is still fading out then.
  // Stable, so React calls it only when a title mounts: a new function each render would refocus the title on every
  // keystroke and pull focus out of the message box.
  const focusTitle = useCallback((el: HTMLHeadingElement | null) => {
    if (el && moved.current) el.focus({ preventScroll: true });
  }, []);

  const canNext = step === 1 ? services.length > 0 : step === 2 ? timeline !== null : true;
  const go = (to: number) => {
    moved.current = true;
    setDirection(to > step ? 1 : -1);
    setStep(to);
  };

  const subject = `New project: ${services.join(", ")}`;
  const body = [
    `${brief.review.labels.services}: ${services.join(", ")}`,
    `${brief.review.labels.timeline}: ${timeline ?? ""}`,
    "",
    message.trim() || brief.review.noMessage,
  ].join("\n");
  const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const current = [brief.services, brief.timeline, brief.message, brief.review][step - 1];

  return (
    <form
      aria-labelledby={`${id}-title`}
      onSubmit={(e) => {
        e.preventDefault();
        if (canNext && step < STEPS) go(step + 1);
      }}
      className={cn("keep-light flex flex-col overflow-hidden rounded-card bg-brand-ink p-5 text-white shadow-dash-ink", className)}
    >
      <p className="text-caption text-white/60">
        Step {step} of {STEPS}
      </p>
      <div aria-hidden="true" className="mt-2.5 grid grid-cols-4 gap-3">
        {Array.from({ length: STEPS }, (_, i) => (
          <span key={i} className="h-1 overflow-hidden rounded-full bg-white/15">
            <span
              className={cn(
                "block h-full origin-left bg-brand-lime transition-transform duration-1000 ease-smooth motion-reduce:transition-none",
                i < step ? "scale-x-100" : "scale-x-0",
              )}
            />
          </span>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false} custom={direction}>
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
          <p id={`${id}-hint`} className="mt-1.5 text-small text-white/65">
            {current.hint}
            {step === 4 ? <> {siteConfig.email}.</> : null}
          </p>

          {step === 1 ? (
            <fieldset aria-describedby={`${id}-hint`} className="mt-5 grid grid-cols-2 gap-3">
              <legend className="sr-only">{brief.services.title}</legend>
              {brief.services.options.map((option) => (
                <Choice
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
                <Choice key={option} type="radio" name="timeline" label={option} checked={timeline === option} onChange={() => setTimeline(option)} />
              ))}
            </fieldset>
          ) : null}

          {step === 3 ? (
            <textarea
              aria-labelledby={`${id}-title`}
              aria-describedby={`${id}-hint`}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={1000}
              placeholder={brief.message.placeholder}
              className="mt-5 min-h-32 flex-1 resize-none rounded-xl border border-white/25 bg-transparent p-3 text-small text-white placeholder:text-white/40 placeholder:italic outline-none transition-colors duration-600 ease-smooth hover:border-white/60 focus-visible:border-white focus-visible:ring-3 focus-visible:ring-white/30"
            />
          ) : null}

          {step === 4 ? (
            <dl className="mt-5 grid grid-cols-[6rem_1fr] gap-x-4 gap-y-2.5 text-small">
              <dt className="text-white/60">{brief.review.labels.services}</dt>
              <dd>{services.join(", ")}</dd>
              <dt className="text-white/60">{brief.review.labels.timeline}</dt>
              <dd>{timeline}</dd>
              <dt className="text-white/60">{brief.review.labels.message}</dt>
              <dd className="line-clamp-4 break-words whitespace-pre-line">{message.trim() || brief.review.noMessage}</dd>
            </dl>
          ) : null}

          <div className="mt-auto flex items-center justify-between gap-4 pt-6">
            {step > 1 ? (
              <button type="button" onClick={() => go(step - 1)} className={cn("group/back inline-flex h-10 items-center gap-2 rounded-full px-2 text-small", focusRing)}>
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
                  "group/next inline-flex h-10 items-center gap-2 rounded-full border border-white px-4 text-small transition-[opacity,background-color] duration-600 ease-smooth hover:bg-white/8 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent",
                  focusRing,
                )}
              >
                {brief.next}
                <ArrowRight className="size-4 transition-transform duration-600 ease-smooth group-hover/next:translate-x-0.5 group-disabled/next:translate-x-0 motion-reduce:transition-none" aria-hidden="true" />
              </button>
            ) : (
              <a href={mailto} className={cn("smooth-btn smooth-sheen inline-flex h-11 items-center rounded-full bg-primary px-6 text-small font-medium text-primary-foreground", focusRing)}>
                {brief.send}
              </a>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </form>
  );
}
