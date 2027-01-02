alter table public.contact_messages
  add column services text check (char_length(services) <= 300),
  add column timeline text check (char_length(timeline) <= 100),
  alter column message drop not null;

grant insert (services, timeline) on public.contact_messages to anon, authenticated;
