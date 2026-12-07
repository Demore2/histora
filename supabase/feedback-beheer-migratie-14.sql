-- Beheerbord, ronde 14 (2026-12-07): gasten die echt lezen. Draaien in de SQL Editor, na -13.sql.
--
-- Een gast heeft geen e-mailadres, dus testrobots, reviewers en eigen tests zijn niet op adres te
-- filteren. Wel op gedrag: `gelezen` telt alleen gasten die minstens één hoofdstuk uitlazen. Het
-- bord toont die in de balk; zonder deze migratie staan daar alle gasten.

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
    select u.id, u.is_anonymous, public.platform_sporen(u.id) as sporen,
           exists (select 1 from public.story_progress sp
                    where sp.user_id = u.id
                      and cardinality(coalesce(sp.completed_chapters::int[], '{}')) > 0) as gelezen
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
      'totaal',   count(*) filter (where is_anonymous),
      'gelezen',         count(*) filter (where is_anonymous and gelezen),
      'gelezen_ios',     count(*) filter (where is_anonymous and gelezen and 'ios' = any (sporen)),
      'gelezen_android', count(*) filter (where is_anonymous and gelezen and ('android' = any (sporen) or cardinality(sporen) = 0))
    )
  ) into uit
  from lezers;

  return uit;
end;
$$;

revoke all on function public.beheer_lezers_per_platform(boolean) from public, anon;
grant execute on function public.beheer_lezers_per_platform(boolean) to authenticated;
