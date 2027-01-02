import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ComingSoonProvider } from "@/components/ui/coming-soon";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

/**
 * The site-wide 404, for any address that matches no route (2027-01-02). Without it Next showed its own unbranded
 * page. It sits outside app/(site), so it draws the site's frame itself, as app/(site)/layout.tsx does, with the same
 * layout as the project 404 (work/[slug]/not-found.tsx).
 */
export default function NotFound() {
  return (
    <ComingSoonProvider>
      <div className="flex min-h-svh flex-col bg-dash-panel">
        <SiteHeader />
        <main id="main" className="flex-1">
          <section aria-labelledby="not-found-title" className="mx-auto w-[calc(100%-2rem)] max-w-content py-24 md:py-32">
            <p className="font-mono text-micro tracking-[0.08em] text-subtle-foreground uppercase">Error 404</p>
            <h1 id="not-found-title" className="mt-4 text-heading">
              This page isn&apos;t available.
            </h1>
            <ArrowLink href="/" tone="ink" size="lg" className="mt-8">
              Back to home
            </ArrowLink>
          </section>
        </main>
        <SiteFooter />
      </div>
    </ComingSoonProvider>
  );
}
