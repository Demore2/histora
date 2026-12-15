# AdMob, gratis vs Pro, abonnement, RevenueCat

> Uit de root-CLAUDE.md gehaald op 2026-12-02 (regels 1702-1918), tekst ongewijzigd.

### Ads — AdMob (`src/lib/advertenties.ts`, `ad-banner.tsx`, v1.2)

`react-native-google-mobile-ads` (~17.2, **native** — a dev-client rebuild is needed after pulling).
Placement, chosen by the owner on 2026-10-22: **a banner on Home (since 15 Dec 2026 directly under
"Event of the week", above the trivia card; see the bullet below) and on `tijdperk/[id]`, plus an interstitial after a finished story** — after the
character modal closes, never between chapters. **No banner in the reader**: the text is the product.
Pro sees none of the three.

- **`lib/advertenties.ts` has the shape of `lib/aankopen.ts`**: lazy `require`, Android only, never
  throws. `startAdvertenties()` runs Google's **UMP consent first** (`gatherConsent`, which only shows
  a form where the law requires one) and only then calls `initialize()`. It sets
  `maxAdContentRating: PG`.
- **`useAdvertenties()` (root layout) waits until *this* reader's subscription has loaded**, then
  starts the SDK only for free readers. Without that wait every Pro reader would see the consent form
  on each cold start, because `tier` is `free` until the row arrives.
- **`ADMOB_EENHEDEN` in `constants/advertenties.ts` holds the real unit IDs, and `null` means nothing
  shows in a production build.** `__DEV__` always uses Google's `TestIds`, even when the real IDs are
  filled in: tapping your own live ad is invalid traffic and gets accounts suspended. The **app ID** is
  in `app.json` (plugin block), because it has to be in the manifest. Both platform IDs are real now (iOS since 1.5.2).
- **Home banner moved 15 Dec 2026**: it sat under the whole "Great events" grid, where almost nobody
  scrolls: AdMob showed 27 banner requests / 15 filled in 7 days but **0 impressions**. Now exactly one
  `<AdBanner />` in `app/(tabs)/index.tsx`, directly under `WeekEventKaart` and above `TriviaKaart`, rendered
  even without a week event. Spacing comes from `scrollContent` `gap: Spacing.five` on both sides. JS-only
  change: needs an OTA to reach users.
- `AdBanner` renders **nothing** until an ad has actually loaded (no grey placeholder strip), and it
  takes its width from its own layout, not the screen.
- `toonInterstitial()` always resolves: `false` straight away if nothing is preloaded, so the reader
  never waits on an ad. `showAdModal` in the reader stays on while it is visible, for
  `zetOnderbreking`.
- **Settings → Privacy → "Ad choices"** (`toonPrivacyKeuzes`) appears only when UMP reports
  `privacyOptionsRequirementStatus === REQUIRED`. In the EU that row is a requirement.
- The SDK merges the **`AD_ID` permission**. Data Safety, the privacy policy and Play's "Contains ads"
  must match. See the 1.2 compliance list in `docs/README.md` / `store/listing.md`.
- `ad-modal.tsx` (the 30-second placeholder) is **orphaned** since v1.2.
- **iOS ads since 1.5.2.** `laadAdSdk()` is open for `android` and `ios`; `ADMOB_EENHEDEN` picks
  `ANDROID` or `IOS` by `Platform.OS` (iOS units `banner-main-ios` `.../3109982599`,
  `interstitial-story-end-ios` `.../4485362186`, `rewarded-trivia-life-ios` `.../5822494582`).
  iOS app ID `ca-app-pub-5960565412463172~1209743414` is in `app.json` (plugin `iosAppId` + top-level
  `ios_app_id`). **ATT:** the plugin sets `NSUserTrackingUsageDescription` (`userTrackingUsageDescription`);
  the prompt itself comes from UMP `gatherConsent()` and only appears once an IDFA explainer message is
  published in AdMob (Privacy & messaging). No `expo-tracking-transparency` needed. **SKAdNetwork:** plugin
  17.2.0 adds **none** by default, so Google's list is in the plugin option `skAdNetworkItems` (re-check
  against Google's published list now and then). `app.config.js` only strips `@react-native-firebase/*`
  on iOS, never the ads plugin; Firebase stays off on iOS (no `GoogleService-Info.plist`).
  The iOS AdMob app needs verification (App Store Marketing URL + app-ads.txt) before ads fill.
  Marketing URL `https://demore2.github.io/` is live since 1.5.4 (9 Dec 2026); app-ads.txt lives at
  `https://demore2.github.io/app-ads.txt` (root of the host, not in `docs/`). AdMob re-check clicked
  9 Dec; AdMob in Chrome needs `?authuser=1` (authuser 0 is another Google account → signup page).
