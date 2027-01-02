<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## RN Creative project rules

### How work is done

- Work happens in approved steps. Before each step, explain its goal, the changes, the files and the commands. After each step, report what was done, the decisions, the test results and any issues.
- Do not design or build a page, the home page included, until it is approved.
- Do not commit, push, create a remote repository, deploy or use an external service without approval.

### Off limits for now

- Do not reuse or change any code from the separate RN Designs project.
- Do not add Supabase, authentication, analytics or email services.
- Animation uses GSAP and Motion only (approved 2026-12-26). Do not add other animation libraries. See "Motion" in `docs/design-system.md`.
- Dark mode ("Graphite", requested 2027-01-02) is the `.dark` block in `globals.css`, switched by the theme toggles. Build colours with the tokens so both themes work; see "Dark mode" in `docs/design-system.md`.

### Design rules

- Use the tokens in `src/app/globals.css` (see `docs/design-system.md`). Do not hard-code colours, font sizes, the content width or radii.
- Never use lime (`brand-lime`, `primary`) as text, an icon or a line on a light background. Use it only as a background with ink text, or as a colour on ink.
- Headings use Google Sans (`font-heading`). Body text and UI use Inter (`font-sans`).
- Icons: Lucide (`lucide-react`) for UI. Tabler (`@tabler/icons-react`) only for brand logos.
- Site name, navigation, CTA and social links come from `src/config/site.ts`.
- Add shadcn components with `npx shadcn@4.24.1 add <name>`, and import `cn` from `@/lib/utils`.

### Before handing work back

Run `npm run lint`, `npm run typecheck` and `npm run build`. All three must pass.
