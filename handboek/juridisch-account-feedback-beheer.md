# Juridisch, accountverwijdering, feedback, beheerbord

> Uit de root-CLAUDE.md gehaald op 2026-12-02 (regels 1252-1474), tekst ongewijzigd.

### Legal & privacy (`src/constants/juridisch.ts`, `docs/`, LAUNCH-PLAN.md A5)

The privacy policy is a project file, not just a Play Console field: **`docs/privacy-policy.html`**
is one self-contained page (no build, no CDN, no external fonts) in the app's beige palette with a
`prefers-color-scheme: dark` variant. `docs/README.md` holds the GitHub Pages steps *and* the exact
Data Safety answers, so the page and the form can't drift apart. If you change what the app stores,
change both.

`PRIVACY_BELEID_URL` is the single place the URL lives, and **it is now a real, reachable URL** —
`https://demore2.github.io/histora/privacy-policy.html`, served by GitHub Pages out of `docs/`,
alongside `terms-of-service.html`. `privacyBeleidIsGepubliceerd` derives from it, and Profiel's
"About" section renders only when it's true, so a placeholder can never ship as a dead link.
**The repository was renamed `chronicles` → `histora` on 2026-10-21**, and with it every Pages URL.
A separate repo `Demore2/chronicles` holds nothing but redirect pages (plus a `404.html` that rewrites
any path), because build 9 and older Discord messages still carry `/chronicles/` links. Don't delete
that repo while a build with the old URLs can still be installed.

### Account deletion & data requests (`supabase/functions/delete-account`, `useDeleteAccount.ts`)

Instellingen → *Delete account* → one confirmation, and the account is gone: server and device,
immediately, no mail in between. It was once the only edge function in the project; there are now
five (`delete-account`, `send-push`, `push-sweep`, `send-feedback-email`,
`send-feedback-discord`).

- **The delete cannot happen in the app, and the obvious version fails silently.** Every table has
  RLS with select/insert/update policies and **no delete policy** — a `.delete()` for which no
  policy exists touches **zero rows and returns no error**, so a client-side version reports
  success while nothing is gone. And `auth.users` is out of reach for a client anyway: leave that
  row and the account still logs in.
- **One `auth.admin.deleteUser`, the rest cascades.** Every FK to `auth.users` is
  `on delete cascade` (checked, all seven tables), so the user row takes `profiles`, `voortgang`,
  `story_progress`, `character_unlocks`, `poll_responses`, `user_choices` and `feedback` with it
  in one transaction. Don't replace it with seven deletes — those can half-fail.
- **The function only ever deletes its caller.** The id comes from `auth.getUser(token)`, never
  from the body; there is no parameter naming a user. `verify_jwt` is on, so an anonymous POST is
  refused by the gateway before the code runs (verified: OPTIONS still passes, so the web preview's
  CORS preflight works).
- **`wisLokaleGebruikersgegevens()` in `src/store/lokale-gegevens.ts` wipes the device too, and it
  is not optional.** The three progress stores *merge* local into server at the next login
  (`voegServerVoortgangSamen`), so leaving the data behind means the next account created on this
  device inherits the deleted reader's chapters, characters and streak — and uploads them. Avatar,
  email preferences and the daily story counter go too; language, theme, the reminder and the
  analytics consent stay, because they describe the device, and resetting the analytics switch to
  its default would silently re-enable a measurement someone turned off. **Do not call this on
  logout** — logout promises the opposite.
- **Sign in with Apple is revoked on delete (App Store 5.1.1(v)).** An Apple-linked reader on iOS
  confirms once more with Apple (`appleLogin.haalAutorisatieCode`); the fresh `authorizationCode` goes
  in the body, and the function exchanges it at `appleid.apple.com/auth/token` and revokes it. Nothing
  is stored at login. Cancelling the Apple sheet aborts the delete; any other Apple failure, or missing
  secrets (`APPLE_TEAM_ID`, `APPLE_KEY_ID`, `APPLE_PRIVATE_KEY`), only logs and the delete goes on.
