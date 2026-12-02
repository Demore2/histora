# Firebase-schakelaar en Analytics

> Uit de root-CLAUDE.md gehaald op 2026-12-02 (regels 1919-2064), tekst ongewijzigd.

### Firebase-schakelaar (`EXPO_PUBLIC_FIREBASE_ENABLED`, `.env`, `app.config.js`)

> **Sinds 1.5.1 staat de vlag op `true`, maar alleen voor Analytics op Android** (project
> `histora-183dd`, `google-services.json` gecommit). `expo.autolinking` in `package.json` heeft nu
> platformlijsten: `android.exclude` = `messaging` (botst met `expo-notifications` zonder zijn
> plugin, en push wacht op een serviceaccount), `ios.exclude` = alle drie (geen
> `GoogleService-Info.plist`, en Firebase eist daar `useFrameworks: static`). `app.config.js` haalt
> de plugins weg bij `EAS_BUILD_PLATFORM=ios`; `lib/push.ts` heeft `MESSAGING_GEKOPPELD = false`.
> iOS en push zijn elk een eigen stap later. Wat hieronder staat beschrijft de uit-stand.
>
> **iOS-Analytics staat klaar maar is inert (2026-11-05)**: `app.config.js` zet Firebase op iOS aan
> zodra `GoogleService-Info.plist` in de repo-root staat (plugins + `ios.googleServicesFile` +
> `expo-build-properties` `useFrameworks: 'static'`), en `lib/analytics.ts` laadt ook op iOS. Aanzetten:
> plist neerzetten en committen, `npx expo install expo-build-properties`, `app` + `analytics` uit
> `expo.autolinking.ios.exclude` (messaging blijft), versie ophogen, EAS iOS-build. `bewaakIos()` gooit
> met de ontbrekende stap als die drie het oneens zijn. **De eerste iOS-build met statische frameworks
> is niet getest** — reken op een mogelijke tweede build. Daarna `IOS_ANALYTICS_AAN = true` in
> `docs/beheer/index.html`. iOS-OTA: `npm run update:production:ios` — pas ná goedkeuring van Apple
> (een OTA tijdens de review verandert de app die Apple test).

**Firebase staat uit voor de MVP, en dat is één vlag op drie plekken.** `google-services.json`
bestaat nog niet; zonder dat bestand faalde `expo prebuild` — en dus élke EAS-build — op de
`@react-native-firebase/app`-plugin. De vlag maakt dat een keuze in plaats van een blokkade.

- **`.env` (gecommit, geen geheim) zet `EXPO_PUBLIC_FIREBASE_ENABLED=false`.** `.gitignore` en
  `.easignore` sluiten alleen `.env*.local` uit, dus dit bestand gaat mee naar de cloudbuild. De
  secrets blijven in `.env.local`. **Zet de vlag niet óók als EAS-projectvariabele** zolang hij
  `false` moet zijn: een variabele op EAS wint van `.env`, en dan staat de schakelaar op twee
  plekken waarvan er één niet in de repo te zien is.
- **`firebase-vlag.js` in de repo-root is de enige lezer van die variabele voor de configuratie.**
  `app.config.js` draait onder de Expo-CLI (die `.env` al heeft ingelezen), `react-native.config.js`
  wordt vanuit Gradle aangeroepen (dat niets van `.env` weet). Het helpertje kijkt daarom zelf naar
  `process.env` → `.env.local` → `.env`, in die volgorde, en valt bij twijfel terug op *uit*.
- **De build deblokkeren kostte twee stappen, niet één.** Dat is de val in deze wijziging.
  1. **`app.config.js`** — een dynamische laag *over* `app.json` (Expo geeft de inhoud daarvan mee
     als `config`, dus `app.json` blijft de basis en hoefde niet omgezet te worden). Staat de vlag
     niet op `'true'`, dan filtert het elke `@react-native-firebase/*`-plugin eruit en laat het
     `android.googleServicesFile` weg. Controleer met `npx expo config --type prebuild --json`.
  2. **`expo.autolinking.exclude` in `package.json`** — want `@react-native-firebase/*` zijn
     gewone **React Native**-modules, geen Expo-modules. Zonder plugin worden ze nog steeds
     geautolinkt en wordt hun manifest nog steeds samengevoegd, en dan faalt de build alsnog:
     `expo-notifications` en `react-native-firebase/messaging` claimen allebei
     `com.google.firebase.messaging.default_notification_color`
     (`@color/notification_icon_color` versus `@color/white`). Alleen stap 1 doen levert dus een
     prebuild op die slaagt en een Gradle-build die op `:app:processDebugMainManifest` sneuvelt.
