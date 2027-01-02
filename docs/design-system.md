# RN Creative design system

The design tokens live in `src/app/globals.css`, and the fonts in `src/app/layout.tsx`.

Values were measured from the approved home page design (`public/images/home.jpg`, 1920px wide). Values marked **~** are estimates and need confirming in Figma.

## Colours

The light theme is the only theme for now.

| Token | Tailwind class | Value | Used for |
| --- | --- | --- | --- |
| `--brand-lime` | `bg-brand-lime` | `#CBF402` | Highlights, main CTA, icon strokes on dark |
| `--brand-ink` | `bg-brand-ink`, `text-brand-ink` | `#151515` | Dark section, icon tiles, text on lime |
| `--background` | `bg-background` | `#F3F3F3` | Page (redesign, 2026-12-27 23:36) |
| `--foreground` | `text-foreground` | `#151515` | Headings and primary text |
| `--card` | `bg-card` | `#FFFFFF` | Cards and panels |
| `--primary` | `bg-primary` | lime | Main CTA ("Start a project") |
| `--primary-foreground` | `text-primary-foreground` | ink | Text on lime |
| `--secondary` | `bg-secondary` | `#FFFFFF` | White buttons ("Explore my work") |
| `--muted-foreground` | `text-muted-foreground` | `#3B3B3B` | Body copy |
| `--subtle-foreground` | `text-subtle-foreground` | `#636363` | Captions |
| `--muted`, `--accent` | `bg-muted`, `bg-accent` | `#E8E8E8` ~ | Hover and quiet backgrounds (not in the design) |
| `--border`, `--input` | `border-border` | `#DADADA` ~ | Dividers and inputs |
| `--ring` | `ring-ring` | ink | Focus ring |

### Contrast rules

Measured with the WCAG 2 formula:

| Pair | Ratio | Result |
| --- | --- | --- |
| Ink on page | 16.2:1 | AAA |
| Ink on lime | 14.3:1 | AAA |
| Body copy on page | 9.9:1 | AAA |
| Captions on page | 5.3:1 | AA |
| Lime on page | 1.1:1 | Fails |

- **Never use lime as text, or as an icon or line, on a light background.** Use lime only as a background with ink on top, or as a colour on ink.
- **The focus ring is ink, not lime,** so it shows on light backgrounds.

## Typography

| Role | Font | CSS variable | Tailwind class |
| --- | --- | --- | --- |
| Headings, display | Google Sans | `--font-google-sans` | `font-heading` (applied to `h1` to `h6` by default) |
| Body, UI | Inter | `--font-inter` | `font-sans` (default) |
| Dashboard system voice (labels, paths, IDs, numbers) | Google Sans Code | `--font-google-sans-code` | `font-mono` (2027-01-02, dashboard only) |

All three are loaded with `next/font/google` (Latin, `display: swap`). Next.js has no fallback metrics for Google Sans or Google Sans Code, so they fall back to `system-ui` or `arial` (mono: `ui-monospace`) without size matching.

### Type scale

Heading weights were measured by comparing stroke widths in the design render with our page (bold 700 for display and headings, semibold 600 for card titles). Buttons use semibold.

Each class sets the size, line height and, where listed, the letter spacing and weight. The first three scale fluidly between 375px and 1280px viewports.

| Class | Size | Line height | Letter spacing | Weight | Example in the design |
| --- | --- | --- | --- | --- | --- |
| `text-display` | 44px to 96px | 1.15 | -0.02em ~ | 700 | Hero "Designing digital experiences" |
| `text-hero` | 40px to 68px | 1.2 | -0.02em | 700 | About hero ("Designer first", "building what I design.") |
| `text-heading` | 36px to 56px | 1.15 ~ | -0.02em ~ | 700 | Page and panel titles ("Have a project in mind?") |
| `text-section` | 40px to 96px | 1.2 ~ | -0.02em ~ | 700 | Big section titles ("My works", "Design services", process, "Have a project in mind?", the About titles); `SectionHeading` aligns them left, right or centre |
| `text-feature` | 36px to 64px | 1.25 | -0.01em ~ | 600 ~ | The home case study title (Home.jpg, 2026-12-28 03:14) |
| `text-subheading` | 32px to 48px | 1.25 | -0.01em ~ | 700 | Case study title |
| `text-panel` | 30px | 1.2 | -0.01em ~ | 600 ~ | Contact page location card title ("Based in Metro Manila, Philippines") |
| `text-title` | 24px | 1.25 | | 600 | Card titles ("Product Design") |
| `text-body` | 16px | 1.5 | | | Paragraphs |
| `text-small` | 14px | 1.25 | | | Card copy |
| `text-caption` | 12px ~ | 1.4 | | | Image captions |
| `text-eyebrow` | 14px | 1 | 0.04em ~ | 600 ~ | "CASE STUDY" (use with `uppercase`) |

## Layout

| Token | Tailwind class | Value |
| --- | --- | --- |
| `--container-content` | `max-w-content` | 1120px content width |
| `--spacing-header` | `h-header` | 64px header height (full-width header, 2026-12-28 03:14) |
| `--radius` | `rounded-lg` | 14px for cards and the header |