- **Pro is sold on iOS through Apple IAP since 1.5.1 (7)** (App Review 2.1(b), 2026-11-23): products
  `histora_pro_monthly` / `histora_pro_yearly` in group "Histora Pro", RevenueCat app "Histora iOS",
  `EXPO_PUBLIC_REVENUECAT_IOS_KEY` (`appl_…`). The Shop's Pro line and the Settings subscription section
  follow the offer (`useProAanbodZichtbaar`); the "Ducat bundles coming soon" line and every "No ads"
  benefit stay Android-only (`IS_APPLE` in `pro-paywall.tsx`), because iOS has no ads. Paywall strings
  that name the store have an `…Apple` variant, and the paywall links Terms of Use + Privacy (3.1.2).
  China mainland is excluded from the app and both subscriptions (it demands AI-content filings).
- **`lib/analytics.ts` must not load Firebase on iOS without the native module** — the `try/catch`
  does not catch React Native Firebase's load error and build 1.5.1 (5) crashed on launch.
  `app.config.js` passes `extra.iosFirebase`; smoke-test every iOS build in Appetize before submitting.
- **The screen does not navigate.** `AuthPoort` sees the empty session and goes to `/login`, same
  as logout.
- **`supabase/functions/` is excluded from `tsconfig.json`, `eslint.config.js` and `.easignore`** —
  it is Deno code (`jsr:` imports, `Deno.serve`), so the app's type-check would fail on it and an
  app build has no business shipping it. It also means a fresh Supabase project does **not** have
  the function; deploy it separately.
- **A data copy is a mailto, on purpose.** Instellingen → *Request my data* prefills subject and
  body to `SUPPORT_EMAIL`. An in-app export would be a second edge function plus a file format for
  a handful of rows; what the GDPR requires is a route that arrives and an answer within 30 days,
  and `docs/privacy-policy.html` promises exactly that. Those requests are handled by hand.

### Feedback doorsturen (`send-feedback-discord`, `send-feedback-email`, trigger op `public.feedback`)

Een rij in `public.feedback` bleef tot nu toe in het dashboard liggen tot iemand ging kijken. Eén
trigger (`feedback_meldingen_na_insert` → `public.stuur_feedback_meldingen()`) zet daar nu twee
aanroepen achter: **`send-feedback-discord`** zet de melding als embed in het bug- of ideeënkanaal,
**`send-feedback-email`** mailt de beheerder en stuurt de lezer een ontvangstbevestiging. De
draaiboeken staan in `supabase/README-feedback-discord.md` en `README-feedback-mail.md`; hier de
regels die code raken.

Wat voor allebei geldt:

- **`feedback-modal.tsx` is niet gewijzigd, en dat is het ontwerp.** De app schrijft één rij en is
  klaar. Alles wat daarna gebeurt hangt aan de database, dus een kapotte doorstuurkant kan de
  feedback zelf nooit kosten — precies wat dat scherm belooft als het zegt dat "verzonden" hier verzonden
  betekent.
- **De trigger mag de insert niet laten mislukken**: `after insert`, een `exception`-blok dat alles
  opvangt, en `net.http_post` dat het verzoek in een wachtrij zet in plaats van erop te wachten.
- **Zonder het Vault-geheim `service_role_key` gaat er geen aanroep uit**, zelfde `where`-truc als
  bij de cron `push-sweep-elk-uur`. Let op dat het **hetzelfde** geheim is: wie het zet voor de
  feedback zet daarmee ook die sweep in werking. Ongevaarlijk zolang Firebase ontbreekt (die
  antwoordt dan met een 200 en claimt niets), maar het is geen los knopje.
- **Alleen het id gaat over de lijn**; elke function leest de rij zelf terug met de service role.
  Zo staat er in Discord en in de mail per definitie wat er in de tabel staat, en is opnieuw
  versturen dezelfde POST met hetzelfde id.
- **Alleen de service role mag de functions aanroepen** (403 `alleen_service_role`), net als
  `send-push`. `verify_jwt` laat elk geldig token door, dus ook dat van een lezer; zonder die
  controle kan iedereen die inlogt een willekeurig `feedback_id` opgeven en zo andermans bericht
  én e-mailadres laten doorsturen.
- **Er is bewust géén logtabel en geen wachtrij.** Wat een melding deed staat in de logs van de
  function en in `net._http_response`. Herpogen gebeurt alleen bínnen één aanroep, bij een 429 of
  een 5xx; over aanroepen heen niet, want de rij in `public.feedback` is niet weg en dat is het
  hele punt van die tabel.
