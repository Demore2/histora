# Auth, intro, gastaccounts, Google-login

> Uit de root-CLAUDE.md gehaald op 2026-12-02 (regels 332-425), tekst ongewijzigd.

### Auth (Supabase, R8.AUTH)

`src/lib/supabase.ts` is the only client; the keys come from `.env.local` and **need the
`EXPO_PUBLIC_` prefix** (babel inlines only those). Missing keys throw at import, on purpose.

- `src/store/auth-store.ts` holds `user`/`profiel`/`isLoading`/`error` **in memory** — deliberately
  not `persist`ed, because supabase-js already keeps the session in AsyncStorage and two copies
  drift apart the moment a token expires.
- `src/hooks/useAuth.ts` exports the standalone `login` / `signup` / `logout` **and** the
  `useAuth()` hook. The hook also mounts the `onAuthStateChange` listener, so **it is called once,
  in the root layout** — screens import the loose functions instead, or read `useAuthStore`
  directly.
- **Signup with e-mailbevestiging aan gives a user but no session.** `signup()` then leaves the
  store empty (`bevestigingNodig: true`) and the screen shows "check your mail"; filling the store
  would let the gate through with every query returning 401. The username rides along in
  `user_metadata` so `herstelSessie` can still create the `profiles`/`voortgang` rows at the first
  real login.
- **`AuthPoort` in `src/app/_layout.tsx` is the gate**: it renders nothing and only `replace`s to
  `/login` (no session, off the auth screens) or `/` (session, on them). One redirect instead of
  two navigators — the route tree is file-based, so a second `<Stack>` would re-register the same
  files, and this way a deeplink into `/verhaal/...` is covered too. While `isLoading` is true a
  full-screen `SessieLaadscherm` sits over the Stack so Home never flashes before the redirect.
- `src/app/login.tsx` / `src/app/signup.tsx` share `auth-veld.tsx`, `auth-knop.tsx` and
  `constants/auth-validatie.ts` (min. 6 chars, strength = length only). "Forgot password?" is a
  stub — no `resetPasswordForEmail` flow yet.
- Uitloggen staat onderaan **Instellingen** (`/profiel/settings`, was Profiel). It does **not**
  clear local reading progress (that lives in AsyncStorage per device), and the dialog says so;
  don't reword it into a warning that isn't true. `Alert` doesn't exist in react-native-web, so
  every confirm/alert goes through `bevestig()` / `meld()` in **`src/constants/dialoog.ts`**, which
  falls back to `window.confirm` / `window.alert`. Use those, not `Alert.alert` directly.

### De intro voor nieuwe lezers (`src/app/intro.tsx`, `intro-pro.tsx`, `onboarding-store.ts`, 1.4.5)

Fase 1 van het introplan (fase 2 = anoniem account + Google-login, met een build; fase 3 = meten).

- **`AuthPoort` beslist**: geen sessie → altijd `/intro` (het welkomstscherm, ook na uitloggen; sinds
  2026-10-28, was `/login` als `gezien` aan stond). "Get started" met `gezien` aan roept `heropenIntro()`.
  `intro` staat in `AUTH_ROUTES`. Hij wacht op de hydratie van `onboarding-store`, anders flitst de
  intro bij een terugkerende lezer.
- **Eén scherm met een stapteller** (`STAPPEN`), geen dertien routes; antwoorden staan meteen in de
  store. "I already have an account" zet `gezien` en gaat naar `/login`.
- **Het account komt aan het eind**; het registratiescherm neemt de naam uit de intro over. De avatar
  is een `{ soort: 'phoxy', tijdperkId }` in `profile-store` (de zes `ERA_KOP`-koppen).
- **Het Pro-aanbod (`/intro-pro`) komt ná het inloggen**, want een aankoop vóór het koppelen van
  RevenueCat aan het Supabase-id landt bij een anonieme klant. `rondIntroAf` zet `afrondenOpen`; zowel
  de poort als `login.tsx`/`signup.tsx` sturen dan naar `/intro-pro` (anders wint hun eigen
  `replace('/')` de race). Daarna opent `startVerhaalId`. Overgeslagen als Pro uit staat, Billing
  ontbreekt of de lezer al Pro heeft. Hergebruikt `ProWinkel` uit `pro-paywall.tsx` (bron `intro`).
- **Negen stappen, zonder opwarmquiz** (eigenaar: de app draait om lezen). `content/opwarmvragen.ts`
  bestaat nog maar wordt niet gebruikt.
- **De gekozen tijdperken bepalen het eerste verhaal** (`bepaalInstapVerhaal` in `queries.ts`, sinds
  2026-10-28): het vroegste gekozen tijdperk, daarbinnen het `uitgelicht`-verhaal, anders het eerste op
  de reis-tijdlijn (events tellen niet mee). Niets gekozen = het eerste verhaal op de reis, net als de
  reiskaart (nu Tutankhamon). De reiskaart blijft leidend bovenaan Home. De stap
  zegt waarom (`intro.eersteVerhaalWaarom`). Doel en niveau worden alleen bewaard.
