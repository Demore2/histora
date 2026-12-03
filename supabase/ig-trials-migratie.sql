-- =============================================================================================
-- Trial reel engine, fase 1 (2026-12-03): bucket `ig-trials` + tabel `ig_trials`
-- =============================================================================================
--
-- Uitvoeren: Supabase-dashboard -> SQL Editor -> plak dit hele bestand -> Run. Idempotent.
--
-- 1. Publieke bucket `ig-trials`: Meta haalt de video met cURL op een publieke URL, dus de
--    bestanden moeten openbaar leesbaar zijn (ze worden toch openbaar gepost). Bestandsnamen zijn
--    willekeurig (de function bedenkt ze), er is geen lijst-policy: niemand kan de map doorbladeren.
--    Schrijven kan alleen de service role (de function geeft het script een tijdelijke upload-URL).
-- 2. Tabel `ig_trials`: het logboek van elke poging. RLS aan en geen policies: alleen de service
--    role (de function) leest en schrijft. De beheerders kijken er via het dashboard in.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'ig-trials',
  'ig-trials',
  true,
  104857600, -- 100 MB; Instagram zelf staat 300 MB toe, onze shorts zijn ~20 MB
  array['video/mp4', 'video/quicktime', 'image/jpeg']
)
on conflict (id) do update
  set public = true,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

create table if not exists public.ig_trials (
  id uuid primary key default gen_random_uuid(),
  aangemaakt_op timestamptz not null default now(),
  pad text not null,                 -- pad van de video in de bucket
  omslag_pad text,                   -- pad van de omslag (jpeg) in de bucket
  caption text not null default '',
  eerste_reactie text,
  status text not null default 'nieuw'
    check (status in ('nieuw', 'verwerken', 'klaar', 'gepubliceerd', 'mislukt')),
  container_id text,                 -- Instagram media-container
  media_id text,                     -- Instagram media-id na media_publish
  permalink text,
  gepost_op timestamptz,
  fout text
);

create index if not exists ig_trials_aangemaakt_idx on public.ig_trials (aangemaakt_op desc);
-- Eén video wordt maar één keer als trial gepubliceerd.
create unique index if not exists ig_trials_pad_gepubliceerd_uniek
  on public.ig_trials (pad) where status = 'gepubliceerd';

alter table public.ig_trials enable row level security;
revoke all on public.ig_trials from anon, authenticated;
