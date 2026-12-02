# Lokale meldingen en push

> Uit de root-CLAUDE.md gehaald op 2026-12-02 (regels 669-811), tekst ongewijzigd.

### Notifications (`src/constants/notificaties.ts`, `use-dagelijkse-herinnering.ts`, B6)

One daily reminder, **always on**, at a time the user picks (19:00 local to start with). Same
shape as `haptics.ts`: intents, no throwing, no-op on web.

**The streak warning and the milestone note have no in-app switch; the daily reminder does.**
`ALTIJD_AAN_SLEUTELS` in `notificatie-store.ts` is the single list and now holds **two** keys
(`streakAan`, `prestatiesAan`). Every path that lets state in — persist `merge`, the `version: 1`
migration, `voegServerVoorkeurenSamen`, and the guard inside `zetPushVoorkeur` — forces those two
back to `true`.

**`herinneringAan` was in that list and was taken back out.** A daily notification you cannot
switch off inside the app sends the reader to Android's per-channel settings for something
ordinary, and it is the one of the three that fires every single day. So it has a real `Switch`
again, `setHerinnering(false)` is a valid call, and `voegServerVoorkeurenSamen` reads
`daily_reminder_enabled` from the server like any other preference. **The streak and milestone
rows went the other way: they are still always on, and they no longer have a row at all** — an
"Always on" line with no control is exactly what makes a reader hunt for a switch that is not
there. What disappeared is the row, not the notification. Without that a stored
`false` from an older install (or a preferences row synced from a device still on the old build)
would leave a state no screen can show or restore. The reader's way out is Android's own
per-channel control, which the section footnote points at; the two *server* categories (win-back,
recommendations) keep their switches and stay off by default.
`useDagelijkseHerinnering` still does **not** clear the preference when permission is missing (it
just cancels the schedule) — flipping the switch on the reader's behalf turns a system problem
into a silent change of their choice. `biedHerinneringAan()` keys off `toestemmingGevraagd`
alone; the old `|| herinneringAan` guard matches on every install (the default is `true`) and the
permission prompt would never appear. `useMeldingToestemming()` reads the system
permission (re-measured on every foreground) so Settings can show a "Allow notifications" row
instead of a promise the OS is blocking.

- **The time lives in `notificatie-store` (`herinneringUur`/`herinneringMinuut`), not in
  `notificaties.ts`.** `STANDAARD_HERINNERING_UUR/MINUUT` there are only the initial values;
  `planDagelijkseHerinnering(titel, tekst, uur, minuut)` takes the time as a parameter and
  `useDagelijkseHerinnering` has it in its dependencies, so verzetten reschedules exactly like a
  language switch does. No persist migration was needed — zustand lays the stored state over the
  initial one, so an older install simply keeps 19:00.
- The picker is `components/daily-reminder-settings.tsx` (`HerinneringSchakelaar` +
  `HerinneringTijd`), **deliberately not `@react-native-community/datetimepicker`**: that one is
  native (so it needs a dev-client rebuild) and does not exist on web, which is where this project
  previews its screens. The two exports are separate on purpose — `SettingsSectie` draws its
  dividers between its *direct* children, so one component returning two rows would lose the line
  between them.

- **Permission is asked after the first completed chapter**, never at startup — `biedHerinneringAan()`
  from the reader, guarded by `toestemmingGevraagd` in `notificatie-store.ts`. Android shows that
  dialog once per install; spending it on a cold start wastes it.
- **`useDagelijkseHerinnering()` in the root layout is the only thing that schedules or cancels.**
  The notification text is baked in at scheduling time, so the hook depends on the translated
  strings and reschedules on a language switch. It also turns the preference back off if the
  system permission was revoked outside the app.
- One fixed `HERINNERING_ID`, so a re-schedule overwrites instead of stacking a second reminder.
- **The alarm is inexact** (`window=+1h`): `expo-notifications` only uses an exact alarm when
  `SCHEDULE_EXACT_ALARM` is granted, and we deliberately don't request it — that permission needs
  a separate Play declaration.
