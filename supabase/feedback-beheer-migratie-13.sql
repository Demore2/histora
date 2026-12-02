-- =============================================================================================
-- Beheerbord, ronde 13 — lezers per platform, en een betere platformdetectie (2026-12-02)
-- =============================================================================================
--
-- Uitvoeren: Supabase-dashboard → SQL Editor → plak dit hele bestand → Run. Idempotent.
-- Draai eerst `nieuwe-lezer-melding-migratie-3.sql`: die maakt `platform_sporen(uuid)`.
--
-- 1. `platformen_van()` (ronde 12) keek naar intro_stappen, feedback en sessie-user-agents en viel
--    anders terug op android. Een iOS-lezer die daar nergens in voorkomt (bv. alleen via Apple
--    ingelogd, of z'n sessie is verlopen) telde dus als Android. `platform_sporen()` kent er nu
--    ook de Apple-identiteit/-relay-adres en de winkel van het abonnement (APP_STORE / PLAY_STORE)
--    bij. De terugval op android blijft (iOS bestaat pas sinds 1.5.0) maar wordt zichtbaar gemaakt:
--    `beheer_lezers_per_platform` zegt hoeveel lezers "zonder spoor" zijn.
-- 2. `beheer_lezers_per_platform()`: hoeveel lezers (accounts, geen gasten) en gasten er op iOS en
--    Android zitten, voor het Overzicht. Telt altijd beide platformen, los van de vinkjes.

create or replace function public.platformen_van(p_user uuid)
returns text[]
language sql stable security definer set search_path = ''
as $$
  select coalesce(nullif(public.platform_sporen(p_user), '{}'), array['android']);
$$;

revoke all on function public.platformen_van(uuid) from public, anon, authenticated;

create or replace function public.beheer_lezers_per_platform(p_intern_meetellen boolean default false)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  uit jsonb;
begin
  if not public.is_beheerder() then raise exception 'geen_beheerder' using errcode = '42501'; end if;

  with
  lezers as (
    select u.id, u.is_anonymous, public.platform_sporen(u.id) as sporen
      from auth.users u
     where (u.is_anonymous
            or p_intern_meetellen
            or not (lower(coalesce(u.email, '')) in (select lower(b.email) from public.beheerders b)
                    or public.is_testaccount(u.email)))
  )
  select jsonb_build_object(
    'gemeten_op', now(),
    'lezers', jsonb_build_object(
      'ios',      count(*) filter (where not is_anonymous and 'ios' = any (sporen)),
      'android',  count(*) filter (where not is_anonymous and ('android' = any (sporen) or cardinality(sporen) = 0)),
      'beide',    count(*) filter (where not is_anonymous and 'ios' = any (sporen) and 'android' = any (sporen)),
      'zonder_spoor', count(*) filter (where not is_anonymous and cardinality(sporen) = 0),
      'totaal',   count(*) filter (where not is_anonymous)
    ),
    'gasten', jsonb_build_object(
      'ios',      count(*) filter (where is_anonymous and 'ios' = any (sporen)),
      'android',  count(*) filter (where is_anonymous and ('android' = any (sporen) or cardinality(sporen) = 0)),
      'totaal',   count(*) filter (where is_anonymous)
    )
  ) into uit
  from lezers;

  return uit;
end;
$$;

revoke all on function public.beheer_lezers_per_platform(boolean) from public, anon;
grant execute on function public.beheer_lezers_per_platform(boolean) to authenticated;
