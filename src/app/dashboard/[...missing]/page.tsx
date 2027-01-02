import DashboardNotFound from "@/app/dashboard/not-found";

/**
 * Any other /dashboard address (2027-01-02): the dashboard's "Nothing here" view, inside its frame, instead of the
 * public site's 404. It renders the view rather than calling notFound(): thrown from this catch-all, notFound() made
 * the dev server render the whole page again in the browser (a React script-tag warning). The dashboard is dev only,
 * and in a production build its layout still gives the site's 404.
 */
export default function MissingDashboardPage() {
  return <DashboardNotFound />;
}