The radius steps are set by hand from the redesign (2026-12-27 23:36): `rounded-sm` 6px, `rounded-tab` 8px (the work filter tabs, 36px tall; 2026-12-29), `rounded-md` 10px (buttons, nav focus ring, the theme toggle), `rounded-tile` 12px (icon tiles), `rounded-lg` 14px (cards, header); md and lg were raised 2px on 2026-12-28, `rounded-xl` 16px (panels), `rounded-2xl` 20px (the home contact panel).

### Component specs

| Component | File | Spec |
| --- | --- | --- |
| `ArrowLink` | `src/components/ui/arrow-link.tsx` | Lime button (8px corners) with an ink arrow circle. `sm` 40px (header), `md` 44px (CTA panel), `lg` 48px (hero) |
| `PillLink` | `src/components/ui/pill-link.tsx` | Button without an arrow (8px corners), `tone` white or lime, same sizes |
| `Logo` | `src/components/layout/logo.tsx` | Icon in ink on the light theme (as `logo-lockup-on-light.svg`, 2027-01-02: lime was too faint on the light page) and lime with its olive fold on dark (`--logo-mark`, `--logo-shade`); wordmark in the current text colour; 24px tall |
| `LogoMark` | `src/components/layout/logo-mark.tsx` | The lime R alone (decoration in the CTA panel) |
| `IconCard` | `src/components/sections/icon-card.tsx` | White (or ink) card, 20px padding, a 52px line icon with no tile (home redesign, 2026-12-28 04:21): ink on white, lime on ink; the home services and process cards |
| `ProjectCard` | `src/components/sections/project-card.tsx` | 349 x 276px thumbnail card |
| Header | `src/components/layout/site-header.tsx` | A full-width bar, 64px tall, flush with the top of the page; its contents line up with the 1120px content column (page redesign, 2026-12-28 16:09); sticky, with blur; Home is a nav link too |
| Footer | `src/components/layout/site-footer.tsx` | An ink band the full width of the page (2026-12-28 16:09), its contents in the content column: the logo, the tagline (`text-panel`) and a summary on the left; Pages, Services (plain text) and Contact (email, social icons, "Start a project") columns on the right; a white 10% hairline over the copyright and "Metro Manila, Philippines · GMT+8" |

- Cards and grid items sit 24px apart (`gap-6`).
- Page sections are separated by `mt-section` (`--spacing-section`, 72px on phones to 112px from 1280px wide, 2026-12-29), and the footer sits the same distance below the last section. A section title or intro sits 48px (`mt-12`) above its content.
- The home hero sits on a dark band, `--ink-band` (`#151515`), from the top of the page to 152px into the slider frame (redesign, 2026-12-27 23:36); Work and Contact open on a 640px band. The bands' grid is the `ink-grid` utility: `--ink-line` (`#1E1E1E`) lines 175px apart, centred, and `--grid-rows` rows that divide the band evenly (6 on home, 4 on Work and Contact). The About hero's ink half has 160px columns from the seam. `--ink-raised` (`#232323`) is the header over the bands; `--ink-mark` (`#2C2C2C`) is the quiet R on the home contact panel. `--grid-line` (`#E6E6E6`) is the grid colour on the page background. The header's tone follows the band under it (reversed back on 2026-12-28 to match Home.jpg, the user's request): over any element marked `data-header-ink` (the dark bands) it is dark, `--ink-raised` (`data-tone="ink"`, `layout/header-bar.tsx`), and over the light page it is white at 92%. Its "Start a project" button follows suit: lime with an ink circle on the dark header, ink with a lime circle on the light one (`ArrowLink tone="header"`). The hero demo's low fidelity wireframe (`public/images/recova-customers-wireframe.svg`) is in dark mode (2026-12-28, the user's request): a `#1C1C1C` canvas, `#262626` panels and grey placeholder shapes, the same layout as before so the divider still lines up. The light page grid behind the home case study is `page-grid`: the same centred 175px columns with 165px rows in `--grid-line` (`#E6E6E6`), fading out at the top and bottom (2026-12-28 04:21).

## Icons

- **Lucide** (`lucide-react`) for all UI icons. It is the shadcn default.
- **Tabler** (`@tabler/icons-react`) **only for brand logos** such as Dribbble, Behance and LinkedIn, which Lucide does not include.

## Motion

Animation uses two libraries, each with its own job. One element is animated by one library only, so they never fight.

- **GSAP** (`gsap`, `@gsap/react`, with ScrollTrigger and SplitText) for timelines and scroll-driven scenes.
- **Motion** (`motion/react`) for component states: entrances on scroll, hover, press and layout.
- `tw-animate-css` stays for shadcn's own CSS animations (the mobile menu sheet).

### Smooth interaction (approved 2026-12-26)

The feel is modelled on tritally.com.au: one curve, soft ink shadows and slow, calm settling. Everything plays at **2× the reference timings** (`SPEED = 2` in `tokens.ts`; change it there to retune the whole site).

