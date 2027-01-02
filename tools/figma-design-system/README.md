# RN Creative dashboard design system (Figma plugin)

A development plugin that builds the dashboard's design system in a blank Figma design file, from the code in
`src/components/dashboard` and the tokens in `src/app/globals.css`. It runs inside Figma, so it works on the Starter plan
without the Figma MCP's call limit.

## Run it

1. Open the **Figma desktop app** (development plugins don't run in the browser).
2. Open a new, blank design file, for example "RN Creative Dashboard — Design System".
3. Menu → **Plugins → Development → Import plugin from manifest…** and pick `tools/figma-design-system/manifest.json`.
4. Menu → **Plugins → Development → RN Creative Design System**. It takes a few seconds and reports what it built.

In a blank file it builds everything. In a file it built before, it **updates** it instead: it adds only what's new
(icons, text styles, and the pages or sections of new components and patterns) and leaves the existing components,
their instances and your edits alone. Run it again after the code gains components. It refuses any other file that
has content, so it never overwrites work.

### Update a file built earlier

1. Open the design system file in the Figma desktop app.
2. Menu → **Plugins → Development → RN Creative Design System** (import the manifest again if Figma asks).
3. It reports what it added, or "Already up to date". If a step fails, it removes only what it added.

Added on 2027-01-03: Form button, Form field, Select menu, Reply composer, Segmented control, Message row, Reply,
Confirm, Sent, Dialog and the Inbox preview pattern; 8 icons (reply, send, external-link, mail-open, copy, inbox,
arrow-left, triangle-alert); 5 text styles (UI/Semibold, Body/Small medium, Body/Caption, Site/Title, Site/Panel
title). The update also lets `status/bad` colour text, for the forms' error lines.

## What it builds

Organised like a design system, not a UI kit:

- **Cover** and **Getting started**: how the file maps to the code, the themes and the rules.
- **Foundations**: Colour, Typography, Spacing and radius, Elevation and Icons.
- **Components**, grouped as Actions, Forms, Navigation, Data display, Status and labels, Feedback and Layout: 43
  components from `src/components/dashboard` and the site's Contact dialogs (`src/components/pages/contact-forms.tsx`). Each has a documentation frame with its code source, variants, a
  properties table read from the component, do and don't, and examples in light and dark.
- **Patterns**: the dashboard preview and the inbox preview, put together from the components.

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