- **`react-native.config.js` is níét de plek waar dat uitsluiten gebeurt**, hoe logisch dat ook
  lijkt. `expo-modules-autolinking` (SDK 57) laadt het bestand wel, maar zijn
  `dependencies`-overrides bereiken de Android-resolver niet — `platforms: { android: null }` doet
  daar niets. De lijst die het wél leest is `expo.autolinking.exclude` uit `package.json`. Het
  bestand staat er nog, met een comment dat dit vastlegt, voor de CLI-paden die het wel honoreren.
- **En dus bewaakt `app.config.js` die lijst.** `package.json` is statische JSON en kan de vlag
  niet lezen, dus zet je de vlag op `true` terwijl de uitsluitlijst er nog staat, dan krijg je een
  build die slaagt, start, en nooit één meting of push verstuurt. Die combinatie gooit nu een
  foutmelding met de ontbrekende stap erin. Weer aanzetten is daarom: `google-services.json`
  neerzetten, vlag op `true`, **`expo.autolinking.exclude` uit `package.json` halen**, en
  `npx expo prebuild --clean`.
- **`lib/analytics.ts` en `lib/push.ts` hebben dezelfde vlag als eerste regel van hun `laad()`**,
  vóór de `Platform`-controle. Ze konden een ontbrekende SDK al overleven (`sdk === null`), maar
  zonder deze regel zou `getAnalytics()` elke app-start op een niet-geïnitialiseerde Firebase-app
  stuiten — een gevangen fout plus een waarschuwing voor iets dat we bewust hebben uitgezet.
- **De publieke API is niet veranderd.** `analytics.log/logScherm/zetGebruiker/zetEigenschap/…`,
  `useAnalytics()`, `logStoryEvent`, `logInloggen` en de rest bestaan allemaal nog en worden nog
  steeds vanaf elf plekken aangeroepen; ze doen alleen niets meer. Vervang deze module dus **niet**
  door een kleinere stub — dat is een compileerfout op elf plekken en het levert niets op wat de
  vlag niet al doet.
- In `__DEV__` schrijft een uitgezette meting `[Analytics Stub] <naam>: <params>` naar de console
  (`stub()` in `analytics.ts`). Alleen in dev: in een productiebuild is dat ruis. Zo lijkt een
  uitgezette analytics-laag niet op een kapotte.
- De npm-pakketten blijven geïnstalleerd — TypeScript heeft hun typen nodig (`import type` in
  `lib/analytics.ts` en `lib/push.ts`) — maar er wordt geen native code meer van meegebouwd.
- Een JS-reload is niet genoeg om dit door te voeren; het is een native wijziging.

### Analytics (Firebase, `src/lib/analytics.ts`, `hooks/useAnalytics.ts`)

`@react-native-firebase/app` + `/analytics` (v26, **volledig modulair** — er is geen
`analytics()`-default-export meer; het is `getAnalytics()` + losse functies).

- **`src/lib/analytics.ts` is de enige plek die Firebase aanraakt**, en hij gooit nooit. Zelfde
  vorm als `haptics.ts`: bedoelingen, geen API. De module wordt **lui ge`require`d achter een
  `Platform`-controle** — op web bestaat hij niet, en in een dev-client die van vóór deze fase is
  ook niet. Een statische `import` zou de app daar op het eerste frame laten klappen. Mislukt het
  laden één keer, dan wordt het niet opnieuw geprobeerd (`sdk === null`).
- **Namen staan in `src/constants/analytics.ts` (`ANALYTICS_EVENTS` / `USER_PROPERTIES`), nooit
  los in een scherm.** Firebase legt de eerste spelling van een gebeurtenis vast en kan hem daarna
  niet hernoemen of samenvoegen, dus een typefout kost data die je pas maanden later mist. Het
  `as const` is het hele punt: zonder dat is het type `string` en vangt de compiler niets af.
  Tien eigen gebeurtenissen, drie gebruikerseigenschappen — bewust weinig.
- **Firebase verzamelt `login` en `sign_up` NIET vanzelf.** Automatisch verzameld zijn alleen
  `first_open`, `session_start`, `user_engagement`, `app_update`, `os_update` en dergelijke — de
  volledige lijst staat als `ReservedEventNames` in `@react-native-firebase/analytics`, en die
  twee staan er niet in. Het zijn *aanbevolen* events die je zelf logt, waarna Firebase er zijn
  rapporten over nieuwe versus terugkerende lezers mee vult. `logInloggen`/`logRegistreren` in
  `hooks/useAnalytics.ts` doen dat; haal je ze weg, dan is er geen inlog- of registratietrechter.
  `screen_view` gaat via `analytics.logScherm` (→ `logScreenView`), want dát is de weg waarlangs
  het ingebouwde schermrapport en de `screen_class`-dimensie gevuld worden.
- **`useAnalytics()` hoort één keer in de root layout**, net als `useAuth()` en
  `useVoortgangSync()`, en móét ná `useAuth()` staan. Hij past de toestemming toe, zet het
  gebruiker-id (en `null` bij uitloggen), houdt de drie gebruikerseigenschappen bij vanuit de
  stores, en meldt élke schermwissel. Losse gebeurtenissen staan in de schermen zelf.
