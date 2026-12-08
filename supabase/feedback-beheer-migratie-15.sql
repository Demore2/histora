-- Beheerbord, ronde 15: de ingelogde beheerder ziet zichzelf in de top 10 streaks (2026-12-08).
-- Uitvoeren: Supabase-dashboard → SQL Editor → plak dit hele bestand → Run. Idempotent.
-- Past alleen het streakdeel van de live `beheer_inzichten` aan; de andere cijfers blijven zonder beheerders.
do $mig$
declare
  oud text := pg_get_functiondef('public.beheer_inzichten(boolean, text[])'::regprocedure);
  nieuw text;
begin
  if position('v.user_id = auth.uid()' in oud) > 0 then return; end if;
  nieuw := regexp_replace(oud,
    '(left join public\.profiles p on p\.id = v\.user_id\s+where )v\.user_id in \(select g\.id from gebruikers g\)',
    '\1(v.user_id in (select g.id from gebruikers g) or v.user_id = auth.uid())');
  if nieuw = oud then raise exception 'streakdeel niet gevonden, niets gewijzigd'; end if;
  execute nieuw;
end
$mig$;
