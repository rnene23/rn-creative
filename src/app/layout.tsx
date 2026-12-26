import type { Metadata } from "next";
import { Google_Sans, Inter } from "next/font/google";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { InspectOverlay } from "@/components/motion/inspect-overlay";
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

// Body text and UI.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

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
      className={cn(googleSans.variable, inter.variable, "font-sans antialiased")}
    >
      <body className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-brand-ink px-5 py-3 text-small font-medium text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <InspectOverlay />
        </MotionProvider>
      </body>
    </html>
  );
}