- **One curve:** `cubic-bezier(.2,.7,.2,1)`. CSS: `ease-smooth` (`--ease-smooth`). Motion: `motionTokens.ease` or `smooth(duration, delay)`. GSAP: the `"smooth"` CustomEase (`motionTokens.gsapEase`), registered in `motion/gsap.ts`.
- **Durations** (`motionTokens.duration`): press 0.2s, button 0.6s, card 0.8s, settle 1s, reveal 1.6s, intro 1.8s. Stagger 0.16s, rise 28px, card lift 4px.
- **Outline text:** `text-outline` draws words as a thin stroke in the text colour with no fill, in medium weight with a 1.5px stroke, the same on every outline title (2027-01-02; page titles were 1px before) ("that work.", "Creative services", "From idea to", "project in mind?"). It works with the ghost fill typing.
- **Shadows** are soft layered ink, never lime: `shadow-soft-lg` (cards, scrolled header), `shadow-btn-hover`, `shadow-chip`, `shadow-halo` (slider handle).
- **CSS utilities** in `globals.css`:
  - `smooth-btn`: lifts 2px and the shadow blooms (0.6s). `smooth-sheen`: a light sweep across lime buttons (1.8s).
  - `smooth-chip`: small round buttons and pills lift 1px with a soft shadow.
  - `smooth-card`: lifts 4px with `shadow-soft-lg` (0.8s). `smooth-press`: presses down on click.
  - `smooth-underline`: draws in from the left and leaves to the right (0.9s); kept on `aria-current="page"`.
  - `roll-label` (`ui/roll-label.tsx`): button labels roll up to a copy of themselves (0.84s).
  - Images marked `data-fade` (`ui/fade-image.tsx`) fade in from a soft blur once loaded.
  - Focus outlines ease in over 0.5s (base layer, so component transitions win).
- **Page transitions:** each page is wrapped in `<PageTransition>` (`motion/page-transition.tsx`), React `<ViewTransition>` as the Next 16 guide describes. The old page fades and sinks (0.4s), the new one rises in (1.2s after 0.4s). The header has its own `site-header` layer, kept still and on top, so it never hides during a page change. Off with reduced motion.
- **Cursor drift (subtle):** `<Drift>` (`motion/drift.tsx`) moves children marked `data-depth` by depth × 6px toward the cursor, eased over 1.8s with the CSS `translate` property, so it adds to GSAP and Motion transforms. Used on the hero slider (frame 1, screens -0.5) and the home case study media (1). Mouse only; off on touch and with reduced motion.
- **Fast things stay fast:** the hero highlight parallax follows the cursor at 0.6s, so pointer tracking never feels laggy.

Shared values are in `src/components/motion/tokens.ts`. Use them instead of new numbers. Import GSAP from `@/components/motion/gsap`, which registers the plugins.

