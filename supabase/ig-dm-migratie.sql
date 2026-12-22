-- Eigen DM-automaat (22 dec 2026): logboek + pg_cron. LET OP: dit bestand draaien zet hem AAN.
-- Eerst de function deployen. Uitvoeren: Supabase-dashboard -> SQL Editor -> plakken -> Run. Idempotent.
-- Vereist: Vault-secret `ig_trial_secret`, pg_cron en pg_net (staan er al voor de postwachtrij).
--
-- NOODSTOP:    select cron.unschedule('ig-dm-elke-minuut');
-- Controleren: select naam, status, fout, aangemaakt_op from public.ig_dm order by aangemaakt_op desc limit 20;

create table if not exists public.ig_dm (
  comment_id    text primary key,
  media_id      text not null,
  persoon       text not null,          -- Instagram-id van wie reageerde
  naam          text not null,
  permalink     text,
  status        text not null default 'bezig' check (status in ('bezig', 'verstuurd', 'mislukt', 'controleren')),
  bericht_id    text,
  antwoord_id   text,
  fout          text,
  aangemaakt_op timestamptz not null default now(),
  unique (media_id, persoon)            -- één DM per persoon per post
);

-- Alleen de edge function (service role) mag erbij.
alter table public.ig_dm enable row level security;
revoke all on public.ig_dm from public, anon, authenticated;
grant select, insert, update on public.ig_dm to service_role;

-- Zelfde naam = dezelfde job: opnieuw draaien vervangt hem.
select cron.schedule(
  'ig-dm-elke-minuut',
  '* * * * *',
  $job$
    select net.http_post(
      url     := 'https://nxwdhuuouhbmykgykbov.supabase.co/functions/v1/ig-dm',
      headers := jsonb_build_object('Content-Type', 'application/json', 'x-trial-secret', s.decrypted_secret),
      body    := jsonb_build_object('action', 'ronde'),
      timeout_milliseconds := 140000
    )
    from vault.decrypted_secrets s
    where s.name = 'ig_trial_secret';
  $job$
);
