/**
 * The dashboard edits files in this repo, so it only runs under `next dev` on this machine. In a production build
 * every dashboard route is a 404 and every save is refused, whatever the request.
 */
export const dashboardEnabled = process.env.NODE_ENV === "development";