| Element | Effect | Library | Where |
| --- | --- | --- | --- |
| Hero headline | Words rise out of a mask, lime blocks wipe in | GSAP (SplitText) | `motion/hero-motion.tsx` |
| Hero intro, buttons, slider | Rise in after the headline | GSAP | `motion/hero-motion.tsx` |
| Hero grid | Drifts as the hero scrolls away | GSAP (ScrollTrigger) | `motion/hero-motion.tsx` |
| Hero parallax lift | Option D of the scroll options canvas (chosen 2026-12-30): over the first 70% of a screen of scrolling, the headline, intro and buttons sink at about half the scroll speed, fade to 10% and blur to 5px, while the demo frame rises 64px faster, grows to 104% and its `shadow-soft-lg` fades in, so the demo comes forward as the text recedes. Scrubbed (0.6s smoothing), reverses on the way back up. Wrappers only (`data-hero-lift-text`, `data-hero-lift-frame`, `data-hero-lift-shadow`), so the intro and cursor drift keep their own transforms. Reduced motion: none | GSAP (ScrollTrigger) | `motion/hero-motion.tsx` |
| Hero highlight parallax | As the cursor moves over the hero, the headline tilts toward it (up to 6° and 8°), the lime blocks slip up to 12px behind their words like print out of register, and the grid drifts up to 10px. Eases back when the cursor leaves. Mouse and trackpad only; none on touch or with reduced motion. Chosen 2026-12-27 (option I), replacing the horizon grid | GSAP (`quickTo`) | `motion/hero-parallax.tsx` |
| Hero inspect mode | Hovering a hero part marked `data-inspect` (headline, highlights, intro, both buttons, slider) selects it as in a design tool: an ink box with corner handles, its name and style ("Primary button · 48px pill · Inter 600, 14"), its size in lime, and the spacing to its nearest neighbours. Read live from the page. Mouse and trackpad only; the box jumps instead of gliding with reduced motion. Chosen 2026-12-27 (option K); the version on every button was reverted the same day | Canvas + GSAP ticker | `motion/inspect-overlay.tsx` (mounted once in `app/layout.tsx`) |
| Page headers (Work, case study, About, Contact) | Title words rise out of a mask and untilt (4°); eyebrow, intro and meta rise after it | GSAP (SplitText) | `motion/page-intro.tsx`, `pages/page-header.tsx` |
| Section titles (ghost fill) | Each section title (home, About, case study sections, the contact panel) sits in a faint tint of its own colour and fills letter by letter behind a caret once 60% of it is in view, 45-100ms a letter at the preview's pace (not doubled); the caret blinks 1.4s, then goes. Reduced motion or no script: filled at once. Page hero titles keep their own intro. Chosen 2026-12-28 (option G) | React + CSS (`[data-ghost-letter]` in globals.css) | `motion/ghost-type.tsx` |
| Work grid | Cards rise in one by one on page load (the filter was removed, 2027-01-02) | Motion | `pages/work-grid.tsx` |
| Work cards | Lift with a soft shadow, press on click, picture zoom | CSS (`smooth-card`), Motion | `pages/work-grid.tsx` |
| Case study progress | Ink bar along the top fills as you read | Motion (`useScroll`, `useSpring`) | `motion/reading-progress.tsx` |
| Case study cover | Inset wipe and zoom as it scrolls in (same scene as the home case study) | GSAP (ScrollTrigger) | `CaseStudyScene` |
| Case study sections | Titles stick on the left while the content reveals on the right | CSS sticky + Motion | `app/(site)/work/[slug]/page.tsx` |
| About page (from `public/images/About.jpg`, updated 2026-12-27, 21:02) | The hero is split white and ink down the middle and reaches up behind the header, which turns ink over it (`data-header-ink`). The ink half carries the home hero's grid (1px lines every 194px, white at 6%, starting on the seam), which fades in (`HeroGrid`); the lime seam line, drawn over the portrait, draws down from the top (`SeamLine`); on laptops and up the hero is clamp(33.5rem, 45vw, 52rem) tall with the portrait clamp(30rem, 40vw, 46rem) wide; the headline and bios rise in with `PageIntro`; the portrait stands on the seam, grey on the white half and in colour on the ink half, and its two halves open outward from the centre line (1.8s). What I do (one white panel: the three design services as rows with ink icon tiles, the Front-end ink card beside them) and How I work (six cards, 3 x 2, the icon beside the text; icon tiles are ink with lime icons) rise in a wave; cards lift on hover (`smooth-card`). The Front-end code types in line by line, then a lime caret blinks (`CodeLines`). The three tool layers (white, ink, grey, 20px apart) rise one after another (`StackLayer`); chips lift on hover. Below lg the hero stacks (white, portrait, ink) | GSAP, Motion | `app/(site)/about/page.tsx`, `motion/about-motion.tsx`, `motion/split-portrait.tsx` |
| About experience | Option D, overlap lanes (chosen 2026-12-28): an ink card at the content width, 24px padding on every side. From md up, a year axis with a line per year and one lane for each set of jobs that overlap (worked out from the dates), with numbered bars: lime for current jobs, lime outline for past ones. Each bar wipes open from its start year, one after another (`GrowBar`, inside a `Reveal`). Below it, numbered cards (5 across on lg, 2 on sm, 1 on phones) give the years, company and role, and rise in a wave. The chart is hidden from screen readers since the cards say the same; below md only the cards show | Motion | `pages/about-experience.tsx`, `content/about.ts` |
| FAQ | Round chevron turns over and fills ink with a lime icon (0.8s); the answer opens on the smooth curve (0.9s) and its text fades in | CSS, tw-animate-css | `ui/accordion.tsx` |
| Compare slider (annotated, option E, chosen 2026-12-27) | Divider sweeps once after load (to 16%, 86%, back to 50%) and stops for good when the visitor drags or uses keys. As the divider passes a part of the wireframe, an ink note with a lime dot names it (fades and scales in, 0.8s); a note shows only once it fits beside the divider, measured in px. The "Low fidelity" and "High fidelity" side labels fade out near their edge. Notes from md up; side labels everywhere. Notes are `hero.compare.notes` in `content/home.ts` (top-left corner in % of the screen). The divider is ink, never lime. Handle grows on hover and focus with a soft halo, shrinks on press. The slider drifts with the cursor | GSAP, Motion, CSS (`Drift`) | `sections/compare-slider.tsx` |
| Header | Drops in on load; once scrolled it settles to 98.5% with a soft shadow (1s). Nav links use the edge bar on a rule (option H, chosen 2026-12-28): each link is the full header height, a hairline runs along the header's bottom edge (border grey, white at 10% on ink), and the current link's 2px bar sits on it, full link width (ink on light, lime on ink). Each link draws its own bar from its centre (scaleX, 0.6s, smooth curve): hover grows it to 30%; on click the new bar carries on to full width while the old one shrinks into its centre; the mobile menu marks the current page with a static grey pill. The theme and menu buttons use `smooth-chip` | Motion, CSS | `layout/header-bar.tsx`, `layout/nav-links.tsx` |
| Section headings | Rise in on scroll | Motion | `motion/reveal.tsx` (`Reveal`) |
| Works mosaic | Selected work as a 3 x 2 mosaic of six covers (`public/images/Selected work.png`, 2026-12-29; it replaced the outline ticker of 2026-12-28): three even columns at lg that fill the content width (20px gaps), every cover 4:3 (made even 2026-12-29), 16px corners (`rounded-xl`); two columns on tablets, one on phones. The covers link to their case studies, rise in one after another, zoom on hover under an ink wash (70% at the bottom to 10% at the top, 2026-12-29; hover and focus only) and show a white label with the title and its service category (UX/UI Design, or Front-end Development for Web development), on hover or focus (always on touch screens). Titles and order as given 2026-12-29: Mobile applications, Scanner applications, Web applications, Public website, Design systems, Web development (its Work cover); Graphics, Logos and Information Architecture stay on the Work page | Motion | `sections/works-mosaic.tsx` |
| Project cards | Soft shadow blooms, picture zooms in on hover | Motion, CSS | `sections/project-card.tsx` |
| Service, process and contact cards | Rise in one by one; lift with a soft shadow on hover (`smooth-card`), icon tilts | Motion, CSS | `motion/reveal.tsx` (`StaggerList`, `HoverCard`, `HoverTile`) |
| Case study | Image frame opens from an inset wipe and settles from a zoom, tied to scroll; text rises in. The media drifts with the cursor | GSAP (ScrollTrigger), CSS (`Drift`) | `motion/scroll-scenes.tsx` |
| Contact card and project brief | The title, copy, buttons and brief rise in (`ContactScene`). The brief's four bars fill with lime (scaleX, 1s); each step slides 24px in the direction of travel as the old one slides out (Motion, 0.4s; only a fade with reduced motion), and focus moves to the new step's title. After Send, the thank-you rises 12px in (Motion, 0.4s) | GSAP (ScrollTrigger), Motion | `motion/scroll-scenes.tsx`, `sections/project-brief.tsx` |
| Contact dialogs (2027-01-02) | Start a project and Request my resume fade and scale in from 95% over the `bg-scrim` backdrop (0.6s, `ease-smooth`; no animation with reduced motion). In Start a project, the white pill slides between Quick message and Step by step (Motion `layoutId`, settle) and the panel fades across. After Send, the thank-you rises 12px in | Motion, tw-animate | `pages/contact-forms.tsx`, `ui/dialog.tsx` |
| Buttons | Lift 2px, shadow blooms, lime ones get a sheen, label rolls, arrow circle turns white; press on click | CSS | `ui/arrow-link.tsx`, `ui/pill-link.tsx`, `ui/roll-label.tsx` |
| Mobile menu | Panel glides in from the edge (1.1s, out 0.6s), backdrop fades (0.8s), links rise in one by one | tw-animate-css, Motion | `layout/mobile-nav.tsx`, `ui/sheet.tsx` |
| Footer | Rises in; links use `smooth-underline`, social icons `smooth-chip` | Motion, CSS | `motion/reveal.tsx`, `layout/site-footer.tsx` |
| Page changes | Old page fades and sinks, new one rises in | React `ViewTransition` | `motion/page-transition.tsx` |