- **`expo-notifications` drags in Firebase Cloud Messaging and ShortcutBadger** even for purely
  local notifications. The 20 vendor badge permissions are stripped again through
  `android.blockedPermissions` in `app.json` (we never set a badge); FCM's
  `c2dm.permission.RECEIVE` stays and is explained in the privacy policy. **After upgrading the
  package, re-check the merged release manifest** — the command is in `docs/README.md`.
- The notification icon is a **silhouette**: Android repaints every non-transparent pixel. Source
  is `history-book-compact.svg` → `npm run generate:notification-icon`, wired up through the
  `expo-notifications` plugin block in `app.json`. It is a native change, so it needs a prebuild
  plus a rebuild, not a JS reload.

### Push-notificaties (`src/lib/push.ts`, `use-push-registratie.ts`, `supabase/functions/`)

Vier soorten meldingen, en de scheidslijn is: **de server stuurt alleen wat het toestel zelf niet
kan weten.** Het volledige draaiboek staat in `supabase/README-push.md`; hier de regels die code
raken.

| Melding | Vandaan | Bestand |
|---|---|---|
| Dagelijkse herinnering | lokaal | `use-dagelijkse-herinnering.ts` (hierboven) |
| Streak loopt vanavond af | lokaal | `use-streak-herinnering.ts` |
| Win-back ("je hoofdstuk staat nog open") | **server, FCM** | `push-sweep` → `send-push` |
| Aanbeveling ("Spartacus wacht op je") | **server, FCM** | idem |
| Mijlpaal ("Tien hoofdstukken ver") | lokaal | `use-prestaties.ts` (zie hieronder) |

- **De dagelijkse herinnering is en blijft lokaal.** Er lag een plan om hem door een cron elke
  minuut te laten versturen; dat vergelijkt `now().getHours()` (UTC) met een lokaal ingesteld
  "19:00" en stuurt dus iedereen buiten Greenwich op het verkeerde uur een melding. De lokale
  versie werkt offline en op de seconde. Niet omruilen.
- **De streakwaarschuwing wordt vooruit gepland.** Een lokale melding kan alleen gezet worden
  terwijl de app open is, en de dag dat hij moet afgaan is juist een dag zonder app. Dus: heb je
  vandaag gelezen, dan staat hij voor **morgen** 20:30; heb je nog niet gelezen en is het vóór
  20:30, dan voor vanavond. Elke terugkeer naar de voorgrond herberekent. Bewust géén
  `DAILY`-trigger — die gaat ook af op avonden dat je allang gelezen hebt.
- **Er is bewust géén ontgrendelmelding.** Ontgrendelen is een knopdruk in de reader met een modal
  erachter, dus die melding zou altijd verschijnen terwijl de lezer er al naar kijkt.
- **`src/lib/push.ts` heeft exact de vorm van `lib/analytics.ts`**: lui `require` achter een
  `Platform`-controle, nooit gooien, `sdk === null` als "hier is niets". Zonder
  `google-services.json` is `push.beschikbaar` onwaar en valt de hele push-kant stil zonder dat de
  app iets merkt. De typen worden met `ReturnType`/`Parameters` uit de SDK afgeleid —
  `@react-native-firebase/messaging` exporteert zijn interfaces niet vanaf de hoofdingang, en v26
  is **volledig modulair** (`getMessaging()` + losse functies, geen `messaging()`-default).
- **`user_devices` is uniek op `fcm_token`, niet op `user_id`.** Een token identificeert een
  *installatie*: één lezer kan twee toestellen hebben, en op één toestel kunnen na elkaar twee
  accounts inloggen. Uniek op `user_id` gooit het tweede toestel weg; helemaal geen unieke sleutel
  maakt bij elke login een rij bij tot dezelfde melding vijf keer aankomt. Upsert dus met
  `onConflict: 'fcm_token'`.
