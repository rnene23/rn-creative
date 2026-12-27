# RN Creative

Portfolio website for RN Creative, the design studio of Randy Nene: UX/UI, web, branding and front-end work.

The foundation (framework, component library, design tokens) is complete, and the **home page** is built from the approved design. Some images and copy are still placeholders (see Open items). Other pages are built one at a time, after approval.

## Requirements

- Node.js 24 or later (see `.nvmrc`)
- npm

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the development server (Turbopack) |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Generate Next.js route types, then run the TypeScript compiler |

## Stack

All versions are pinned exactly in `package.json`.

| Area | Package | Version |
| --- | --- | --- |
| Framework | Next.js (App Router, `src/` folder) | 16.5.3 |
| UI runtime | React, React DOM | 19.3.1 |
| Language | TypeScript | 6.0.3 |
| Styling | Tailwind CSS (with `@tailwindcss/turbopack`) | 4.3.5 |
| Components | shadcn/ui (Radix base, Nova preset) | 4.24.1 |
| Primitives | radix-ui | 1.9.1 |
| UI icons | lucide-react | 1.96.0 |
| Brand logos | @tabler/icons-react | 3.62.0 |
| Animation utilities | tw-animate-css (CSS only) | 1.5.0 |
| Scroll and timeline animation | gsap, @gsap/react | 3.15.1, 2.1.2 |
| Component animation | motion | 15.0.3 |
| Linting | ESLint with eslint-config-next | 9.39.5 |

Notes:

- **ESLint stays on 9.** `eslint-config-next` 16.5.3 includes plugins (react, jsx-a11y, import) that do not support ESLint 10 yet. Move to 10 once they do.
- **TypeScript stays below 6.1.** `typescript-eslint` 8.77 supports TypeScript up to 6.0.x.
- **`cacheComponents` and `partialPrefetching` are on** in `next.config.ts`. The Next.js docs say both become the default in the next major version.
- **Class merging uses shadcn's `cn` package.** It replaces clsx + tailwind-merge. Import it from `@/lib/utils`.

## Project structure

```
src/
  app/                 Routes only (layout, pages, global CSS)
  components/
    layout/            Header, footer, page wrappers
    motion/            Animation helpers, tokens and GSAP scenes
    sections/          Home page sections
    ui/                shadcn/ui components
  config/site.ts       Site name, description, navigation, CTA, social links
  content/             Typed content: projects, services, process steps
  lib/                 Helpers (cn)
  types/               Shared TypeScript types
public/
  images/home.jpg      Full-page render of the approved home page design (reference)
docs/
  design-system.md     Design tokens and usage rules
```

## Design

- **Source of truth:** the Figma file "Redesign" frame (file `mXQzep8Ue0i74OXPSCngnS`, node `194:10982`), together with the full-page render in `public/images/home.jpg`.
- **Tokens and rules:** see [docs/design-system.md](docs/design-system.md).
- **Themes:** light only for now. Dark mode is not approved yet.
- **Motion:** one smooth curve and soft ink shadows across buttons, cards, links and page changes, at 2× the reference timings, with a subtle cursor drift on the hero slider and the case study. See "Smooth interaction" in the design system.

## Routes

Routes: `/` (home), `/work` (filterable index), `/work/[slug]` (one case study template, prerendered for every project in `src/content/projects.ts`), `/about` and `/contact`. These are initial designs: facts not supplied yet show as dashed "[Add …]" labels.

## Status

| Step | Status |
| --- | --- |
| 1. Planning | Approved |
| 2. Initialization | Approved |
| 3. Architecture | Approved |
| 4. shadcn/ui | Approved |
| 5. Design foundations | Approved |
| 6. Documentation | Approved |
| 7. Validation | Approved |
| 8. Version control | Approved (local repository only, not pushed) |

Home page: built (hero, works, services, case study, process, contact CTA, section dots).

Open items (search the code for `TODO`):

- Images: the case study phone mockup (`src/content/home.ts`). The 6 project covers are in (`public/images/Work/Project cover`, 2026-12-28), but the projects built from them still need confirmed titles, services and case study details (`src/content/projects.ts`)
- Confirm the drafted copy for services, process, the case study and the two section intros
- The hero slider compares a low fidelity wireframe (drawn by Claude over the light screen's layout, `recova-customers-wireframe.svg`) with the high fidelity light screen; replace the wireframe with a real export if there is one. The design shows 3 stages (discovery, wireframe, final)
- Link targets: "Request my resume" (goes to /contact until a resume exists)
- Dark mode: the header shows the design's theme icon (`layout/theme-toggle.tsx`), but it does nothing yet
- Case study details for every project, the About experience list, and the Contact email and profile URLs (all shown as [Add …] labels)
- Dribbble, Behance and LinkedIn profile URLs for `siteConfig.social` (the footer icons appear once set)
- Confirm the values marked "~" in `docs/design-system.md`
- Decide on dark mode (the header toggle is a placeholder until then)
