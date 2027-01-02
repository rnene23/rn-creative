# RN Creative dashboard design system (Figma plugin)

A development plugin that builds the dashboard's design system in a blank Figma design file, from the code in
`src/components/dashboard` and the tokens in `src/app/globals.css`. It runs inside Figma, so it works on the Starter plan
without the Figma MCP's call limit.

## Run it

1. Open the **Figma desktop app** (development plugins don't run in the browser).
2. Open a new, blank design file, for example "RN Creative Dashboard — Design System".
3. Menu → **Plugins → Development → Import plugin from manifest…** and pick `tools/figma-design-system/manifest.json`.
4. Menu → **Plugins → Development → RN Creative Design System**. It takes a few seconds and reports what it built.

It refuses to run in a file that already has content or the design system, so it never overwrites work.

## What it builds

Organised like a design system, not a UI kit:

- **Cover** and **Getting started**: how the file maps to the code, the themes and the rules.
- **Foundations**: Colour, Typography, Spacing and radius, Elevation and Icons.
- **Components**, grouped as Actions, Forms, Navigation, Data display, Status and labels, Feedback and Layout: 33
  components from `src/components/dashboard`. Each has a documentation frame with its code source, variants, a
  properties table read from the component, do and don't, and examples in light and dark.
- **Patterns**: the dashboard preview, put together from the components.

**Pages or Sections.** The plugin first tries one page per foundation and component, under separator pages
(`——— Forms`). If the file allows only 3 pages (the Starter plan, drafts included), it uses the same frames as Sections
on three pages instead: Cover, Foundations and Components.

**Tokens.** Variables: Primitives (hidden), `Color · Light (Frost)`, `Color · Dark (Graphite)`, Spacing and Radius.
Each colour's code syntax is its CSS variable (`var(--dash-inset)`). Starter allows one mode per collection, so dark is
a second collection with the same names. Styles: 15 text styles (Google Sans Flex for headings where Google Sans is
missing, Inter, Google Sans Code) and six shadows, light and dark.

If a build fails, the plugin says at which step, removes what it made and leaves the file blank for another run.

## Change it

Edit `src/plugin.js`, then rebuild `code.js` (it inlines the icons from `lucide-react`):

```sh
node tools/figma-design-system/build.mjs
```
