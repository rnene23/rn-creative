"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { motionTokens, smooth } from "@/components/motion/tokens";

/** How long the pop-up stays, in ms. */
const SHOW_FOR = 3200;

type Notice = { id: number; message: string };

const ComingSoonContext = createContext<(message: string) => void>(() => {});

/**
 * "In build" pop-up (2026-12-29): any action that does nothing yet (a hidden project page, dark mode, a social
 * profile with no URL) shows a short note at the bottom of the screen instead of doing nothing. An ink card with a
 * lime dot (lime only on ink), announced to screen readers through a polite live region. It rises in, waits and
 * fades; a new note replaces the current one.
 */
export function ComingSoonProvider({ children }: { children: React.ReactNode }) {
  const [notice, setNotice] = useState<Notice | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = useCallback((message: string) => {
    clearTimeout(timer.current);
    setNotice({ id: Date.now(), message });
    timer.current = setTimeout(() => setNotice(null), SHOW_FOR);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <ComingSoonContext.Provider value={show}>
      {children}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        <AnimatePresence mode="wait">
          {notice ? (
            <motion.div
              key={notice.id}
              initial={{ opacity: 0, y: motionTokens.rise, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: smooth(motionTokens.duration.settle) }}
              exit={{ opacity: 0, y: motionTokens.rise / 2, transition: smooth(motionTokens.duration.button) }}
              className="keep-light flex max-w-[28rem] items-center gap-3 rounded-full bg-brand-ink py-2.5 pr-5 pl-2.5 text-white shadow-dash-ink"
            >
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 font-mono text-micro font-medium tracking-[0.06em] uppercase">
                <span className="size-1.5 rounded-full bg-brand-lime" aria-hidden="true" />
                In build
              </span>
              <p className="text-small">{notice.message}</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </ComingSoonContext.Provider>
  );
}

/** Shows the "In build" pop-up with a message. */
export function useComingSoon() {
  return useContext(ComingSoonContext);
}

/** A button for an action that is not built yet: clicking it shows the pop-up with its message. */
export function ComingSoonButton({
  message,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"button">, "onClick" | "type"> & { message: string }) {
  const show = useComingSoon();
  return (
    <button type="button" onClick={() => show(message)} className={cn("cursor-pointer", className)} {...props}>
      {children}
    </button>
  );
}