- **AdMob's UMP-toestemming wacht tot het Pro-scherm weg is**: `useAdvertenties` start pas als
  `afrondenOpen` onwaar is (anders twee vensters over elkaar). Geslacht/leeftijd worden bewust niet gevraagd (AVG: niet verzamelen wat je niet gebruikt).

### Gastaccounts en Google-login (1.5.0, `useAuth.ts`, `lib/google-login.ts`, `account-bewaren.tsx`)

Fase 2 van het introplan. **Native** (Google Sign-In), dus versie 1.5.0 + EAS-build; een OTA bereikt 1.4.4 niet.

- **"Get started" in de intro maakt een anoniem account** (`startAlsGast` → `signInAnonymously`), op de
  achtergrond. Mislukt dat (offline, CAPTCHA), dan loopt de intro zonder sessie en eindigt hij zoals in 1.4.5.
  `isGast(user)` = `user.is_anonymous`.
- **De poort laat een gast op de auth-schermen staan** (de intro loopt als gast, en via "inloggen" kan hij
  overstappen); alleen een *echt* account wordt van `login`/`signup`/`intro` weggestuurd. Een gast met
  `gezien` onwaar buiten de intro gaat terug naar `/intro`.
- **Bewaren = hetzelfde id.** Google: `linkIdentity({ provider: 'google', token })`; e-mail: één
  `updateUser({ email, password, data: { username } })` (Supabase weigert een wachtwoord op een gast zonder
  e-mail in dezelfde aanroep). Alles blijft staan, ook RevenueCat (`appUserID` = dit id). Bestaat het
  Google-account al (`identity_already_exists`), dan wordt het gewoon inloggen met hetzelfde token.
- **Een gast telt in `bereidToestelVoorGebruiker` als "nog niemand"** (AsyncStorage `laatste-gebruiker-gast`):
  inloggen op een bestaand account vanuit een gast neemt de voortgang mee in plaats van te wissen. De
  in-flight-cache sleutelt ook op `isGast`, anders blijft de gastvlag na het koppelen staan.
- **`/account-bewaren` is bewust geen auth-route**: zo navigeert alleen het scherm zelf na het koppelen
  (intro → `/intro-pro`, Instellingen → terug). `signup.tsx` koppelt ook als er een gast is.
- **Instellingen voor een gast**: regel "Guest account" → `/account-bewaren`; geen e-mail-, wachtwoord- of
  uitlogregel (uitloggen maakt een gast voorgoed onbereikbaar). AdMob-toestemming wacht tot de intro gezien is.
- **Google**: `@react-native-google-signin/google-signin` **16.1.5**, de "Original" API (geen nonce in het
  token, dus de nonce-controle in Supabase kan aan blijven), `webClientId` = `GOOGLE_WEB_CLIENT_ID` in
  `app-info.ts`. **Geen config-plugin**: zonder opties eist die `google-services.json`. Na het token meteen
  `GoogleSignin.signOut()`, zodat de volgende tik weer de accountkiezer toont. `DEVELOPER_ERROR` = de SHA-1
  van deze build staat niet bij een Android-client (lokale debugbuilds!). Op web en in oude dev-clients
  rendert `GoogleKnop` niets.
- **Trechter**: `meetIntroStap()` (`lib/intro-meting.ts`) schrijft per getoonde stap een rij in
  `public.intro_stappen` (per `installatieId` uit `onboarding-store`, insert-only, ook voor `anon`); de afloop
  van de accountstap is stap 100–103. Het beheerbord toont hem via `beheer_intro_trechter()`.
- **`supabase/gast-accounts-migratie.sql` moet gedraaid zijn vóór 1.5.0 live gaat**: zonder die migratie
  post de Discord-trigger bij elke gast "nieuw account" en tellen gasten mee als lezer. Hij meldt nu bij het
  *bewaren* (update `is_anonymous` true → false), en `beheer_statistieken`/`beheer_inzichten` slaan gasten
  over (aparte teller `gasten`).
- Nog niet: CAPTCHA (Turnstile) voor anonieme sign-ins; opruimen van verlaten gastaccounts.

### Verplichte gebruikersnaam (`/kies-naam`, 2026-12-03, OTA)

- Elke lezer heeft een naam (gast, Apple, Google, e-mail). `AuthPoort` stuurt een sessie zonder naam naar
  `/kies-naam` (`heeftGebruikersnaam` in `useAuth.ts`: `profiles.username` of `user_metadata.username`). Geen skip.
- Gasten in de intro (of op een auth-scherm) worden met rust gelaten: de intro-stap "profiel" vraagt de naam al.
  Een echt account zonder geladen `profiles`-rij (offline) telt als "heeft naam", anders zou het scherm ten onrechte opduiken.
- Validatie: 3-20 tekens, letters/cijfers/underscore (`controleerKeuzenaam`); `wijzigGebruikersnaam(naam, true)` is de strenge variant. Instellingen blijft de losse variant (max 30).
- Discord: `supabase/nieuwe-lezer-melding-migratie-4.sql` meldt pas zodra `username` gezet is (trigger `nieuwe_lezer_na_naam`). De eigenaar draait hem zelf. Ronde 5 (`nieuwe-lezer-melding-migratie-5.sql`, 2026-12-08) telt ook de naam van Apple/Google (`full_name`/`name`), want dan verschijnt `/kies-naam` nooit.