Rules:

- **Reduced motion is always respected.** Motion runs inside `MotionConfig reducedMotion="user"` (transforms off, fades kept). GSAP code goes inside `gsap.matchMedia()` with `motionOk` from the tokens, so it does not run at all.
- **No flash before the hero intro.** Hero parts marked `data-hero-reveal` are hidden in CSS only when scripts run and motion is welcome; GSAP shows them. If the script never loads, a CSS fallback shows them after 3 seconds.
- **Scroll entrances run once.** Content does not hide again when scrolled back.
- **Animate transforms, opacity and clip-path only,** not layout properties, except the section-dot height and the FAQ answer height.
- **Use the smooth utilities and tokens** for new interactive parts rather than new durations, curves or springs. Tailwind durations follow the 2× table (for example `duration-600` for buttons, `duration-800` for cards).
- **Theme toggle.** `layout/theme-toggle.tsx` is the design's 40px round white button beside the header CTA (also in the dashboard rail from lg, and the dashboard phone bar). It is a switch labelled "Dark mode": a moon in light, a sun in dark. On hover it lifts (`smooth-chip`) and the icon turns 45°.
- **`cn` knows the type tokens.** `src/lib/utils.ts` registers display, heading, subheading, title, body, small, caption and eyebrow as font sizes, so `text-body text-white` keeps both. Every component, shadcn ones included, must import `cn` from `@/lib/utils`, not from the `cn` package.
- **Placeholders, not invented facts.** Use `<Missing>` (`ui/missing.tsx`) for any fact not supplied yet; it renders a dashed "[Add …]" label.
- **Inspect mode is for the hero only.** Only parts marked `data-inspect="Name"` are inspectable, all in the hero; buttons elsewhere are not. Add `data-inspect-plain` to show the name without the font. Spacing is measured inside the nearest `data-inspect-scope` (the hero).
- **Read `params` inside `<Suspense>`.** Partial Prefetching shares one shell for every link to a route, so a page must not await `params` at the top. Pass the promise to a child inside `<Suspense>` with a fallback shaped like the content (see `CaseStudy` and `CaseStudySkeleton` in `app/(site)/work/[slug]/page.tsx`).
- Server components stay server components: wrap them in the client helpers (`Reveal`, `HoverCard`, the scenes) and mark parts with `data-*` attributes instead of making them client components.