- **Discord staat sinds 2026-10-21 in het privacybeleid** (en RevenueCat en Google Play ook):
  bericht, gebruiker-id en e-mailadres gaan naar het privékanaal. **Resend staat er nog niet in** —
  zet het erbij zodra `RESEND_API_KEY` gezet wordt en er dus echt mail uitgaat.

#### Discord (`send-feedback-discord`)

- **De webhook-URL's staan uitsluitend in de secrets `DISCORD_WEBHOOK_BUG` / `DISCORD_WEBHOOK_IDEE`**,
  nooit in de code: een webhook-URL is een wachtwoord en `Demore2/histora` is publiek. De oude
  URL's in de git-geschiedenis zijn op 2026-10-21 in Discord verwijderd en geven 404.
- **`allowed_mentions: { parse: [] }` staat in elke POST.** Het bericht is door een gebruiker
  getypt; zonder die regel is `@everyone` in een bugmelding een `@everyone` in de server. Mentions
  in een embed pingen op zichzelf al niet, maar dat is gedrag van Discord en geen garantie van ons.
- **`soort` kiest het kanaal**, `bug` → rood, `idee` → blauw. Een derde soort bestaat niet en
  belandt luidruchtig als `overgeslagen: onbekende_soort` in de logs in plaats van stilletjes
  nergens.
- **Bij een 429 wordt Discords eigen `retry_after` gebruikt**, niet een eigen verdubbeling: de
  echte wachttijd is bij een webhooklimiet meestal een fractie van een seconde.
- **Reacties op de berichten (👀/✅) kan een webhook niet.** Dat endpoint eist een bot token; een
  webhook mag alleen plaatsen. Dat is een Discord-applicatie erbij, geen vlaggetje.

#### Het feedbackbord (`docs/beheer/index.html`, `supabase/feedback-beheer-migratie.sql`)

Een monday-achtig bord waarop Quinten en Mike tickets toewijzen, op "in behandeling" zetten en
afvinken. Statische pagina in `docs/`, dus GitHub Pages serveert hem (`/histora/beheer/`);
lokaal: `npx http-server docs -p 5510`.

- **Toegang is `public.beheerders` (op e-mail), niet premium.** Premium kan straks iedereen kopen.
  Inloggen gaat met het gewone Histora-account; de pagina bevat alleen de publishable key en doet
  alles via vier `security definer`-RPC's (`beheer_ik`, `beheer_beheerders`,
  `beheer_feedback_lijst`, `beheer_feedback_bijwerken`) die `geen_beheerder` gooien voor ieder
  ander. De RLS op `feedback` is niet verruimd: lezers zien nog steeds alleen hun eigen rijen.
- **Discord leeft mee.** `send-feedback-discord` plaatst met `?wait=true` en bewaart
  `feedback.discord_bericht_id`; de trigger `feedback_discord_na_update` (alleen bij status of
  toewijzing, niet bij de interne notitie) laat hem hetzelfde bericht PATCHen. Een toewijzing
  pingt de nieuwe eigenaar in een apart kort bericht, maar alleen als `beheerders.discord_id` is
  ingevuld — een bewerking pingt in Discord nooit.
- De migraties (`feedback-beheer-migratie.sql` en `-2.sql`) zijn met de hand in de SQL Editor
  gedraaid; `apply_migration` via MCP wordt in dit project geweigerd.
- Lezerstekst gaat op het bord alleen via `textContent`, nooit `innerHTML`.
- **Tickets zijn gegroepeerd op status** (Nieuw → Mee bezig → Wacht op → Klaar; `wacht` sinds
  `-3.sql`), niet op persoon, en een rij naar een groep slepen zet die status. Eigenaar is een
  kolom plus filter. Bewust: slepen betekent zo altijd één ding. HTML5-slepen werkt niet op touch;
  daar blijven de klikmenu's.
