import type { Metadata } from "next";
import { Google_Sans, Google_Sans_Code, Inter } from "next/font/google";
import { siteConfig } from "@/config/site";
import { themeScript } from "@/lib/theme-script";
import { cn } from "@/lib/utils";
import { MotionProvider } from "@/components/motion/motion-provider";
import "./globals.css";

// Headings and display text. Next has no fallback metrics for Google Sans,
// so the automatic size-adjusted fallback is off and the fallback is set here.
const googleSans = Google_Sans({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  variable: "--font-google-sans",
  adjustFontFallback: false,
  fallback: ["system-ui", "arial"],
});

// The dashboard's system voice: breadcrumbs, labels, column headers, IDs and numbers (2027-01-02).
const googleSansCode = Google_Sans_Code({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-google-sans-code",
  // No fallback metrics for it either, as for Google Sans.
  adjustFontFallback: false,
  fallback: ["ui-monospace", "monospace"],
});

// Body text and UI.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// A refresh always starts at the top of the page, and a #section in the
// address is dropped. The browser decides whether to restore the scroll from
// the setting of the page being left, so restoring is switched off as the page
// unloads (a refresh or leaving the site), never during in-app navigation.
// The setting is still off when the page comes back, and is switched back on
// at the visitor's first input, so Back and Forward inside the site still
// remember where you were. Links to a section from another page still jump to it.
// Wrapped in a function so its names stay local (a global "top" is window.top).
const startAtTop = `(function () {
  if (!("scrollRestoration" in history)) return;
  addEventListener("beforeunload", function () { history.scrollRestoration = "manual"; });
  if (history.scrollRestoration !== "manual") return;
  var nav = performance.getEntriesByType("navigation")[0];
  var reload = !nav || nav.type === "reload";
  var toTop = function () { if (reload) window.scrollTo({ top: 0, left: 0, behavior: "instant" }); };
  if (reload && location.hash) history.replaceState(history.state, "", location.pathname + location.search);
  toTop();
  if (document.readyState === "complete") toTop();
  else addEventListener("load", toTop, { once: true });
  // The browser tries to restore after load, so wait for the visitor's first
  // input before switching restoring back on.
  var events = ["pointerdown", "keydown", "wheel", "touchstart", "click"];
  var restore = function () {
    history.scrollRestoration = "auto";
    events.forEach(function (e) { removeEventListener(e, restore, true); });
  };
  events.forEach(function (e) { addEventListener(e, restore, { capture: true, passive: true }); });
})();`;

export const metadata: Metadata = {
  title: { default: siteConfig.name, template: `%s · ${siteConfig.name}` },
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // Smooth scrolling is for in-page links; this tells Next to turn it off during page changes.
      data-scroll-behavior="smooth"
      // The theme script adds .dark before React loads (lib/theme.ts), so the class differs from the server HTML.
      suppressHydrationWarning
      className={cn(googleSans.variable, googleSansCode.variable, inter.variable, "font-sans antialiased")}
    >
      <head>
        {/* Inline in the head, so it runs as the HTML is read, on every load and reload. */}
        <script dangerouslySetInnerHTML={{ __html: startAtTop }} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-brand-ink px-5 py-3 text-small font-medium text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        {/* The site's header and footer are added by app/(site)/layout.tsx; the dashboard has its own frame. */}
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