- **1.4.3: banners also on Profiel (under the character collection) and at the bottom of the Shop**,
  and a **rewarded ad on Explore** ("Watch an ad for +1 life", only in the no-lives panel, only when
  one is preloaded — `beloondKlaar` in `advertentie-store`). **Still no banner on the trivia screen**
  (`app/trivia.tsx`, where that rewarded ad now lives): fast-tap game buttons next to a banner is the
  accidental-click traffic AdMob suspends accounts for. **The Explore tab itself has a banner since
  1.5.0** (under the last era tile) — since 1.4.5 it only holds era tiles, no game buttons.
  The life is granted **by the server** (`trivia_leven_bij_advertentie`,
  `supabase/trivia-advertentie-migratie.sql` + `-2.sql`), never by the app. **Since `-2.sql`: no daily
  cap, but only with zero lives** (owner, 2026-10-27: one life per ad, as often as they like — every view
  is revenue). The server refuses with `levens_niet_op` otherwise; the per-day table is now statistics only. `ADMOB_EENHEDEN.beloond` is
  `ca-app-pub-5960565412463172/3973568784` (rewarded-trivia-life, created 2026-10-27).

### Gratis vs Pro (`src/constants/monetisatie.ts`, `abonnement-store.ts`)

Het gratis model is: een beperkt aantal **nieuwe** verhalen per dag, plus één onderbreking aan het
eind van een uitgelezen verhaal. Pro heft beide op. Alle schakelaars staan in
**`src/constants/monetisatie.ts`** — `DAGELIJKSE_VERHAAL_LIMIET` (2), `VERHAAL_LIMIET_ENABLED` en
`AD_ONDERBREKING_ENABLED`; `VERHAAL_LIMIET_ENABLED` en `AD_ONDERBREKING_ENABLED` staan allebei op `true` (gecontroleerd 15 dec 2026).

- **Gratis lezen kan alleen online, Pro leest ook offline** (1.2.1, keuze van de eigenaar).
  `useOnlinePoort()` (`hooks/use-online-poort.ts`) + `OfflineModal`, in `chapters.tsx` én de reader.
  Technisch is het niet nodig — de verhalen zitten in de bundel — maar zonder netwerk laden de vragen
  niet, en vliegtuigmodus omzeilde zo de vragen, de daglimiet (faalt open) en de advertenties.
  Drie regels: **twijfel is online** (alleen een expliciete `false` van NetInfo blokkeert);
  **een Pro-lezer wordt nooit geblokkeerd omdat zijn abonnement nog laadt** (er wordt pas beslist
  als de rij van déze lezer binnen is, offline uit de cache — zelfde wachtregel als
  `useAdvertenties`); en **de poort gaat vanzelf open** als het netwerk terugkomt.
  `herstelTeller` laat `useHoofdstukInteractie` dan opnieuw laden, anders blijft een offline geopend
  hoofdstuk op "mislukt" staan en slaat "Mark Complete" de vragen alsnog over. De Pro-regel in het
  venster verschijnt alleen als er echt iets te koop is (`useProAanbodZichtbaar`); de paywall krijgt
  `bron="offline"`.
- **De reviewvraag** (`lib/beoordeling.ts`, `expo-store-review` — native, dus een rebuild) komt ná
  een uitgelezen verhaal, vanuit `verlaatVerhaal()` in de reader: na het personage en na de
  interstitial. Hooguit eens per 120 dagen per toestel, vastgelegd vóórdat het venster gevraagd
  wordt — Play zegt niet of het verscheen, en te vaak vragen maakt zijn quotum op.
- **Allebei die vlaggen zijn releaseblokkers zolang Billing een stub is**, en zwaarder dan
  `PRO_BANNER_ENABLED`: een limiet die alleen met een aankoop opgeheven kan worden terwijl er niets
  te kopen valt, is een muur zonder deur. Ze staan daarom uit voor de Play-inzending. Wil je het
  model bekijken, zet ze tijdelijk aan en weer uit — of lever ze samen met een werkende aankoop.
- **`useAbonnement()` telt sinds Fase 2A twee dingen bij elkaar op**: het serverabonnement uit
  `subscription-store` (`isAbonnementActief`) **óf** het lokale tegoed uit `abonnement-store`
  (`isProActief`, de week Pro uit een uitnodiging). Wie één van beide heeft, heeft Pro. Beide
  helften verlopen door tijd, dus het peilmoment komt als parameter binnen — vorm van
  `useStreak()`. Eén bron voor banner, advertenties, de onderbreking in de reader en de regel
  "Your plan". **De `__DEV__`-schakelaar "Simulate Pro" is eruit**: die zette alleen
  `abonnement-store.isPro` en dus een Pro-ervaring die op een tweede toestel niet bestond. Pro
  bekijken doe je nu door in te loggen met het premium testaccount uit `docs/TEST_ACCOUNTS.md`.
  `setPro` staat er nog en is ongebruikt.
