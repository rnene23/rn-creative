import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { InspectOverlay } from "@/components/motion/inspect-overlay";
import { ComingSoonProvider } from "@/components/ui/coming-soon";

/**
 * The public site's frame: header, page and footer. The route group keeps it off the dashboard (app/dashboard).
 * Frost site (2027-01-02): the page is the dashboard's panel grey, so white cards lift off it as they do there.
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <ComingSoonProvider>
      <div className="flex min-h-svh flex-col bg-dash-panel">
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </div>
      <InspectOverlay />
    </ComingSoonProvider>
  );
}