## Dark mode

"Graphite" (2027-01-02, after the Graphite screenshots in `public/images/Dashboard`). The `.dark` class on `<html>` switches it.
- **Switching.** `lib/theme-script.ts` runs inline in the head before the first paint: a saved choice (`localStorage.theme`). Light is the default: with no saved choice the page is light, whatever the system setting. `lib/theme.ts` has `useTheme()` and `setTheme()`; other open tabs follow.
- **How it works.** `.dark` flips the two base colours rather than renaming classes. `white` (`--paper`: cards, raised buttons) becomes the charcoal card `#232428`, and `brand-ink` (text, main buttons) becomes near-white `#F2F2F3`. So an ink button turns into a light pill with dark text, as in Graphite. Lime stays lime. The panel greys and the `shadow-dash-*` shadows (through `--dash-shadow-*`) have dark values.
- **Keeping true ink.** Anything on a lime fill (`bg-brand-lime`, `bg-primary`), and an ink tile with a lime icon (`bg-brand-ink text-brand-lime`), keep the light ink and white automatically. Mark other areas that must stay ink with the `keep-light` utility: an ink surface with lime lines or dots on it (the project brief, the compare slider, the map, the "In build" notice, the chart callout), the dashboard rail and logo tiles, and lime highlight words whose lime is a separate layer (hero, Work, Contact).
- **Scrims.** Dialog backdrops use `bg-scrim` (`#151515` in both themes), not `brand-ink`.
- **About hero.** The build half stays ink (`keep-light`): its white "design." sits over the dark sweater in the photo. The design half uses `--split-design`, the Frost grey in light and `#2A2B2F` in dark, so the split still reads.
- Contrast on the card (`#232428`): text 13.9:1, body (`--muted-foreground` `#C4C5CA`) 9.0:1, captions (`--subtle-foreground` `#9A9CA2`) 5.6:1, and 5.2:1 on the inset grey.

## Redesign (2026-12-27 23:36)

All four pages were matched to the updated designs in `public/images/` (Home, Work, About, Contact) at 1920px wide, within a few pixels. Animations were kept, except where a design removed the element that carried one:

- Home "Design services" is now the four-column `ServicesPanel` (`sections/services-panel.tsx`, shared with About "What I do"), so the old three-card accordion and its animation are gone. The columns rise in one after another.
- About "What I do" no longer has the Front-end code card, so the typing code (`CodeLines`) no longer shows.
- The tool chips no longer carry logos.
- The Pause button under the moving project rows is kept although the design has none: moving content needs a way to stop it.

## Home redesign, 2026-12-28 04:21

From `public/images/Home.jpg` (04:21). The works title is "Design works". The service and process cards show 52px line icons with no tile (56px on the screen, reduced on request). The case study sits on `page-grid`. On the contact panel the lime R is 424px wide and stands behind the portrait, its top 137px above the panel and cut at 76% of its height; the portrait's hair rises 104px above the panel. The hero copy sits 8px lower and the buttons 20px further below the intro (md and up), so the band ends 28px lower. Kept against the screen: the UX/UI and Plan/Design icons, the Scanner cover in the case study (the screen's phone mockup image is not supplied) and the written copy where the screen has placeholder text.

## Page redesign, 2026-12-28 16:09

From `public/images/Home.jpg`, `Work.jpg`, `About.jpg`, `Contact.jpg` and `Have a project in mind form.png` (16:09).

