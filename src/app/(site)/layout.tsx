import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { InspectOverlay } from "@/components/motion/inspect-overlay";
import { ComingSoonProvider } from "@/components/ui/coming-soon";

/** The public site's frame: header, page and footer. The route group keeps it off the dashboard (app/dashboard). */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <ComingSoonProvider>
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <InspectOverlay />
    </ComingSoonProvider>
  );
}