- **De dagelijkse limiet kijkt hier sinds de rate limiting óók naar**, via **`heeftProNu()`** in
  `abonnement-store`: dezelfde optelsom als `useAbonnement()`, maar als losse functie voor een
  beslissing op één moment in plaats van als hook voor de weergave. Hier stond dat dit niet kón
  omdat `magVerhaalOpenen` een methode *van* die store is — dat was een ontwerpafspraak en geen
  technische onmogelijkheid; `abonnement-store` importeert nu `isAbonnementActief` uit
  `subscription-store`, en die afhankelijkheid loopt maar één kant op. **Twee antwoorden op "heeft
  deze lezer Pro" is precies de bug die hier stond: wijzig ze samen.**
- **De limiet telt per account, niet per toestel.** `gestarteVerhalen` staat in AsyncStorage, dus
  twee telefoons gaven elk hun eigen dagvoorraad. `src/lib/leeslimiet.ts` schrijft daarom bij elk
  eerste openen een rij in `public.user_daily_reads` en leest vóór de poort terug wat de server
  voor vandaag kent; `voegServerVerhalenSamen` legt dat bij de lokale lijst. **Een vereniging, geen
  vervanging** — zelfde regel als `voegServerVoortgangSamen`, want de insert is fire-and-forget en
  een vervanging zou een zojuist geopend verhaal weer uit de telling wissen.
- **De serverronde faalt open, met een eigen tijdslimiet (2,5s).** `haalVerhalenVandaagOp` geeft
  `null` bij offline, een 401 of traagheid — iets anders dan een lege lijst — en dan beslist de
  lokale stand. Een leeslimiet die dichtklapt zodra het netwerk wegvalt is erger dan een limiet die
  een keer te ruim uitpakt, en dit staat vóór de poort: wachten op een hangende verbinding is een
  scherm dat niet opengaat.
- **De limiet telt verhaal-id's, geen aantallen.** `gestarteVerhalen` + `dagSleutel` (lokale
  datumsleutel, via `vandaagSleutel()` uit `voortgang-store` — dezelfde functie als de streak, niet
  een tweede eigen datumberekening). Een teller die per bezoek ophoogt telt hetzelfde verhaal na
  élk hoofdstuk opnieuw, want de reader gaat met `router.back()` terug naar het overzicht.
- **De dag rolt om bij het schrijven, niet bij het lezen.** `magVerhaalOpenen` is een zuivere
  functie van de state; alleen `registreerVerhaalGeopend` reset de lijst. Een getter die state zet
  is een component die tijdens zijn eigen render muteert.
- **De poort staat in `verhaal/[id]/chapters.tsx`**, de trechter waar elke route naar een verhaal
  doorheen komt — in de reader zou het te laat zijn. Hij wacht eerst op de hydratie van
  `story-progress-store` én `abonnement-store` (`wachtOpHydratie`), want vlak na een koude start
  lijkt een uitgelezen verhaal ongelezen en de teller leeg. **Een uitgelezen verhaal kost geen
  plek** en een verhaal dat vandaag al open ging ook niet: de limiet doseert nieuwe inhoud, hij
  zet je eigen collectie niet op slot.
- `story-limit-modal.tsx` heeft geen kruisje — "Come back tomorrow" sluit én verlaat het verhaal,
  anders staar je naar een overzicht dat je niet mag openen. `ad-modal.tsx` verschijnt ná het
  ontgrendelen van het personage (nooit ertussen) en is een **placeholder die dat ook zegt**; de
  reader beslist zelf of hij komt (`toontOnderbreking`), want een `AdModal` die `null` rendert zou
  het scherm laten wachten op een `onClose` die nooit komt.
#### `subscription-store.ts` — de serverkant (Billing Fase 1)

**Er zijn nu twee stores die over het abonnement gaan, en dat is met opzet tijdelijk.**
`abonnement-store` is device-lokaal (de dagteller `gestarteVerhalen`, `bonusVerhalen`, en het
tegoed `proTot`); **`subscription-store` is de spiegel van `public.user_subscriptions`** — tier,
proefperiode, einddatum, auto-renew.

