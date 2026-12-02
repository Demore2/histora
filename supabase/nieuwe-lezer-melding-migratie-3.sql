-- Discord-melding "nieuwe lezer", ronde 3 (2026-12-02): per platform, en robuuster bij het bewaren.
--
-- Uitvoeren: Supabase-dashboard → SQL Editor → plak dit hele bestand → Run. Idempotent.
-- Draai dit VÓÓR `feedback-beheer-migratie-13.sql` (die gebruikt `platform_sporen` uit dit bestand).
-- Het Vault-geheim `discord_webhook_nieuwe_lezers_ios` is optioneel: ontbreekt het, dan gaat ook
-- een iOS-melding naar `discord_webhook_nieuwe_lezers` (met 🍎 iOS in het bericht).
--
-- Wat er verandert t.o.v. `nieuwe-lezer-melding-migratie-2.sql`:
--   1. Het bericht noemt het platform (🤖 Android / 🍎 iOS / ❓ Onbekend) en iOS gaat naar een
--      eigen kanaal (Vault-geheim `discord_webhook_nieuwe_lezers_ios`).
--   2. De trigger `nieuwe_lezer_na_bewaren` (gast wordt echt account) luisterde alleen naar
--      `update of is_anonymous`. Zo'n triggerlijst vuurt ALLEEN als de UPDATE die kolom zelf in zijn
--      SET-lijst heeft; zet GoTrue bij het koppelen van Apple/Google (`linkIdentity`) de vlag via een
--      andere weg om, dan bleef de melding stil. Nu vuurt hij op élke update waarbij de vlag van
--      waar naar onwaar gaat, hoe die ook gezet is.
--   3. Alle bestaande filters blijven: gasten, `is_testaccount`, beheerders. Beide triggers blijven.
--
-- Hoe het platform bepaald wordt (`platform_sporen`): een lezer heeft nergens een platformkolom, dus:
--   * Apple-login bestaat alleen op iOS: Apple-identiteit of -provider, of een
--     `@privaterelay.appleid.com`-adres;
--   * `intro_stappen.platform` en `feedback.platform` (de app schrijft `Platform.OS` mee);
--   * `auth.sessions.user_agent` ("CFNetwork/Darwin" = iOS, "okhttp" = Android);
--   * `user_subscriptions.winkel` (APP_STORE / PLAY_STORE).
-- Anders dan `platformen_van` heeft deze functie GEEN terugval op android: geen spoor = leeg, en de
-- melding zegt dan eerlijk "Onbekend" in plaats van te gokken. Let op: bij een directe registratie
-- zonder gast (de allereerste insert) is er nog geen spoor; vanaf 1.5.0 begint elke lezer als gast
-- en is er bij het bewaren wel een spoor.

create or replace function public.platform_sporen(p_user uuid)
returns text[]
language sql stable security definer set search_path = ''
as $$
  select coalesce(array(
    select distinct x.p from (
      select lower(s.platform) as p from public.intro_stappen s where s.user_id = p_user
      union all
      select lower(f.platform) from public.feedback f where f.user_id = p_user
      union all
      select case
               when se.user_agent ~* '(darwin|cfnetwork|iphone|ipad)' then 'ios'
               when se.user_agent ~* '(okhttp|android|dalvik)' then 'android'
             end
        from auth.sessions se where se.user_id = p_user
      union all
      -- Sign in with Apple wordt in de app alleen op iOS getoond.
      select 'ios' from auth.identities i where i.user_id = p_user and i.provider = 'apple'
      union all
      select 'ios' from auth.users u
       where u.id = p_user and lower(coalesce(u.email, '')) like '%@privaterelay.appleid.com'
      union all
      select case upper(coalesce(us.winkel, ''))
               when 'APP_STORE' then 'ios'
               when 'MAC_APP_STORE' then 'ios'
               when 'PLAY_STORE' then 'android'
             end
        from public.user_subscriptions us where us.user_id = p_user
    ) x
    where x.p in ('android', 'ios')
    order by x.p
  ), '{}');
$$;

revoke all on function public.platform_sporen(uuid) from public, anon, authenticated;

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

  naam := nullif(btrim(coalesce(
            new.raw_user_meta_data ->> 'username',
            new.raw_user_meta_data ->> 'full_name',
            new.raw_user_meta_data ->> 'name')), '');
  naam := case
            when naam is null then '*(geen naam)*'
            else regexp_replace(left(naam, 80), '([\\*_~`|>\[\]()#@-])', '\\\1', 'g')
          end;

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

drop trigger if exists nieuwe_lezer_na_insert on auth.users;
create trigger nieuwe_lezer_na_insert
  after insert on auth.users
  for each row
  execute function public.stuur_nieuwe_lezer_melding();

-- Geen kolomlijst meer: de WHEN-voorwaarde bepaalt of hij vuurt, ongeacht welke kolommen de UPDATE zet.
drop trigger if exists nieuwe_lezer_na_bewaren on auth.users;
create trigger nieuwe_lezer_na_bewaren
  after update on auth.users
  for each row
  when (old.is_anonymous and not new.is_anonymous)
  execute function public.stuur_nieuwe_lezer_melding();
