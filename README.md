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

## Routes

Planned routes are listed in `src/config/site.ts` (Work, About, Contact). Only the home page exists so far; its links to `/work` and `/contact` lead to 404 pages until those pages are built.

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

- Images: 5 project thumbnails (`src/content/projects.ts`), the case study phone mockup and the cut-out portrait (`src/content/home.ts`)
- Real copy for services, process, case study and the two section intros (currently lorem ipsum or reused text from the design)
- The hero slider compares the Recova dark and light screens; the design shows 3 stages (discovery, wireframe, final)
- Link targets: "Request my resume", "Case study details", the /work, /about and /contact pages
- Dribbble, Behance and LinkedIn profile URLs for `siteConfig.social` (the footer icons appear once set)
- Confirm the values marked "~" in `docs/design-system.md`
- Decide on dark mode (the header theme toggle is left out until then)
