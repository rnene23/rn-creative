/**
 * Motion tokens shared by GSAP, Motion and CSS, so everything moves alike.
 *
 * "Smooth interaction" (approved 2026-12-26): one curve for every animation,
 * a quick start and a long soft landing with no spring overshoot, after the
 * tritally.com.au reference. The reference timings play at 2x (slower), as
 * chosen in the preview. CSS uses the same values (globals.css, "Smooth
 * interaction"); keep the two in step.
 * Durations are in seconds.
 */
const SPEED = 2;
const at = (seconds: number) => seconds * SPEED;

export const motionTokens = {
  /** The smooth curve: cubic-bezier(0.2, 0.7, 0.2, 1). */
  ease: [0.2, 0.7, 0.2, 1] as const,
  /** The same curve for GSAP (CustomEase "smooth", registered in gsap.ts). */
  gsapEase: "smooth",
  /** How much slower than the reference everything plays. */
  speed: SPEED,
  duration: {
    /** Taps and presses. */
    press: at(0.1),
    /** Button and chip hovers. */
    button: at(0.3),
    /** Card hovers, small state changes. */
    card: at(0.4),
    /** Bars and pills moving into place, menus opening. */
    settle: at(0.5),
    /** Content rising in as it scrolls into view; picture zooms. */
    reveal: at(0.8),
    /** Page and hero intros. */
    intro: at(0.9),
  },
  /** Delay between items of a list. */
  stagger: at(0.08),
  /** Distance content rises as it enters, in px. */
  rise: 28,
  /** Hover lift of cards, in px. */
  lift: 4,
};

/** A Motion transition on the smooth curve. Replaces the old spring. */
export function smooth(duration: number = motionTokens.duration.card, delay = 0) {
  return { type: "tween", duration, delay, ease: motionTokens.ease } as const;
}

/** Only animate when the user has not asked for reduced motion (GSAP matchMedia). */
export const motionOk = "(prefers-reduced-motion: no-preference)";
