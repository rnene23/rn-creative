import { ViewTransition } from "react";

/**
 * Page transition (React <ViewTransition>, the browser's View Transitions API):
 * on navigating between pages, the old page fades out and the new one rises
 * in. Styles: .page-out and .page-in in globals.css. Wrap each page's content,
 * not the layout: layouts stay mounted, so they never enter or exit.
 * Browsers without support simply switch pages.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
