-- =============================================================================================
-- Trial reel engine, fase 2 (2026-12-03): wachtrij met geplande posts + pg_cron-planner
-- =============================================================================================
--
-- Uitvoeren: Supabase-dashboard -> SQL Editor -> plak dit hele bestand -> Run. Idempotent.
-- Vereist: `ig-trials-migratie.sql` (fase 1) is al gedraaid, Vault-secret `ig_trial_secret` bestaat (= waarde van het edge-secret IG_TRIAL_SECRET; maak aan met vault.create_secret('<waarde>', 'ig_trial_secret'))
-- (staat er al voor de push- en feedback-triggers), en pg_cron + pg_net staan aan (push-sweep).
--
-- Wat dit doet
-- 1. `ig_trials` is nu ook de wachtrij: kolommen `gepland_op`, `soort` ('trial' | 'reel'),
--    `dry_run`, `claim_op`, `reactie_id`, `thumb_offset_ms`; nieuwe statussen
--    'gepland', 'publiceren', 'controleren', 'geannuleerd', 'droog'.
-- 2. De unieke index "een video wordt maar één keer gepubliceerd" geldt nu per soort: dezelfde
--    video mag later nog als gewone reel gepost worden nadat hij als trial gepubliceerd is.
-- 3. `ig_discord_webhook()`: geeft de Discord-webhook voor storingsmeldingen, alleen aan de service
--    role (de edge function). Volgorde: Vault `discord_webhook_ig`, anders `discord_webhook_nieuwe_lezers`
--    (die staat er al). Wil je een eigen kanaal: `select vault.create_secret('<webhook-url>', 'discord_webhook_ig');`
--    Of zet het edge-secret `DISCORD_WEBHOOK_IG` (die wint van Vault).
-- 4. pg_cron-job `ig-wachtrij-elke-5-min`: roept elke 5 minuten de actie `wachtrij` van
--    `ig-trial-post` aan, maar alleen als er iets te doen is (een rij die klaar is om te posten of die
--    nog bezig is). Hij stuurt het Vault-secret `ig_trial_secret` mee als x-trial-secret: geen geheim in deze file.
--    (3 dec 2026: service_role_key als Bearer gaf 403, de function vergelijkt met een andere sleutelvorm.)
--
-- Uit te zetten: select cron.unschedule('ig-wachtrij-elke-5-min');
-- Controleren:   select jobname, schedule, active from cron.job where jobname like 'ig-%';
--                select status, return_message, start_time from cron.job_run_details
--                 where jobid = (select jobid from cron.job where jobname = 'ig-wachtrij-elke-5-min')
--                 order by start_time desc limit 10;

-- ---- 1. kolommen ----------------------------------------------------------------------------

alter table public.ig_trials
  add column if not exists gepland_op timestamptz,        -- wanneer de cron hem mag posten (null = direct gepost)
  add column if not exists soort text not null default 'trial',
  add column if not exists dry_run boolean not null default false,
  add column if not exists claim_op timestamptz,          -- laatste keer dat een run aan deze rij werkte
  add column if not exists reactie_id text,               -- comment-id van de eerste reactie
  add column if not exists thumb_offset_ms integer;

alter table public.ig_trials drop constraint if exists ig_trials_status_check;
alter table public.ig_trials add constraint ig_trials_status_check
  check (status in ('nieuw', 'gepland', 'verwerken', 'klaar', 'publiceren', 'gepubliceerd',
                    'controleren', 'mislukt', 'geannuleerd', 'droog'));

alter table public.ig_trials drop constraint if exists ig_trials_soort_check;
alter table public.ig_trials add constraint ig_trials_soort_check
  check (soort in ('trial', 'reel'));

-- ---- 2. indexen -----------------------------------------------------------------------------

drop index if exists public.ig_trials_pad_gepubliceerd_uniek;
create unique index if not exists ig_trials_pad_soort_gepubliceerd_uniek
  on public.ig_trials (pad, soort) where status = 'gepubliceerd';

create index if not exists ig_trials_wachtrij_idx
  on public.ig_trials (gepland_op) where gepland_op is not null;

-- ---- 3. webhook voor meldingen --------------------------------------------------------------

create or replace function public.ig_discord_webhook()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select decrypted_secret
    from vault.decrypted_secrets
   where name in ('discord_webhook_ig', 'discord_webhook_nieuwe_lezers')
   order by (name = 'discord_webhook_ig') desc
   limit 1;
$$;

revoke all on function public.ig_discord_webhook() from public, anon, authenticated;
grant execute on function public.ig_discord_webhook() to service_role;

-- ---- 4. de planner --------------------------------------------------------------------------

create extension if not exists pg_cron;
create extension if not exists pg_net;

do $$
begin
  if exists (select 1 from cron.job where jobname = 'ig-wachtrij-elke-5-min') then
    perform cron.unschedule('ig-wachtrij-elke-5-min');
  end if;

  perform cron.schedule(
    'ig-wachtrij-elke-5-min',
    '*/5 * * * *',
    $job$
      select net.http_post(
        url     := 'https://nxwdhuuouhbmykgykbov.supabase.co/functions/v1/ig-trial-post',
        headers := jsonb_build_object(
          'Content-Type', 'application/json',
          'x-trial-secret', s.decrypted_secret
        ),
        body    := jsonb_build_object('action', 'wachtrij'),
        timeout_milliseconds := 140000
      )
      from vault.decrypted_secrets s
      where s.name = 'ig_trial_secret'
        and exists (
          select 1 from public.ig_trials t
           where t.gepland_op is not null
             and (t.status in ('verwerken', 'publiceren')
                  or (t.status = 'gepland' and t.gepland_op <= now()))
        );
    $job$
  );
end;
$$;
