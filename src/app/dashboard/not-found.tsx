import { ArrowRight } from "lucide-react";
import { DashLink, MonoLabel } from "@/components/dashboard/ui";

/**
 * A dashboard address that doesn't exist, or a project that isn't in the content (2027-01-02): shown inside the
 * dashboard's frame, not as the public site's 404. In a production build the layout's own notFound() still gives the
 * site's 404, because the dashboard is dev only.
 */
export default function DashboardNotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 py-10">
      <MonoLabel>RN Creative / Not found</MonoLabel>
      <h1 className="text-dash-title text-brand-ink">Nothing here</h1>
      <p className="max-w-md text-ui text-muted-foreground">
        This dashboard address doesn&apos;t exist, or the project was renamed or deleted. Pick a place from the menu, or go back to
        the overview.
      </p>
      <DashLink tone="ink" href="/dashboard">
        Back to overview
        <ArrowRight className="size-4" />
      </DashLink>
    </div>
  );
}
