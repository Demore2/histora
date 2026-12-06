-- Ochtendtest van de Instagram-wachtrij (2026-12-06). Eenmalig draaien in de Supabase SQL Editor.
-- 08:00 UTC = 09:00 in de winter, 10:00 in de zomer. cron.schedule overschrijft een job met dezelfde naam.
-- Uitzetten: select cron.unschedule('ig-ochtendtest');
select cron.schedule(
  'ig-ochtendtest',
  '0 8 * * *',
  $job$
    select net.http_post(
      url     := 'https://nxwdhuuouhbmykgykbov.supabase.co/functions/v1/ig-trial-post',
      headers := jsonb_build_object('Content-Type', 'application/json', 'x-trial-secret', s.decrypted_secret),
      body    := jsonb_build_object('action', 'ochtendtest'),
      timeout_milliseconds := 60000
    )
    from vault.decrypted_secrets s
    where s.name = 'ig_trial_secret';
  $job$
);
