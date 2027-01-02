-- The dashboard inbox (2027-01-03): when a message was read, or null while it is unread. Only the dashboard sets it,
-- on the server with the secret key (which bypasses row level security); visitors still may only insert.
alter table public.contact_messages
  add column read_at timestamptz;
