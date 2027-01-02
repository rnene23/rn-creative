-- The Contact page's forms (2027-01-02): "Start a project" (quick message or step-by-step brief) and "Request my resume".
-- kind tells them apart; rows from before this migration, and the home brief, are 'brief'. company is the resume form's.
alter table public.contact_messages
  add column kind text not null default 'brief' check (kind in ('brief', 'project', 'resume')),
  add column company text check (char_length(company) <= 200);

grant insert (kind, company) on public.contact_messages to anon, authenticated;
