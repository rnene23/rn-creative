import type { Metadata } from "next";
import { Google_Sans, Inter } from "next/font/google";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import "./globals.css";

// Headings and display text. Next has no fallback metrics for Google Sans,
// so the automatic size-adjusted fallback is off and the fallback is set here.
const googleSans = Google_Sans({
  subsets: ["latin"],
  display: "swap",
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
  title: siteConfig.name,
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(googleSans.variable, inter.variable, "font-sans antialiased")}
    >
      <body>{children}</body>
    </html>
  );
}
