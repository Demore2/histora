# Plan: eigen DM-automaat (vervangt ManyChat)

Status 22 december 2026: LIVE, zie `handboek/juridisch-account-feedback-beheer.md` (DM-automaat). Test 1 geslaagd;
test-DM kwam aan op het account van Quinten. Nog te bewijzen: een DM aan iemand zonder rol op de Meta-app. ManyChat is offline.

## Wat het doet
Iemand reageert HISTORY op een Instagram-post. Binnen ongeveer een minuut krijgt die persoon een DM met
de iPhone- en Android-link. Daarna volgt een antwoord onder de reactie.

## Hoe
Bestaande basis: Meta-app, `IG_ACCESS_TOKEN`, Supabase, pg_cron en Discord-meldingen van `ig-trial-post`.

1. pg_cron roept elke minuut een nieuwe edge function `ig-dm` aan (zelfde geheim als de wachtrij).
2. De function leest de reacties op de laatste 10 posts, niet ouder dan 7 dagen.
3. Alleen losse woorden HISTORY, HISTROY, APP, LINK, DOWNLOAD. Hoofdletters maken niet uit. Eigen reacties overslaan.
4. Rij in `ig_dm` met uniek `comment_id`, vastgelegd VOOR het versturen. Eén DM per persoon per post.
5. DM: `POST /{ig-id}/messages` met `recipient.comment_id`. Gelukt? Dan pas het openbare antwoord.
6. Fout of twijfel: niet opnieuw proberen, wel een Discord-melding met naam en link.
7. Noodstop: `cron.unschedule`. Testmodus: alleen reacties van een opgegeven testaccount.

Tekst per video: de wachtrij krijgt een veld `onderwerp` ("Dracula"), anders een algemene tekst.
Play-link houdt `referrer=utm_source%3Dinstagram%26utm_medium%3Ddm`.

## Waarom elke minuut kijken en geen webhook
Meta eist voor reactie-webhooks Advanced Access: App Review plus bedrijfsverificatie.

## Grenzen van Meta
- Eén DM per reactie, binnen 7 dagen. Verder praten mag pas als de ander antwoordt, binnen 24 uur.
  Beide links staan dus meteen in de eerste DM. Geen volg-stap en geen herinnering.
- Volgt iemand ons niet, dan komt de DM bij berichtverzoeken.
- Maximaal 750 van deze DM's per uur.

## Grootste onzekerheid: eerst testen
De documentatie spreekt zichzelf tegen. "Standard Access" is genoeg voor een app die alleen het eigen account bedient, maar
elders staat dat zo'n app alleen gegevens ziet van mensen met een rol op de app.
Test 1: kan onze sleutel de reactie van een vreemde lezen, met naam?
Test 2: komt een DM aan bij een account zonder rol op de app (niet Quintens eigen account als dat een rol heeft)?
Faalt een van beide, dan is Advanced Access nodig en blijft ManyChat voorlopig aan.

## Volgorde
1. Test 1 (alleen lezen).
2. Quinten: sleutel met berichtrecht (`instagram_manage_messages`) in Supabase zetten, als dat recht ontbreekt.
3. Test 2 met een tweede account.
4. Bouwen: tabel, function, cron. Quinten draait de SQL.
5. Testmodus: HISTORY geeft DM en antwoord, tweede keer niets, gewone reactie niets.
6. ManyChat stoppen en meteen daarna live, anders krijgen mensen twee DM's.
7. Een week lang elke dag `ig_dm` nalopen. Daarna ManyChat loskoppelen.

## Bronnen
- https://developers.facebook.com/docs/instagram-platform/private-replies/
- https://developers.facebook.com/documentation/instagram-platform/webhooks/setup
- https://developers.facebook.com/docs/instagram-platform/overview/
- https://developers.facebook.com/docs/messenger-platform/instagram/features/private-replies/