- **De serverrij wint, en dat is sinds Fase 2A ook zo geregeld.** `useAbonnement()` leest beide en
  geeft Pro zodra één van de twee loopt; het zijn twee verschillende dingen (een abonnement op het
  *account* naast een tegoed op dít *toestel*), dus ze worden opgeteld en niet tegen elkaar
  afgewogen. Enige uitzondering is `magVerhaalOpenen` — zie de waarschuwing hierboven.
- **`isPremium()` is `tier === 'premium'` én een datum die nog loopt.** Een rij die op premium
  blijft staan met verlopen data geeft `false`: een abonnement verloopt door tijd, niet door een
  veldwissel. Zelfde redenering als `proTot` en `useStreak()`.
- **De store wordt niet ge`persist`-eerd, maar cachet de serverrij wél handmatig** onder
  `subscription_<user_id>`. Die cache is er niet om de state te herstellen maar om na een mislukte
  ronde (offline) terug te vallen op de laatst bekende stand — een betalende lezer in de trein
  hoort zijn Pro niet kwijt te raken. `wisAbonnementCache()` ruimt hem op bij accountverwijdering.
- **`loadSubscription` gebruikt `maybeSingle()` en maakt een ontbrekende rij zelf aan.** De
  backfill dekte alleen de gebruikers die er tóén waren; wie zich daarna registreert heeft geen
  rij, en `single()` maakt van dat normale geval een fout. Zelfde aanpak als `maakGebruikersrijen`
  voor `profiles`/`voortgang`. Er is bewust géén trigger op `auth.users` — dit project provisioneert
  gebruikersrijen client-side.
- 🚩 **`setPremium()` is uitgecommentarieerd tot Billing er is** — in de interface én in de store.
  Het was een placeholder met een gat erin: de client schreef rechtstreeks naar zijn eigen rij en
  de update-policy staat dat toe, dus een lezer kon zichzelf premium maken. Hij had geen enkele
  aanroeper, dus uitzetten kostte niets. Bij Billing keert hij terug als aanroep van een edge
  function die de bon bij Google verifieert, en **gaat de update-policy op `user_subscriptions`
  eraf**. **`setTrial()` heeft hetzelfde gat en staat nog wél aan** (ook zonder aanroeper) — die
  moet bij dezelfde stap mee. Premium zetten gebeurt tot die tijd met de hand in Supabase; de twee
  testaccounts en het SQL'tje staan in `docs/TEST_ACCOUNTS.md` (gitignored — `docs/` wordt via
  GitHub Pages publiek geserveerd).
- `public.user_daily_reads` (append-only: select + insert, geen update/delete) **wordt sinds de
  rate limiting geschreven én gelezen**, door `src/lib/leeslimiet.ts`. Er is bewust **geen unique
  constraint** op `(user_id, story_id, dag)`: het is een logboek, dus dubbele rijen zijn geen fout
  en de leeskant telt unieke `story_id`'s in plaats van rijen. De schrijfkant slaat een verhaal
  over dat vandaag al geteld was, anders schrijft elke terugkeer uit de reader (`router.back()`)
  een rij bij. De index `idx_user_daily_reads_user_read_at` dekt precies de vensteropvraging.
- **De dag is de lokale dag van het toestel** (`vandaagSleutel()`, dezelfde als de streak), en de
  grenzen gaan als echte momenten naar Postgres. De valkuil die `dagGrenzen()` vermijdt is
  `setUTCHours(0,0,0,0)`: dat is middernacht in Greenwich. In Amsterdam (UTC+2) valt een verhaal
  dat om 00:30 lokaal opengaat dán buiten het venster — elke nacht een gratis extra verhaal — en
  wordt de eerste lezing van morgen aan vandaag toegerekend. Het einde komt uit de kalender
  (`dag + 1`) en niet uit "+ 24 uur", want de nacht van de klokverzetting duurt 23 of 25 uur.

- **E-mailvoorkeuren** (`email-preferences.tsx` + `email-voorkeur-store.ts`) zijn vier lokale
  schakelaars; er wordt nog geen mail verstuurd en de voetnoot onder de sectie zegt dat. De eerste
  drie (maandbrief, nieuwe verhalen, tips) staan sinds deze fase **standaard aan**, aanbiedingen
  blijven uit. Dat is een keuze met een risico dat in de store staat uitgeschreven: een vooraf
  aangevinkte vlag is voor een EU-lezer geen geldige toestemming (AVG art. 4(11)/7), en de enige
  grond die deze stand kan dragen is de *soft opt-in* — eigen, gelijksoortige inhoud, met een
  afmeldlink in **elke** mail. Die afmeldlink is dus geen nice-to-have maar de voorwaarde, en
  afmelden loopt bewust via die link en niet via een tweede route in de app. Een bestaande
  installatie houdt zijn opgeslagen keuzes (de `merge` legt ze over de standaardwaarden). Gaat
  Histora ooit mailen, dan horen ze bij het account en niet bij het toestel — dan is dit de
  store die naar Supabase gaat.

