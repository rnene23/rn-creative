-- Attachments on inbox replies (2027-01-03): the names of the files sent with a reply. The files themselves go out in
-- the email only and are not stored.
alter table public.contact_replies add column attachments text[] not null default '{}';