- **All pages:** the header's contents sit in the content column. The footer is the new ink footer (see Components). The light `page-grid` shows behind the lower home sections (process and contact), the Work cards, the About tools and the Contact cards; no longer behind the home case study.
- **Home:** the covers run above the outline names strip (1.5px outline now, as the section titles). "Creative services" is solid again; "Case study" is in outline. "Have a project in mind?" is a white card (`rounded-2xl`, 18px padding): the title (`text-hero`, two lines), copy and buttons ("Request my resume" in the new `outline-ink` pill) on the left, and the four-step project brief on ink (400 x 400px, `rounded-lg`) on the right. The brief: Step n of 4 with four bars; What do you need? (the four services, one or more); When would you like to start? (As soon as possible, 1 to 3 weeks, 1 to 3 months, Just exploring); Your details (name and email, required, side by side over an optional message; changed 2027-01-02); Ready to send? (a summary). Next stays off until the step is answered. Send (the lime pill) inserts the brief into the Supabase table `contact_messages` (approved 2027-01-02, for this form only). While it sends, the button reads "Sending..." and ignores extra presses. On success, a lime check and a thank-you replace the step. On an error, the answers stay and an alert offers an "Email me instead" mailto link. A hidden `website` field catches bots. The lime R and the portrait are gone from the home page; `LogoMark` is no longer used.
- **Work:** "real problems" is in white outline; the filter bar sits inside the band, 34px above its bottom edge (Work.jpg, 16:37), with the cards 120px below the band. (The band and the filter bar were removed on 2027-01-02.)
- **About:** "Designer first" is in outline and both bios are italic. What I do has an intro and the home page's four cards (Front-end on ink); `ServicesPanel` was removed. "How I work" is in outline, right-aligned, with an intro; its cards show a 40px line icon with no tile. "Tech" solid and "stacked" in italic outline, with an intro; the ink Design card's chips have lime labels, and the white cards' ink tiles have white icons. Design tools reordered: Figma, Adobe XD, Adobe Photoshop, Adobe Illustrator, Balsamiq, Canva.
- **Contact:** "build something" is an ink outline on the lime block. The cards and the location card show a 44px line icon with no tile.
- **Contact forms (2027-01-02, after the reference contact page, in this site's look):** For clients opens "Start a project" and For employers opens "Request my resume" (`ArrowButton`, the `ArrowLink` look on a button); the header's Start a project links to `/contact#start-a-project`, which opens the first. Both are 480px cards in the site's component style that follow the theme (`bg-white`, `rounded-frame`, 20px padding, `shadow-soft-lg`; changed from ink panels the same day, the user's request), with a mono eyebrow after the ok dot, a `text-panel` title, the intro and a grey round close button. The fields are the dashboard's grey inset fields, the switch is the segmented control (grey track, raised white pill), picked chips are ink, and Send is the ink button (light in Graphite), no lime buttons (`forms/form-styles.ts`, tone card); focus starts in the name field, and a click outside does not close them. Start a project switches between Quick message (name and email side by side, a project type dropdown (shadcn Select, 2027-01-03: a grey inset trigger whose chevron turns over when open; the list drops 8px below at the trigger's width, a white card with `shadow-soft-lg`, the hovered option on `dash-panel`, a check on the chosen one; "Choose a project type." if none is picked), a required message, "I'll reply to the email you enter above.") and Step by step (the home brief, `ProjectBrief tone="card"`, which stays ink on the home page). Request my resume: name and optional company side by side, work email, Send request, then a "Prefer email?" box (the address as an email link, a copy button, the suggested subject). Both send through the server action `submitContact` (`lib/contact-submit.ts`, 2027-01-03; the home brief too), which inserts into `contact_messages` with `kind` project, resume or brief (migration `20270102180000`) and emails the owner a notification through Gmail with Reply-To set to the visitor; the hidden bot trap is `rn_trap`, marked for autofill and password managers to skip (as `website` it was autofilled, and real sends were dropped), and on an error keep the answers and offer a filled-in email link. The copy is `forms` in `contact.json` (dashboard: Contact, Forms).
- **Dashboard inbox (2027-01-03):** `/dashboard/inbox` lists what the forms sent, newest first (up to 500), in the dashboard's parts: a segmented filter (All, Unread, Projects, Resume, with counts), a search field, and rows with an ink dot when unread, the name, the form (Quick message, Project brief, Resume request), the company and the first line; the open message beside it (below lg they take turns) with its form tag, name, email (link and copy), Company, Project type or Services, Timeline, Received, the message on `dash-panel`, Reply (the ink pill: a mailto with "Re: …" and the message quoted), Mark read or unread, and Delete with an inline confirm. Opening an unread message marks it read. Changes show at once and are undone if the server refuses them. The sidebar shows the unread count (lime badge), the search menu lists the inbox, and the Overview has a New enquiries card (the latest three, each opening `?m=<id>`). Without `SUPABASE_SECRET_KEY` the page shows the three setup steps. Replying (2027-01-03): under the message, your earlier replies (outlined, indented, marked "Sent from the inbox" or "Opened in Gmail") and a Reply box on `dash-panel` (a white field starting "Hi <first name>,"; To and the "Re: …" subject above it). Send (ink, Ctrl Enter) emails it from your Gmail through `lib/mail.ts` when `GMAIL_APP_PASSWORD` is set, with their message quoted under it; Open in Gmail fills in a Gmail draft in a new tab; both save the reply (`contact_replies`). The Email app link opens the default mail app and saves nothing. A replied message gets a Replied tag and a reply icon in the list. Files: `lib/inbox.ts` (server only), `lib/inbox-actions.ts`, `components/dashboard/inbox/inbox-view.tsx`; `read_at` from migration `20270103090000`.
- Kept against the screens: the pause button, the written copy where the screens show placeholder text (section intros, brief hints), and "Contact" as the footer's third label (the screen repeats "Pages").

## Copy guide, 2026-12-28

The text on every page follows `public/images/RN Creative - Website Copy and Implementation Guide.md`. The hero headlines were kept as they were, at the user's request. Layout changes that came with it:

