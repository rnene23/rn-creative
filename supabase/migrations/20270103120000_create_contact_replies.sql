-- Replies from the dashboard inbox (2027-01-03): what was written back to a contact message, and how it went out
-- ("email": sent from the inbox through Gmail; "gmail": opened as a Gmail draft). Only the dashboard reads and writes
-- this table, on the server with the secret key; visitors have no access at all.
create table public.contact_replies (
  id uuid primary key default gen_random_uuid(),
  message_id uuid not null references public.contact_messages (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 10000),
  method text not null check (method in ('email', 'gmail')),
  created_at timestamptz not null default now()
);

create index contact_replies_message_id_idx on public.contact_replies (message_id);

alter table public.contact_replies enable row level security;
revoke all on public.contact_replies from anon, authenticated;
