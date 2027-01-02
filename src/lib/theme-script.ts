/** Where the theme choice is kept (lib/theme.ts). A plain module, so the server layout can import the script. */
export const THEME_KEY = "theme";

/** Runs inline in the head, before anything paints. */
export const themeScript = `(function () {
  try {
    var saved = localStorage.getItem("${THEME_KEY}");
    var dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", dark);
  } catch (e) {}
})();`;