- **`push_kandidaten(doel_uur)` rekent het uur per lezer uit in diens eigen tijdzone**
  (`now() at time zone np.tijdzone`), en `notification_preferences.tijdzone` is een **IANA-naam**
  en geen minutenverschil — alleen zo klopt het na een zomertijdwissel. Een trigger zet een
  onbekende naam terug naar `'UTC'`, want `at time zone 'Mars/Olympus'` gooit en zou de hele sweep
  laten vallen.
- **De sweep controleert éérst of Firebase is ingesteld, en claimt pas daarna.** Zonder die
  volgorde claimt hij een rij, krijgt een 500 van `send-push` (`firebase_niet_geconfigureerd`) en
  zet diezelfde rij op `failed` — en omdat er bewust niets opnieuw geprobeerd wordt is die lezer
  die dag "bediend" zonder ooit iets ontvangen te hebben. Een cron die aanstaat vóórdat het
  serviceaccount bestaat brandt zo elke dag ieders melding op, stilletjes. Nu is het antwoord een
  200 met `overgeslagen: 'firebase_niet_geconfigureerd'` en is er niets geclaimd.
- **De cron staat ingepland en is inert.** `pg_cron`/`pg_net` zijn aan, de job
  `push-sweep-elk-uur` bestaat, en zijn opdracht eindigt op
  `where exists (select 1 from vault.decrypted_secrets where name = 'service_role_key')`. Zolang
  dat geheim niet bestaat gaat er geen aanroep uit — geen 401 per uur, geen logregel. Eén
  `vault.create_secret(...)` zet hem in werking. **Let op: `pg_net` installeert zichzelf in schema
  `net`**, ongeacht de `with schema` die je meegeeft; `extensions.http_post` bestaat niet.
- **De sweep claimt vóórdat hij verstuurt.** Eerst een rij in `notifications_sent` met een unieke
  `dedupe_sleutel` (`on conflict do nothing` + `select`, dus alleen écht nieuwe rijen komen eruit),
  dan pas FCM. Andersom levert een crash halverwege een dubbele melding op. Er wordt bewust **niets
  opnieuw geprobeerd**: een win-back die een dag later alsnog aankomt is geen win-back.
- **Beide edge functions eisen de service role**, bovenop `verify_jwt`. Die poort laat elk geldig
  token door, dus ook dat van een gewone lezer — zonder de rolcontrole kan iedereen die inlogt een
  push naar een willekeurige `userId` sturen. `send-push` ondertekent zelf een RS256-JWT voor
  Google's OAuth2 (HTTP v1 API); de oude `FCM_API_KEY` is legacy en door Google uitgezet.
- **`public.story_catalog` is afgeleid, geen tweede bron van waarheid.** De server moet weten dát
  Joan of Arc bestaat om haar te kunnen noemen; de verhalen zelf blijven in de bundel. Bijwerken na
  het toevoegen van een verhaal: `npm run sync:verhaalcatalogus` (heeft
  `SUPABASE_SERVICE_ROLE_KEY` nodig, `--dry` om alleen te kijken).
- **`notificatie-store` is de vierde regel in `SYNC_STORES`** (`use-voortgang-sync.ts`), precies
  waar die lijst voor bedoeld was. Eén afwijking t.o.v. de andere drie: voorkeuren worden
  **overschreven** en niet verenigd — "uit" is een keuze en geen leegte. Lokale niet-verzonden
  wijzigingen winnen; anders wint de server.
- **Er zijn drie Android-kanalen** (`dagelijkse-herinnering`, `streak`, `terugkeer`), aangemaakt
  door `zorgVoorKanalen()` bij het opstarten. Een kanaal is de knop waarmee de lezer één sóórt
  melding uitzet; alles op één kanaal betekent dat wie de win-back te veel vindt ook zijn
  dagelijkse herinnering verliest. `terugkeer` moet bestaan vóórdat de eerste push ernaar verwijst.
- **`@react-native-firebase/messaging` is native**: na het pullen hiervan is een JS-reload niet
  genoeg, en `expo prebuild` faalt sowieso zolang `google-services.json` ontbreekt. Controleer na
  de eerste geslaagde prebuild de merged manifest opnieuw op nieuwe permissies (commando in
  `docs/README.md`).
