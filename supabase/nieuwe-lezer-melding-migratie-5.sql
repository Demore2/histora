-- Discord-melding "nieuwe lezer", ronde 5 (2026-12-08): ook melden bij een naam van Apple/Google.
--
-- Uitvoeren: Supabase-dashboard -> SQL Editor -> plak dit hele bestand -> Run. Idempotent.
-- Draai dit NA `nieuwe-lezer-melding-migratie-4.sql`.
--
-- Waarom: ronde 4 wachtte op `username` in de metadata. Geeft Apple een naam door, dan zet de app die
-- als `full_name` en komt hij zo in `profiles.username`; `/kies-naam` verschijnt dan nooit en de melding
-- bleef uit. Nu telt username, anders full_name, anders name. Wie daarna alsnog een username kiest,
-- had al een naam en geeft dus geen tweede melding.

create or replace function public.stuur_nieuwe_lezer_melding()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  webhook  text;
  totaal   bigint;
  naam     text;
  sporen   text[];
  platform text;
begin
  if new.is_anonymous
     or public.is_testaccount(new.email)
     or lower(coalesce(new.email, '')) in (select lower(b.email) from public.beheerders b) then
    return new;
  end if;

  -- Ronde 5: de gekozen naam, anders de naam van Apple/Google. Zonder naam: stil;
  -- `nieuwe_lezer_na_naam` meldt hem zodra er een naam bij komt.
  naam := coalesce(
      nullif(btrim(new.raw_user_meta_data ->> 'username'), ''),
      nullif(btrim(new.raw_user_meta_data ->> 'full_name'), ''),
      nullif(btrim(new.raw_user_meta_data ->> 'name'), ''));
  if naam is null then
    return new;
  end if;

  -- Platform. Bij de allereerste insert bestaan de identiteit en de sessie nog niet, dus kijkt de
  -- functie ook naar wat er al op de rij zelf staat.
  sporen := public.platform_sporen(new.id);
  if new.raw_app_meta_data ->> 'provider' = 'apple'
     or coalesce(new.raw_app_meta_data -> 'providers', '[]'::jsonb) @> '"apple"'::jsonb
     or lower(coalesce(new.email, '')) like '%@privaterelay.appleid.com' then
    sporen := array_append(sporen, 'ios');
  end if;
  platform := case
    when 'ios' = any (sporen) and not 'android' = any (sporen) then 'ios'
    when 'android' = any (sporen) and not 'ios' = any (sporen) then 'android'
    when 'ios' = any (sporen) and 'android' = any (sporen) then 'beide'
    else 'onbekend'
  end;

  -- iOS: eigen kanaal, met terugval op het gewone. Al het andere: het gewone kanaal.
  if platform = 'ios' then
    select decrypted_secret into webhook from vault.decrypted_secrets
     where name = 'discord_webhook_nieuwe_lezers_ios' limit 1;
  end if;
  if webhook is null then
    select decrypted_secret into webhook from vault.decrypted_secrets
     where name = 'discord_webhook_nieuwe_lezers' limit 1;
  end if;
  if webhook is null then
    return new;
  end if;

  select count(*) into totaal
    from auth.users u
   where not u.is_anonymous
     and not public.is_testaccount(u.email)
     and lower(coalesce(u.email, '')) not in (select lower(b.email) from public.beheerders b);

  naam := regexp_replace(left(naam, 80), '([\\*_~`|>\[\]()#@-])', '\\\1', 'g');

  perform net.http_post(
    url     := webhook,
    headers := jsonb_build_object('Content-Type', 'application/json'),
    body    := jsonb_build_object(
      'allowed_mentions', jsonb_build_object('parse', '[]'::jsonb),
      'embeds', jsonb_build_array(jsonb_build_object(
        'title',       '🎉 Er heeft iemand een account aangemaakt!',
        'description', 'Histora heeft nu **' || totaal || '** ' ||
                       case when totaal = 1 then 'lezer' else 'lezers' end || '.',
        'fields',      jsonb_build_array(
                         jsonb_build_object('name', 'Platform', 'value',
                           case platform
                             when 'ios' then '🍎 iOS'
                             when 'android' then '🤖 Android'
                             when 'beide' then '🤖🍎 Android + iOS'
                             else '❓ Onbekend'
                           end, 'inline', true),
                         jsonb_build_object('name', 'Gebruikersnaam', 'value', naam, 'inline', true)),
        'color',       case when platform = 'ios' then 10066329 else 959977 end,  -- iOS grijs, Android/overig merkblauw #0EA5E9
        'timestamp',   to_char(now() at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"')
      ))
    ),
    timeout_milliseconds := 10000
  );
  return new;
exception when others then
  -- Een melding mag een registratie nooit laten mislukken.
  raise warning '[nieuwe-lezer-melding] niet verstuurd: %', sqlerrm;
  return new;
end;
$$;

revoke all on function public.stuur_nieuwe_lezer_melding() from public, anon, authenticated;

drop trigger if exists nieuwe_lezer_na_naam on auth.users;
create trigger nieuwe_lezer_na_naam
  after update on auth.users
  for each row
  when (
    coalesce(
      nullif(btrim(old.raw_user_meta_data ->> 'username'), ''),
      nullif(btrim(old.raw_user_meta_data ->> 'full_name'), ''),
      nullif(btrim(old.raw_user_meta_data ->> 'name'), '')) is null
    and coalesce(
      nullif(btrim(new.raw_user_meta_data ->> 'username'), ''),
      nullif(btrim(new.raw_user_meta_data ->> 'full_name'), ''),
      nullif(btrim(new.raw_user_meta_data ->> 'name'), '')) is not null
    and not new.is_anonymous
    and old.is_anonymous = new.is_anonymous
    and new.created_at > now() - interval '1 day'
  )
  execute function public.stuur_nieuwe_lezer_melding();

-- Controle: verwacht drie rijen (na_bewaren, na_insert, na_naam).
select tgname from pg_trigger
 where tgrelid = 'auth.users'::regclass and tgname like 'nieuwe_lezer_%' order by tgname;
