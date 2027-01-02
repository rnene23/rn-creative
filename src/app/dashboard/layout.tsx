import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { RailData, SidebarLoaded } from "@/components/dashboard/frame-data";
import { MobileNav } from "@/components/dashboard/mobile-nav";
import { RailSkeleton } from "@/components/dashboard/rail";
import { SidebarSkeleton } from "@/components/dashboard/sidebar";
import { dashboardEnabled } from "@/lib/dashboard/guard";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

/**
 * The content dashboard's frame (2027-01-02, after the Frost reference in public/images/Dashboard): one rounded grey
 * frame filling the window, with the icon rail, the sidebar and the page panel inside it. The page panel scrolls on
 * its own. Dev only: in a production build every dashboard route is a 404.
 */
export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  if (!dashboardEnabled) notFound();

  return (
    <div className="h-svh bg-background p-2 sm:p-3">
      <div className="flex h-full gap-2 rounded-frame bg-dash-frame p-2 shadow-dash-frame">
        <Suspense fallback={<RailSkeleton />}>
          <RailData />
        </Suspense>
        <Suspense fallback={<SidebarSkeleton />}>
          <SidebarLoaded />
        </Suspense>
        <main id="main" className="min-w-0 flex-1 overflow-y-auto rounded-card bg-dash-panel px-4 py-5 sm:px-7 sm:py-7">
          {/* It reads the address, so it streams in (Cache Components). */}
          <Suspense fallback={<div className="mb-5 h-10 lg:hidden" />}>
            <MobileNav />
          </Suspense>
          {children}
        </main>
      </div>
    </div>
  );
}