- Home: a "View all projects" link under the works mosaic, and a discipline line over the case study title. The brief's Next button reads "Continue".
- Work: each card shows its discipline tags, title, product type, summary and a "View project" link. The filters (All work, UX/UI Design, Graphic Design and Front-End Development, 2026-12-29) were removed on 2027-01-02: every project shows at once, and the services remain as the cards' tags. The six current projects stay (the user's call); the guide's proposed list is not used.
- About: My expertise and How I work have their own card text (Home's icons and titles). Work experience has an intro and a "Request my resume" link. Tools & technologies has four groups, the last one "Other tools" with WordPress. Recognition is not added until the awards are confirmed.
- Contact: the location card has a description and Location, Local time, Time zone and Work setup rows; the coordinates are gone.
- Footer: the third column is "Get in touch", and the location reads UTC+8.

## Content dashboard (2027-01-02)

The dev-only editor at `/dashboard` (see README, "Content dashboard"), modelled on the Frost screenshots in `public/images/Dashboard` (light only, RN Creative's tokens and fonts, none of the reference's names). Parts live in `src/components/dashboard`; `ui.tsx` holds the primitives.

**Structure.** One rounded frame (`rounded-frame`, 28px, `bg-dash-frame`) fills the window and holds three columns:
1. the icon rail: an ink capsule of places (the selected one raised, with a lime mark inside the ink), a light capsule with the fill meter and the rotated studio name, and an ink "open the site" button
2. the sidebar (`bg-dash-panel`): the studio card, search (⌘K), Workspace and Pages with counts, Live status, By service in an inset box, and the owner card
3. the page panel, which scrolls on its own. It holds a mono breadcrumb, the title (`text-dash-title`), a meta line and the actions on the right, then white cards (`rounded-card`, 20px, `shadow-dash-card`).

Below lg the sidebar is hidden and the places scroll across the top of the panel.

**Surfaces, from back to front:** `--background` page, `--dash-frame` #dcdce1, `--dash-panel` #ebecef, `--dash-inset` #e0e1e6 (search, inputs, filters, waiting cards), white cards. The selected item is a raised white pill (`shadow-dash-raised`). Depth comes from shadows, not borders: lines appear only between table rows (`--dash-line`).

**Colour means status, nothing else:**
- Ink is what acts: primary buttons (`shadow-dash-ink`), the rail, avatars, filled marks.
- Lime is the one fill with ink text in an area ("94% filled", "3 unsaved changes", the Needs you count), or a colour on ink (the rail mark, the callout dot). Status dots on light are lime with an ink ring (`Dot tone="ok"`), never lime alone.
- `--signal-red` #e0533d marks missing or failed: a dot or a single bar, never a fill.
- A hollow ring means empty, scheduled or hidden.

**Type:** `font-mono` `text-micro` (11px, uppercase via `MonoLabel`) for breadcrumbs, group labels, column headers, IDs and numbers; Inter `text-ui` (13px) for nav, rows, inputs and buttons; Google Sans for card titles, page titles and the overview figure (`text-stat`, 72px, weight 400). These four sizes are registered with `cn` in `src/lib/utils.ts`.

**Patterns:** underlined tabs with counts, inset pill selects, tables with mono headers and a `MarkStrip` (one bar per field: ink filled, hatched empty, red missing), status pills, the banner (ink tile with a lime icon, a sentence, an ink action), the Needs you queue (the first card white and raised, the rest hatched inset), and key hints (`Kbd`, `InkKbd`).

**Every number is real.** The overview, sidebar and rail read the content files (`src/lib/dashboard/stats.ts`): field counts, covers, close-ups, empty profile links, TODO notes in the content modules. No sample data, and no analytics.


## Frost site (branch `frost-site`, 2027-01-02)

The public pages take on the dashboard's Frost look (public/images/Dashboard), for review before it replaces the ink design.

- **Surfaces.** The page is `bg-dash-panel`. The bands that were ink (home hero, project pages) are
  rounded `bg-dash-frame` windows (Work's and Contact's were removed on 2027-01-02: their titles sit on the page colour), 8 to 12px in from the edges, with a faint `frost-grid` (`--frost-line`). The About
  hero keeps its design/build split inside the same window. The footer is a white card (its grey frame was removed 2027-01-02).
- **Band column.** Content inside a band (and the header) uses `band-column`: 24px of page margin, 32px from 640px,
  so it sits 16 to 20px inside the window on small and mid screens, and the 1120px content width on wide ones.
- **Cards.** White, `rounded-card` (20px), `shadow-dash-card`, no borders. Icons sit on a 44px `rounded-tile`: grey
  (`bg-dash-panel`) with an ink icon, or ink with a lime icon for the one highlighted card.
- **Header.** A clear bar with floating parts: the nav is a segmented control (`bg-dash-panel/95` track, white raised
  pill on the current page, gliding with Motion), a white round theme toggle and the ink CTA. It has no dark tone any
  more. The gallery view switch sits on a sunken track (`shadow-dash-track`); the Work filter, the same control, was removed on 2027-01-02.
- **Buttons.** Full pills. Ink with `shadow-dash-ink` and a lime arrow circle is the primary; white with
  `shadow-dash-raised` is the secondary. Lime stays a fill with ink text: the title highlights and small marks.
- **Type.** Headings are medium (500) with tighter tracking; eyebrows, categories, labels and facts use the mono
  micro label (Google Sans Code, uppercase, 0.08em). Lime dots on light get an ink ring.
