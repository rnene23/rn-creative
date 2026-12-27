"use client";

import { Fragment, useEffect, useRef } from "react";
import { useInView } from "motion/react";
import { motionOk } from "@/components/motion/tokens";

export type GhostPart = { text: string; className?: string };

type GhostTypeProps = {
  /** The title, or several parts typed one after another (each part can have its own colour and position). */
  text: string | GhostPart[];
  /** Seconds to wait once the title is in view, so it starts after its rise-in. */
  delay?: number;
};

// The pace of the approved preview (option G, 2026-12-28): 45 to 100ms a letter, a short pause at each space.
const pace = (char: string) => (char === " " ? 150 : 45 + Math.random() * 55);
// How long the caret blinks on the last letter before it goes.
const caretHold = 1400;

/**
 * "Ghost fill" typing for section titles (chosen 2026-12-28): the whole title
 * is there from the start in a faint tint of its own colour, and ink fills it
 * letter by letter behind a caret once it scrolls into view. The title keeps
 * its full size throughout, so nothing below it moves.
 *
 * Put it inside the heading. Screen readers get the whole title at once (the
 * letters are aria-hidden); without scripting or with reduced motion the
 * title shows filled (globals.css, "Ghost fill"). Page hero titles do not use it.
 */
export function GhostType({ text, delay = 0.3 }: GhostTypeProps) {
  const parts = typeof text === "string" ? [{ text }] : text;
  const scope = useRef<HTMLSpanElement>(null);
  const inView = useInView(scope, { once: true, amount: 0.6 });

  useEffect(() => {
    const root = scope.current;
    if (!root || !inView) return;
    const letters = Array.from(root.querySelectorAll<HTMLElement>("[data-ghost-letter]"));
    const fillAll = () => letters.forEach((letter) => letter.setAttribute("data-on", ""));
    if (!window.matchMedia(motionOk).matches) {
      fillAll();
      return;
    }

    let timer = 0;
    let index = 0;
    const setCaret = (letter: HTMLElement | null) => {
      root.querySelector("[data-caret]")?.removeAttribute("data-caret");
      letter?.setAttribute("data-caret", "");
    };
    const step = () => {
      const letter = letters[index];
      if (!letter) {
        root.removeAttribute("data-typing");
        timer = window.setTimeout(() => setCaret(null), caretHold);
        return;
      }
      letter.setAttribute("data-on", "");
      setCaret(letter);
      index += 1;
      timer = window.setTimeout(step, pace(letter.textContent ?? ""));
    };

    // Start from the ghost (also when React runs the effect twice in development).
    letters.forEach((letter) => letter.removeAttribute("data-on"));
    root.setAttribute("data-typing", "");
    timer = window.setTimeout(step, delay * 1000);
    return () => window.clearTimeout(timer);
  }, [inView, delay]);

  return (
    <span ref={scope} data-ghost-type="">
      <span className="sr-only">{parts.map((part) => part.text).join(" ")}</span>
      {parts.map((part, partIndex) => (
        <Fragment key={partIndex}>
          {partIndex > 0 ? " " : null}
          <span aria-hidden="true" className={part.className}>
            {part.text.split(" ").map((word, wordIndex) => (
              <Fragment key={wordIndex}>
                {wordIndex > 0 ? <span data-ghost-letter="">{" "}</span> : null}
                {/* Whole words never break, so a half-typed word wraps where the full title does. */}
                <span className="whitespace-nowrap">
                  {Array.from(word).map((char, charIndex) => (
                    <span key={charIndex} data-ghost-letter="">
                      {char}
                    </span>
                  ))}
                </span>
              </Fragment>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  );
}
