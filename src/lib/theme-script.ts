/** Where the theme choice is kept (lib/theme.ts). A plain module, so the server layout can import the script. */
export const THEME_KEY = "theme";

/** Runs inline in the head, before anything paints. */
export const themeScript = `(function () {
  try {
    // Light by default (2027-01-02): only a saved choice of dark turns it on, whatever the system setting.
    document.documentElement.classList.toggle("dark", localStorage.getItem("${THEME_KEY}") === "dark");
  } catch (e) {}
})();`;
