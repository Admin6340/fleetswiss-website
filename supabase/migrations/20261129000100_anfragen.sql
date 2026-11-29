BEGIN;
-- FleetSwiss: Tabelle für Anfragen aus dem Kontaktformular
-- In Supabase öffnen: SQL Editor > New query > alles einfügen > Run

create table if not exists public.anfragen (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  firma       text not null check (char_length(firma) between 1 and 200),
  name        text not null check (char_length(name) between 1 and 200),
  email       text not null check (char_length(email) between 3 and 200 and email like '%@%'),
  anzahl      integer check (anzahl is null or anzahl between 1 and 10000),
  nachricht   text check (nachricht is null or char_length(nachricht) <= 2000),
  quelle      text not null default 'fuhrpark-check' check (char_length(quelle) <= 50),
  erledigt    boolean not null default false
);

-- Sicherheit: Zeilenschutz einschalten
alter table public.anfragen enable row level security;

-- Besucher der Webseite dürfen NUR neue Anfragen einfügen.
-- Lesen, ändern oder löschen können sie nichts (dafür gibt es bewusst keine Regel).
drop policy if exists "Webseite darf Anfragen senden" on public.anfragen;
create policy "Webseite darf Anfragen senden"
  on public.anfragen
  for insert
  to anon
  with check (erledigt = false);

-- Explicit least-privilege grants; no reliance on hosted default privileges.
REVOKE ALL ON public.anfragen FROM PUBLIC, anon, authenticated;
GRANT INSERT (firma,name,email,anzahl,nachricht,quelle) ON public.anfragen TO anon;
GRANT USAGE ON SEQUENCE public.anfragen_id_seq TO anon;
COMMIT;