- **Schermnamen komen uit `useSegments()`, niet uit `usePathname()`.** Het pad bevat het verhaal-id
  (`/verhaal/julius-caesar/reader`), en dan worden negentien verhalen negentien schermen; de
  segmenten houden het patroon vast (`verhaal/[id]/reader`). Groepsmappen (`(tabs)`) vallen weg.
- **`subscription_attempt`, niet `subscription_upgrade` of Firebase' eigen `purchase`.** Billing is
  een stub; een omzetgebeurtenis die geen omzet oplevert vervuilt het omzetrapport blijvend. Er
  gaat om dezelfde reden geen bedrag of valuta in mee, wél `status: 'blocked_no_billing'` en
  `reason`, zodat de rijen uit de stub-periode later te filteren zijn.
- **`ProPaywall` heeft een verplichte `bron`-prop** (`banner` | `settings` | `limit` | `ad`), die
  als `source` in `paywall_viewed` en `subscription_attempt` meegaat. Verplicht en niet optioneel
  met een standaardwaarde: `limit` en `ad` zijn "iemand liep tegen een muur", `banner` en
  `settings` zijn "iemand ging zelf kijken", en dat verschil is de hele conversievraag. Er zijn
  vier aanroepplekken — de compiler wees er twee aan die anders vergeten waren.
- **`story_finished` en `char_unlocked` zijn twee gebeurtenissen**, precies omdat er sinds B4
  een knop tussen zit. Het verschil tussen die aantallen is hoeveel lezers die knop niet indrukken.
- **Toestemming staat in `store/analytics-store.ts` en staat vast aan.** De schakelaar in
  Instellingen → Privacy is eruit: `components/analytics-preferences.tsx` toont de regel nu als
  "Always on" en niets zet `toestemming` nog op `false`. De store blijft bestaan, dus terugdraaien
  is één component. **Weeg dat af vóór een EU-release**: `docs/README.md` had al staan dat
  "Optional" in Data Safety alleen mag zolang de schakelaar bestaat, dus de drie Analytics-rijen
  staan daar nu op **Required**, en `docs/privacy-policy.html` biedt in plaats van een knop een
  bezwaar per e-mail plus accountverwijdering. Bewust device-lokaal: Firebase telt per installatie,
  dus dit hoort *niet* bij de stores die naar Supabase gaan. Wie hem op `false` zet moet ook
  `firebase_analytics_collection_enabled=false` in het manifest zetten: de runtime-schakelaar komt
  te laat om de app-start zelf nog tegen te houden.
- **`src/app/profiel/analytics.tsx` is een grafsteen.** Daar stond een `__DEV__`-dashboard dat
  toonde of de native module in deze build zat, of er toestemming was, het projectid en het
  app-instance-id. Het is eruit gehaald omdat de cijfers in de Firebase Console horen — maar het
  toonde géén cijfers (Firebase heeft geen API waarmee een app zijn eigen DAU opvraagt; dat is de
  Data API met een serviceaccount, dus een sleutel in de bundel). **Wat wegviel is de diagnose:**
  "waarom zie ik niets in Firebase" is bijna altijd "de dev-client is niet opnieuw gebouwd" of "je
  kijkt op web". De vervanging is `analytics.beschikbaar` uit `lib/analytics.ts`, of de
  waarschuwing die die module zelf één keer logt.
- **`google-services.json` hoort in de repo-root en moet gecommit worden**, niet in `android/`:
  die map staat in `.gitignore` én in `.easignore` (EAS draait zijn eigen prebuild), dus een
  bestand daar overleeft geen `prebuild --clean` en bereikt de cloudbuild nooit. `app.json` wijst
  er met `expo.android.googleServicesFile` naar. **Zonder dat bestand faalt `expo prebuild`** —
  bewust luidruchtig, want een build waar Analytics stilletjes uit is gevallen is erger.
- **Native module**: na het pullen van deze wijziging is een JS-reload niet genoeg, de dev client
  moet opnieuw gebouwd worden (`npx expo run:android`). Vergeet je dat, dan blijft `laad()` in
  `lib/analytics.ts` `null` teruggeven en logt hij één waarschuwing — de app werkt gewoon door.
- **Data Safety en de privacypagina zijn bijgewerkt.** `docs/README.md` (inclusief de val
  "approximate location": Firebase leidt land af uit het IP, ook zonder locatiepermissie) én
  `docs/privacy-policy.html`, die nu account, sync, peilingantwoorden, feedback en analytics
  beschrijft in plaats van "Histora collects nothing". Wat er nog ontbreekt is de
  verwerkingsregio van Supabase — vul die in vóór publicatie als je een expliciete
  EU-doorgifteclausule wilt.