- **Sinds 2026-11-03 opent het bord op *Overzicht*** (glaskaarten in beige/Phoxy-oranje, thema-knop
  systeem/licht/donker in `localStorage`): lezers en abonnementen uit `beheer_statistieken`, en
  **kosten met de hand** in `public.beheer_kosten` (`feedback-beheer-migratie-9.sql`, centen, per
  maand/jaar/eenmalig, USD tegen een vaste koers `USD_NAAR_EUR`). **RevenueCat, Google Analytics,
  AdMob en Google Play komen via de edge function `beheer-dashboard`**: die sleutels mogen nooit in
  deze publieke pagina. De function controleert zelf of het token van een beheerder is, haalt elke
  bron los op (`ok` / `niet_geconfigureerd` / `fout`, één kapotte bron neemt de rest niet mee) en
  cachet in `public.beheer_cache` (`-10.sql`, 1 uur, Play 6 uur). Secrets en de stappen per bron:
  `supabase/README-beheer-dashboard.md`; het AdMob-refresh-token komt uit
  `scripts/admob-refresh-token.mjs` (AdMob kent geen serviceaccounts). **Het tabblad Statistieken is
  weg**; wat alleen daar stond (verhalen, retentie, top 10 streaks, intro-trechter) staat onderaan het
  Overzicht. De trechter telt *installaties* (ook Play-/Apple-reviewers en robots, die geen e-mail
  hebben) en heeft sinds `-11.sql` een stand "Met account". `-11.sql` zet ook `@cloudtestlabaccounts.com`
  (Firebase Test Lab = Play's prelanceringsrobots) in `is_testaccount()`, mét de regel die
  `uitgesloten_accounts` leest — die staat niet in `-7.sql`, dus neem hem mee bij elke herdefinitie.
- **Android/iOS-vinkjes (ronde 12, `-12.sql`, 2026-11-05)**: bovenaan het Overzicht, standaard allebei
  aan en bewust niet bewaard. Elke `beheer_*`-RPC heeft `p_platformen`; het platform van een lezer komt
  uit `platformen_van(uid)` (intro_stappen, feedback, `auth.sessions.user_agent`; geen spoor = android).
  `beheer-dashboard` krijgt `platformen` mee en filtert GA4/AdMob zelf; Play (Android), de nieuwe bron
  **App Store** (Sales Reports, secrets `ASC_*`) en RevenueCat (Android + iOS samen; RevenueCat splitst niet per winkel)
  telt het bord. Kosten hebben `platform` algemeen/android/ios. Zonder `-12.sql` valt het bord terug op
  de oude aanroepen. **App Store staat op "Fout: Invalid vendor number" tot de eerste download**: een
  account zonder verkooprapport bestaat nog niet voor Apple's rapportage (vendor 95095000 klopt).
  ⚠️ Apple stopt in 2027 met Sales & Trends-rapporten → vóór die tijd `haalAppStore` omzetten naar de
  Analytics Reports API (geeft dan ook installaties/verwijderingen).
- **Ronde 14 (2026-12-07)**: Lezers en Downloads tonen een verdeelbalk (iOS/Android/gasten) in plaats van een lijntje;
  `-14.sql` voegt `gasten.gelezen` toe (gasten met minstens één uitgelezen hoofdstuk, want robots en eigen tests
  hebben als gast geen e-mail om op te filteren). Meest bekeken schermen is weg, Top 10 streaks staat daar nu.
- **Drie tabbladen.** *Tickets*; de *Ideeënhub* (`public.beheer_notities`: idee/doel/taak — alleen
  voor de beheerders; sinds `-4.sql` hetzelfde bord als de tickets, met status
  open/in_behandeling/wacht/afgerond, prioriteit hoog/medium/lang en een eigenaar; de oude kolom
  `afgerond` loopt mee met `status = 'afgerond'`); en *Statistieken* (`beheer_statistieken()`, één jsonb).
- **Interne tickets (`feedback.bron = 'intern'`) komen bewust niet in Discord** — beide triggers
  stoppen er vroeg op. Discord is alleen voor lezersfeedback; dat is een wens van de eigenaar.
- **Premium-meldingen** (`send-premium-discord` + trigger `premium_melding_na_wijziging` op
  `user_subscriptions`, `supabase/premium-melding-migratie.sql`): proef / betalend (met ping naar
  de beheerders) en opgezegd; *verlopen* detecteert de trigger wel, maar de function meldt hem
  bewust niet (wens van de eigenaars: alleen gekocht en opgezegd), afgeleid uit de overgang oud→nieuw zodat een gewone
  verlenging stil blijft. Rijen zonder `product_id` (handmatig premium) blijven stil. Webhook in
  secret `DISCORD_WEBHOOK_PREMIUM`.
- **Nieuwe-lezermeldingen** (`supabase/nieuwe-lezer-melding-migratie.sql`, 2026-10-23): trigger
  `nieuwe_lezer_na_insert` op `auth.users` post bij elke registratie "er heeft iemand een account
  aangemaakt" + het totaal aantal lezers naar Discord. **Zonder edge function**: de trigger post zelf
  via `net.http_post`, de webhook-URL staat in het Vault-geheim `discord_webhook_nieuwe_lezers` (niet
  `service_role_key`). Sinds `-2.sql` (2026-10-29) staat de gebruikersnaam erin (uit
  `raw_user_meta_data`: `username`, anders Google's `full_name`/`name`); nog steeds geen e-mail of id; beheerders en `is_testaccount` tellen
  niet mee en blijven stil. Tijdelijk bedoeld voor de beginperiode — uitzetten staat bovenaan het bestand.
- **Meldingen per platform (2026-12-02).** Nieuw-account: `nieuwe-lezer-melding-migratie-3.sql`
  zet 🤖 Android / 🍎 iOS / ❓ Onbekend in het bericht; iOS gaat naar Vault-geheim
  `discord_webhook_nieuwe_lezers_ios` (terugval: het gewone geheim). Platform komt uit
  `platform_sporen(uid)` (intro_stappen, feedback, sessie-user-agent, Apple-identiteit /
  `@privaterelay.appleid.com`, `user_subscriptions.winkel`) **zonder** android-terugval: geen spoor =
  "Onbekend" (een directe registratie zonder gast heeft bij de insert nog geen spoor; vanaf 1.5.0
  begint elke lezer als gast, dus bij het bewaren is er wel een). `nieuwe_lezer_na_bewaren` heeft
  geen `update of is_anonymous`-lijst meer maar een `when (old.is_anonymous and not new.is_anonymous)`:
  de kolomlijst vuurt alleen als de UPDATE de kolom zelf zet, en dat is bij `linkIdentity` (Apple/
  Google op een gast) niet bewezen. Een lezer die gast blijft (reviewer, "Get started" zonder
  bewaren) blijft bewust stil. Abonnement: `send-premium-discord` kiest op `user_subscriptions.winkel`
  (APP_STORE → secret `DISCORD_WEBHOOK_PREMIUM_IOS`, terugval `DISCORD_WEBHOOK_PREMIUM`) en toont
  het platform als veld; `revenuecat-sync` filtert niet op winkel en schrijft Apple-aankopen gewoon
  (nu ook met `winkel` als het abonnement onder een andere sleutel staat dan het entitlement).
  `-13.sql`: `platformen_van` gebruikt `platform_sporen` (Apple/winkel tellen mee, terugval android
  blijft) en `beheer_lezers_per_platform` voedt de subregel van de Lezers-kaart (iOS / Android /
  op beide / zonder spoor / gasten). App Store-bron: "Invalid vendor number" op **alle** dagen geeft
  nu `wacht_op_rapport` (bord: label "Wacht", "eerste Apple-rapport komt binnen ~1 dag", mét Apple's
  eigen tekst); elke andere Apple-fout blijft "Fout". Blijft het >3 dagen na de eerste download staan,
  dan klopt `ASC_VENDOR_NUMBER` echt niet.
- **Statistieken tellen accounts, geen downloads** (die staan in Google Play), en "actief" is elke
  schrijfactie of login in de periode; de app openen zonder iets te doen telt niet. Beheerders en
  test- en robotaccounts tellen standaard niet mee. Welke dat zijn staat op één plek:
  `public.is_testaccount(email)` (`-5.sql`): `@chronicles.app`, de nep-domeinen van RFC 2606 en de
  adressen die Google Play's pre-launch-robot en reviewers gebruiken. Daar zijn er bij elke ingediende
  versie nieuwe van; zie je een nieuw nep-adres opduiken, vul dan die functie aan.
  **Sinds 2026-10-30 leest die functie ook `public.uitgesloten_accounts`** (e-mail, RLS zonder policy):
  kennissen, eigenaars en losse robot-adressen staan dáár, niet in de repo (die is publiek). Een account
  uitsluiten is één `insert` in die tabel; `-7.sql` opnieuw draaien zou de tabelcontrole wissen.
  **Sinds `-8.sql` volgt de intro-trechter dezelfde regel**, per installatie: één rij met een
  uitgesloten `user_id` haalt de hele installatie weg. Het blok "Winkel" is van het bord gehaald.

#### Mail (`send-feedback-email`)

- **Het bericht van de lezer wordt ge-escaped voordat het de HTML in gaat.** Dit is de enige plek
  in het project waar door een gebruiker getypte tekst als HTML bij iemand anders belandt.
- **Supabase heeft geen dienst om zelf een mail te versturen.** De SMTP-instelling onder
  *Authentication → Emails* is uitsluitend voor de mails van GoTrue. Deze function praat daarom
  met **Resend**, via één `fetch` en zonder SDK. Een andere aanbieder is `verstuur()` in
  `index.ts` vervangen en verder niets.
- **Ontbrekende configuratie is een 200, geen 500.** Zonder `RESEND_API_KEY` antwoordt de function
  `overgeslagen: resend_niet_geconfigureerd` — zelfde afweging als
  `firebase_niet_geconfigureerd` in `push-sweep`: een openstaande taak hoort geen terugkerend
  alarm te worden.
- **De bevestiging aan de lezer wacht op een geverifieerd domein.** Resend levert vanaf
  `onboarding@resend.dev` alleen af op het adres van de Resend-account zelf, dus een bevestiging
  naar een willekeurige lezer zou een 403 per feedbackregel zijn. Staat `FEEDBACK_MAIL_VAN` niet,
  dan gaat alleen de beheerdersmail uit en zegt het antwoord dat ook.
- **De taal komt uit `profiles.language`**, met Engels als terugval — dezelfde bron die
  `push-sweep` gebruikt. Weet wat die kolom vandaag waard is: niets in de app schrijft hem na het
  aanmaken van de rij, dus hij draagt de waarde van dat moment. Dat is het bekende gat onder
  "Known gaps", geen reden om hier een tweede bron te verzinnen.

### DM-automaat (`ig-dm`, `marketing/ig-dm.mjs`, 2026-12-22)

Vervangt ManyChat: wie HISTORY (of APP, LINK, DOWNLOAD) reageert, krijgt binnen ongeveer een minuut een DM met beide
storelinks en daarna een openbaar antwoord. Belooft de caption een "full story", dan noemt de DM dat verhaal en tijdperk
(uit `story_catalog`: naam na "full story of", anders de eerste hashtag; geen treffer = algemene DM). pg_cron `ig-dm-elke-minuut` -> `ig-dm` {action:'ronde'} -> logboek `public.ig_dm`.

- **Aanzetten:** eerst `npx supabase functions deploy ig-dm --project-ref nxwdhuuouhbmykgykbov --no-verify-jwt`, dan
  `supabase/ig-dm-migratie.sql` in de SQL Editor (die start de cron).
- **Noodstop:** `select cron.unschedule('ig-dm-elke-minuut');`
- **Droog:** `node marketing/ig-dm.mjs droog` toont wie een DM zou krijgen en verstuurt niets.
- Alleen de laatste 10 posts en reacties die in hun geheel een trefwoord zijn. Eén DM per persoon per post, nooit een herkansing;
  fouten komen op Discord.

### Trial reel engine (`ig-trial-post`, `marketing/ig-trial.mjs`, fase 1, 2026-12-03)

Zet een Instagram **trial reel** online via de officiële API (*Instagram API with Instagram Login*,
host `graph.instagram.com`, geen Facebook-pagina). Gebouwd en getest op alles behalve de echte
Instagram-aanroepen; nog **nooit echt gepost**.

```
ig-trial.mjs --(upload_url)--> ig-trial-post --> bucket ig-trials (publiek)
             --(PUT)---------> bucket
             --(post)--------> ig-trial-post: POST /{ig}/media (REELS + trial_params MANUAL)
                               -> poll status_code=FINISHED -> POST /{ig}/media_publish
                               -> permalink -> (eerste reactie) -> rij in public.ig_trials
```

- **Eenmalig (eigenaar):** `supabase/ig-trials-migratie.sql` draaien in de SQL Editor (bucket +
  tabel); edge-secrets `IG_ACCESS_TOKEN` (langlevende Instagram-user-token), `IG_USER_ID` (zonder
  die valt de function terug op `me`) en `IG_TRIAL_SECRET` (zelf gekozen, lang, willekeurig; dezelfde
  waarde ook in `.env.local` als `IG_TRIAL_SECRET`). Deploy:
  `npx supabase functions deploy ig-trial-post --project-ref nxwdhuuouhbmykgykbov --no-verify-jwt`
  (`--no-verify-jwt` hoort erbij: het script heeft geen JWT, de function controleert zelf het
  geheim of de service role).
- **Gebruik:** `node marketing/ig-trial.mjs <video.mp4> --caption-file caption.txt [--omslag x.png]
  [--reactie-file r.txt]` is een **droge run** (uploadt, controleert of Meta de bestanden kan halen en
  of de sleutel werkt, post niets). Met `--post` gaat hij echt. `--lokaal` controleert alleen de
  bestanden. Het script weigert video's > 58 s en zet een png-omslag om naar jpeg (Meta eist jpeg).
- **Graduation is altijd `MANUAL`** (hardcoded): de reel gaat nooit vanzelf naar volgers; dat doe je
  in de Instagram-app. De waarde `SS_PERFORMANCE` bestaat (automatisch bij goede prestaties), maar
  we gebruiken hem niet.
- **Limieten (Meta):** 100 via de API gepubliceerde posts per 24 uur, 400 containers per 24 uur;
  reel: mp4/mov, H264/HEVC, AAC, 3 s tot 15 min, max 300 MB, cover = jpeg max 8 MB. Een container
  verloopt na 24 uur zonder publiceren.
- **Rechten:** `instagram_business_basic` + `instagram_business_content_publish`; de eerste reactie
  vraagt ook `instagram_business_manage_comments` (mislukt die, dan blijft de post staan en staat de
  reden in `ig_trials.fout`). In ontwikkelmodus werkt dit voor accounts met een rol op de app.
- **Sleutel vernieuwen (nog handmatig):** `GET https://graph.instagram.com/refresh_access_token
  ?grant_type=ig_refresh_token&access_token=<token>`: werkt op een langlevende token die minstens 24 uur
  oud en nog niet verlopen is; geldt daarna weer 60 dagen. Verlopen = opnieuw inloggen via Business
  Login. De nieuwe token zet de eigenaar zelf in `IG_ACCESS_TOKEN`.
- **Valkuil:** lange verwerking. Duurt Meta's verwerking > ~110 s, dan antwoordt de function
  `status: 'verwerken'` en roept het script zelf `verder` aan (de rij staat dan in `ig_trials`).
- **Nog niet gebouwd:** automatisch vernieuwen van de sleutel.

#### Fase 2: wachtrij + planner (2026-12-03)

Plan dagen vooruit; de planner post zelf, ook als de pc uit staat.

```
ig-trial.mjs --om "2026-12-05 17:00" --post   -> upload + rij status 'gepland' (gepland_op, soort)
pg_cron  ig-wachtrij-elke-5-min  (alleen als er iets te doen is)
   -> ig-trial-post {action:'wachtrij'}  (Bearer service_role_key uit Vault)
      opruimen -> vervolgen wat nog verwerkt wordt -> anders de oudste rij met gepland_op <= nu
      -> container (container_id meteen opgeslagen) -> pollen -> status 'publiceren' -> media_publish
      -> permalink + eerste reactie (reactie_id) -> Discord
```

- **Eenmalig (eigenaar):** `supabase/ig-wachtrij-migratie.sql` in de SQL Editor (kolommen, statussen,
  `ig_discord_webhook()`, cron-job). Daarna de function opnieuw deployen:
  `npx supabase functions deploy ig-trial-post --project-ref nxwdhuuouhbmykgykbov --no-verify-jwt`.
  Meldingen: Vault `discord_webhook_ig` of edge-secret `DISCORD_WEBHOOK_IG`, anders de bestaande
  nieuwe-lezers-webhook uit Vault.
- **CLI:** `--om "JJJJ-MM-DD UU:MM"` (Amsterdamse tijd) plant in; zonder `--post` blijft het een droge
  run (uploadt, controleert, plant niets). `--reel` = gewone reel voor volgers (geen `trial_params`),
  anders trial. `--droge-rij` zet een DROGE rij in de wachtrij (cron controleert alles, meldt het op
  Discord, post niets): zo test je de planner. `--lijst`, `--annuleer <id>` (alleen status gepland),
  `--opnieuw <id> [--om ..]` (alleen vanuit `controleren`/`mislukt`).
- **Statussen:** `gepland` -> `verwerken` (container staat, Meta verwerkt) -> `publiceren` -> `gepubliceerd`.
  Zijpaden: `controleren` (twijfel/fout), `mislukt` (zeker niets gepost: container ERROR/EXPIRED,
  duplicaat), `geannuleerd`, `droog`. `claim_op` is het laatste moment waarop een run aan de rij werkte.
- **Nooit automatisch opnieuw posten** (3 dec: een post gaf 546 WORKER_RESOURCE_LIMIT maar stond er wel op;
  de herkansing werd een dubbele reel, door IG als repost gemarkeerd). Elke fout rond container maken of
  publiceren geeft `controleren` + Discord-melding. Voordat dat gebeurt vraagt de function de Graph API of
  de container `PUBLISHED` is en zoekt hij in de laatste 15 media een reel met dezelfde caption; staat hij er
  wel, dan wordt de rij `gepubliceerd` (zonder eerste reactie). Een rij die in `publiceren` blijft hangen
  (function gedood) wordt na 5 min door de opruimronde op dezelfde manier beoordeeld. `--opnieuw` is de enige
  manier terug in de wachtrij en hoort pas na een blik in de Instagram-app.
- **Blokkade van Meta = de enige uitzondering (6 dec 2026).** Weigert Meta de toegang bij het maken van de container
  (code 200/5258005 "API access blocked", of 190 sleutel ongeldig), dan is er zeker niets gemaakt: de rij blijft
  `gepland` met `fout` "GEBLOKKEERD: ...", de wachtrij pauzeert en probeert ongeveer elk half uur opnieuw. Eén
  Discord-melding met https://developers.facebook.com/apps/ (eigenaar klikt Confirm Account). Daarna vanzelf verder:
  tot 3 uur te laat = inhalen met minstens 45 min ertussen; later = de hele wachtrij schuift hele dagen op (`schuifOp`).
- **Ochtendtest** (`ochtendtest`, pg_cron `ig-ochtendtest`, 09:00 Nederlandse tijd, `supabase/ig-ochtendtest-migratie.sql`): maakt
  een container voor de eerstvolgende video zonder te publiceren en meldt het resultaat op Discord. Het bericht toont de planning van vandaag en open fouten.
- **Agenda-link (ICS):** `GET ig-trial-post?agenda=<sleutel>`, alleen lezen, voor Google Agenda ("Via URL"). De sleutel is
  afgeleid van `IG_TRIAL_SECRET`: wissel je dat geheim, dan verandert de link.
- **Eén tegelijk, ritme 5 min:** een geplande post gaat dus 0 tot 5 min na het tijdstip online. Duurt
  Meta's verwerking langer dan een ronde (90 s pollen), dan vervolgt de volgende ronde dezelfde rij.
  Trials met 90 min ertussen botsen niet.
- **Eerste reactie:** het antwoord en de rij hebben nu `reactie_id`; mislukt de reactie of geeft Meta geen id,
  dan staat dat in `opmerkingen`/`fout` (het oude "opmerkingen: []" terwijl hij er wel stond kwam doordat
  alleen fouten werden gelogd, nooit het succes).
- **546:** de function downloadt niets (alleen een HEAD op de publieke URL; Instagram haalt de video zelf) en
  houdt per ronde maximaal 90 s een pollus. De oorzaak van de 546 van 3 dec is niet gereproduceerd.
- **Toegang aangescherpt:** `Authorization: Bearer` telt alleen nog als hij exact gelijk is aan
  `SUPABASE_SERVICE_ROLE_KEY` (voorheen werd een ongeverifieerde JWT alleen gedecodeerd, dus iedereen kon
  `role: service_role` verzinnen). Het Vault-secret `service_role_key` moet dus de echte sleutel zijn.
- **Beheer:** `select jobname, schedule, active from cron.job;`, `cron.job_run_details`, en
  zie de kop van de migratie. Uitzetten: `select cron.unschedule('ig-wachtrij-elke-5-min');`
