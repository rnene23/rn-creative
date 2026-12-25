# RN Creative design system

The design tokens live in `src/app/globals.css`, and the fonts in `src/app/layout.tsx`.

Values were measured from the approved home page design (`public/images/home.jpg`, 1920px wide). Values marked **~** are estimates and need confirming in Figma.

## Colours

The light theme is the only theme for now.

| Token | Tailwind class | Value | Used for |
| --- | --- | --- | --- |
| `--brand-lime` | `bg-brand-lime` | `#CBF402` | Highlights, main CTA, icon strokes on dark |
| `--brand-ink` | `bg-brand-ink`, `text-brand-ink` | `#151515` | Dark section, icon tiles, text on lime |
| `--background` | `bg-background` | `#F1F1F1` | Page |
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

Both are loaded with `next/font/google` (Latin, `display: swap`). Next.js has no fallback metrics for Google Sans, so headings fall back to `system-ui` or `arial` without size matching.

### Type scale

Heading weights were measured by comparing stroke widths in the design render with our page (bold 700 for display and headings, semibold 600 for card titles). Buttons use semibold.

Each class sets the size, line height and, where listed, the letter spacing and weight. The first three scale fluidly between 375px and 1280px viewports.

| Class | Size | Line height | Letter spacing | Weight | Example in the design |
| --- | --- | --- | --- | --- | --- |
| `text-display` | 44px to 80px | 1.25 | -0.02em ~ | 700 | Hero "Designing digital experiences" |
| `text-heading` | 36px to 56px | 1.15 ~ | -0.02em ~ | 700 | "My works", "Design services" |
| `text-subheading` | 32px to 48px | 1.25 | -0.01em ~ | 700 | Case study title |
| `text-title` | 24px | 1.25 | | 600 | Card titles ("Product Design") |
| `text-body` | 16px | 1.5 | | | Paragraphs |
| `text-small` | 14px | 1.25 | | | Card copy |
| `text-caption` | 12px ~ | 1.4 | | | Image captions |
| `text-eyebrow` | 14px | 1 | 0.04em ~ | 600 ~ | "CASE STUDY" (use with `uppercase`) |

## Layout

| Token | Tailwind class | Value |
| --- | --- | --- |
| `--container-content` | `max-w-content` | 1120px content width |
| `--spacing-header` | `h-header` | 64px header height |
| `--radius` | `rounded-lg` | 16px for cards, panels and icon tiles |

shadcn derives the other radius steps from `--radius`: `rounded-sm` about 10px, `rounded-md` about 13px, `rounded-xl` about 22px.

### Component specs

| Component | File | Spec |
| --- | --- | --- |
| `ArrowLink` | `src/components/ui/arrow-link.tsx` | Lime pill with an ink arrow circle. `sm` 40px (header), `md` 44px (CTA panel), `lg` 48px (hero) |
| `PillLink` | `src/components/ui/pill-link.tsx` | Pill without an arrow, `tone` white or lime, same sizes |
| `Logo` | `src/components/layout/logo.tsx` | Lime icon, wordmark in the current text colour, 24px tall |
| `LogoMark` | `src/components/layout/logo-mark.tsx` | The lime R alone (decoration in the CTA panel) |
| `IconCard` | `src/components/sections/icon-card.tsx` | White card, 24px padding, 64px ink tile with a lime icon |
| `ProjectCard` | `src/components/sections/project-card.tsx` | 349 x 276px thumbnail card |
| Header | `src/components/layout/site-header.tsx` | 1120 x 64px pill (`rounded-full`), white at 80% with blur, sticky 16px from the top |

- Cards and grid items sit 24px apart (`gap-6`).
- Home sections are separated by `mt-28` (112px).
- The hero grid uses `--grid-line` (`#E6E6E6`), 194px cells.

## Icons

- **Lucide** (`lucide-react`) for all UI icons. It is the shadcn default.
- **Tabler** (`@tabler/icons-react`) **only for brand logos** such as Dribbble, Behance and LinkedIn, which Lucide does not include.

## Motion

`tw-animate-css` is installed for shadcn's CSS animations. No JavaScript animation library is used yet.

## Dark mode

Not approved yet. The `.dark` block in `globals.css` holds shadcn's neutral defaults and nothing turns it on.
