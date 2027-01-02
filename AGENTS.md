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
- Supabase is approved (2027-01-02) for the site's forms only: the home project brief and the Contact dialogs (Start a project, Request my resume, `components/pages/contact-forms.tsx`). They send through the server action `submitContact` (`src/lib/contact-submit.ts`), which inserts into the `contact_messages` table (see `supabase/migrations`; `kind` tells them apart) with the publishable key. The dashboard inbox (approved 2027-01-03, `/dashboard/inbox`, `src/lib/inbox.ts`) reads, marks read and deletes those rows on the server with `SUPABASE_SECRET_KEY` from `.env.local`, under `npm run dev` only; never expose that key (no `NEXT_PUBLIC_` name, not set on Vercel). Do not use Supabase for anything else.
- Do not add authentication, analytics or email services. One exception (approved 2027-01-03): email through the owner's own Gmail over SMTP (`nodemailer`, `src/lib/mail.ts`, `GMAIL_APP_PASSWORD`, server only) for two things: a notification to the owner when a site form is sent (live site too; the password is a server-only Vercel variable), and replies from the dashboard inbox (under `npm run dev` only; saved in `contact_replies`). Send nothing else by email.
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