#### Billing via RevenueCat (`lib/aankopen.ts`, `use-aankopen.ts`, `revenuecat-sync`)

Het draaiboek staat in `supabase/README-billing.md`; hier de regels die code raken.

- **Alleen de edge function `revenuecat-sync` zet premium**, met de service role. Na
  `supabase/billing-migratie.sql` heeft de app geen update-policy meer op `user_subscriptions`, en
  mag een insert alleen een gratis rij zonder data zijn. `cancelSubscription` is daarom uit de
  store gehaald: opzeggen gebeurt in Google Play ("Manage subscription" in Instellingen).
- **`revenuecat-sync` heeft twee ingangen**: de webhook van RevenueCat (het gedeelde geheim
  `REVENUECAT_WEBHOOK_AUTH`) en de app na een aankoop of herstel (het token van de lezer; het id
  komt uit `auth.getUser`, nooit uit de body). **`verify_jwt` staat uit**, omdat RevenueCat geen
  Supabase-JWT stuurt.
- **Het event wordt niet geloofd.** Bij elke aanroep wordt de stand opgehaald bij
  `GET /v1/subscribers/{id}`, zodat webhooks in een andere volgorde niets uitmaken.
- **Ontbrekende configuratie is hier een 500**, anders dan bij `push-sweep`: RevenueCat moet een
  mislukte webhook opnieuw proberen, want anders heeft iemand betaald zonder Pro te krijgen.
- **`product_id = null` is handmatig premium** (testaccounts, het eigenaarsaccount) en wordt nooit
  naar free gezet.
- **`appUserID` is het Supabase-user-id.** `useAankopen()` (één keer in de root layout) doet
  `configure`/`logIn` bij inloggen en `logOut` bij uitloggen. Zonder dat koppelen komt een aankoop
  bij een anonieme klant terecht die bij geen enkele rij hoort.
- **`subscription-store.winkelPremiumTot` is alleen de weergave op dit toestel**: het recht zoals
  de winkel het meldt, zodat Pro direct na het betalen zichtbaar is. `isAbonnementActief` weegt
  het mee, de server leest het nooit.
- **`lib/aankopen.ts` heeft de vorm van `lib/push.ts`**: lui `require`, Android en iOS, nooit
  gooien. Zonder `EXPO_PUBLIC_REVENUECAT_ANDROID_KEY` / `_IOS_KEY` (`goog_…` / `appl_…`) is
  `aankopen.beschikbaar` onwaar en toont de paywall de oude "binnenkort"-stand. De geheime `sk_…`
  hoort alleen in de secrets van de function.
- **De prijzen komen van Google** (`product.priceString`), en het kortingspercentage wordt
  uitgerekend. `pro.prijsMaand`/`prijsJaar` in i18n zijn alleen nog de terugval zonder winkel.
- **`react-native-purchases` is native** en staat op `~10.11.0`: na het pullen is een
  dev-client-rebuild nodig.
- **`PRO_BANNER_ENABLED` en `VERHAAL_LIMIET_ENABLED` staan sinds 1.1.0 op `true`, maar dat
  alleen zet niets aan.** Beide gelden pas als `store/aanbod-store.ts` `teKoop` meldt: RevenueCat
  gaf een offering met minstens één pakket terug. Lees de limiet via `isLimietActief()` in
  `abonnement-store` en het aanbod via `useProAanbodZichtbaar()` in `pro-access-banner.tsx`,
  nooit via de kale vlag. Zonder producten, op web of bij een netwerkfout valt alles terug op
  open, zodat er nooit een limiet staat zonder werkende aankoop. Gratis = 2 nieuwe verhalen per
  dag, Pro = onbeperkt (keuze van de eigenaar, 2026-10-19). `AD_ONDERBREKING_ENABLED` staat sinds AdMob (v1.2)
  aan (`true`).
- **De stand op 2026-10-19:** de migratie is uitgevoerd en `revenuecat-sync` is gedeployd
  (`verify_jwt` uit). De secrets en de webhook staan, en het testevent gaf een 200. Het
  serviceaccount `revenuecat@historia-512118.iam.gserviceaccount.com` heeft Play-rechten. Nog
  te doen: de abonnementen in de Play Console aanmaken (kan pas na upload van de 1.1.0-build), en
  daarna de producten, het entitlement `premium` en de current offering in RevenueCat.
