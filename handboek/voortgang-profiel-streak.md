# Sync, leesvoortgang, Profiel/Instellingen, streak, widget

> Uit de root-CLAUDE.md gehaald op 2026-12-02 (regels 426-638), tekst ongewijzigd.

### Voortgang sync (R8.AUTH deel 3, R8.SYNC-B)

**Three stores mirror themselves into Supabase**, all following the same pattern:

| Store | Tabel | Vorm |
|---|---|---|
| `voortgang-store` | `public.voortgang` | één rij per gebruiker |
| `story-progress-store` | `public.story_progress` | **één rij per verhaal** (`unique (user_id, verhaal_id)`) |
| `character-unlock-store` | `public.character_unlocks` | één rij per gebruiker, collectie als `jsonb` |

Only the preference stores are still device-local — see "Known gaps".

- **The debounce lives in the store, the triggers live in a hook.** Every mutating action calls
  `plandeSync()` / `syncPlanner.plan()`, which pushes one shared 2-second timer forward, so eight
  chapters in a row cost one upsert. `useVoortgangSync()` in the root layout owns the cases where
  nothing changed but a push is still due: a session appears, NetInfo reports a reconnect, or the
  app returns to the foreground. It drives **all three** stores from one `SYNC_STORES` list — add a
  fourth store there, not as a fourth set of listeners. Mount it once, next to `useAuth()`.
- **The shared pieces live in `src/store/sync-hulp.ts`**: `SYNC_DEBOUNCE_MS`, `foutTekst`,
  `wachtOpHydratie(store)` and `maakSyncPlanner()`. They started as private helpers in
  `voortgang-store`; three copies of the hydration guard is three chances to forget one.
- **`story_progress` writes all stories in one `upsert(array, { onConflict: 'user_id,verhaal_id' })`**,
  not a loop of nineteen. A loop is nineteen round-trips and leaves a half-written server state if
  it aborts in the middle.
- **`character_unlocks.unlocked_characters` is `jsonb`, not `text[]`** — the store keeps
  `personageNaam` and `unlockedAt` next to the id, and an array of ids would drop both. It is read
  back through `leesServerOntgrendelingen()`, which filters malformed entries instead of throwing:
  `jsonb` has no shape Postgres enforces.
- **The new tables' columns are snake_case** (`verhaal_id`, `completed_chapters`), unlike
  `voortgang`'s folded-lowercase names. Same rule underneath — see the next bullet.
- **Column names are lowercase** (`bekekenids`, `gelezenids`, `completedstories`,
  `laatsteactiviteitdatum`). Postgres folded the camelCase identifiers when the table was created,
  and supabase-js quotes whatever you type, so `bekekenIds` is a "column does not exist" error.
  `streakstartdate` is a leftover from deel 1 and is **not** `laatsteActiviteitDatum` — nothing
  reads it.
- `voortgang` now has a **unique index on `user_id`**, so writes are one `upsert(…, { onConflict:
  'user_id' })`. Without it Postgres cannot do `on conflict` at all and two racing syncs leave two
  rows.
- **A different account on the same device starts clean (1.4.4, `bereidToestelVoorGebruiker` in
  `store/lokale-gegevens.ts`).** Logout leaves local progress on the device, and the merge below would
  then hand the previous reader's streak, chapters and characters to the next account that signs in
  here — and upload them. So before every `setUser` in `useAuth.ts`, the last signed-in user id
  (AsyncStorage `laatste-gebruiker-id`) is compared; a different id runs
  `wisLokaleGebruikersgegevens({ behoudAankondigingen: true })` first. Same account, or nobody before:
  nothing is wiped, so reading before creating an account still carries over. `behoudAankondigingen`
  keeps `prestatie-store`, otherwise the first measurement after the switch announces the new
  reader's existing milestones as new.
- **Login merges, it does not overwrite.** `voegServerVoortgangSamen` unions the three sets and
  keeps the streak with the most recent `laatsteActiviteitDatum`. The sets only ever grow, so a
  union can't lose anything — and it is what carries progress made *before* signing in into the
  account. Don't "simplify" it back into an assignment. The other two stores do the same:
  chapters are unioned per story, and a character that exists on both sides keeps the **earliest**
  `unlockedAt`. A story that exists only locally sets the dirty flag, so it still goes up.
- **Sync waits for `persist` to hydrate** (`wachtOpHydratie`). Pushing before AsyncStorage has been
  read uploads the empty initial state and wipes the server row.
- **The offline queue is one boolean**, `heeftOnverzondenWijzigingen`, persisted across restarts.
  A failed sync leaves it set and the next trigger retries; nothing is buffered, because the state
  only grows and the latest stand supersedes every older snapshot. `isSyncing` / `syncError` are
  kept *out* of storage by `partialize` — a persisted `isSyncing: true` would deadlock every future
  sync.
- `SyncIndicator` on Profiel renders the status of **all three stores together** — one store
  reporting "synced just now" while another sits offline is exactly the question the line exists to
  answer. `lastSyncTime` still comes from `voortgang-store`; the three pushes leave together, so one
  timestamp describes them all. Note the selectors are assigned to separate consts before being
  combined: `a() || b()` would skip a hook call and break the hook order.
  It shows amber "offline, will sync later" rather than red: nothing is lost and the retry is
  automatic.

`theme.ts` gained `gevaar` / `waarschuwing` / `succes` for form errors and the strength meter —
use those, not a hardcoded red.

### Reading progress & character unlocks

- `src/store/story-progress-store.ts` + `src/hooks/use-story-progress.ts`: per-chapter progress,
  Zustand + AsyncStorage, persists across restarts, and mirrors to Supabase since R8.SYNC-B (see
  "Voortgang sync"). Chapters unlock sequentially. Read time is derived from word count
  (words ÷ 250).
- `src/store/character-unlock-store.ts` + `src/components/character-unlock-modal.tsx`: finishing a
  story unlocks its `personage`; the modal announces it with a spring-in portrait, glow ring,
  radial pulse and a haptic. **Unlocking is an explicit action, not automatic** — completing the
  last chapter turns the reader footer into an "Unlock &lt;name&gt;" button, and
  `handleUnlockCharacter` is the only thing that calls `unlockCharacter` +
  `voortgangStore.markStoryCompleted`. The auto-unlock effect that used to pre-empt that button
  was removed in B4; the comment where it stood explains why.
- `src/components/character-grid.tsx`: the Profiel collection grid — 70px circles, 3 columns,
  unlocked = teal + checkmark (tappable, navigates to the story), locked = grey "?".
- `src/store/voortgang-store.ts` is the older story-level seen/streak store; still live and
  separate from `story-progress-store`.
- **`telVoltooideHoofdstukken(progress)`** in `story-progress-store.ts` is the only correct source
  for "chapters done". `voortgangStore.bekekenIds` counts *stories opened* — that mix-up was the
  B6 bug on Profiel.

### Profiel & Instellingen

Profiel is opgesplitst: **`(tabs)/profiel.tsx` gaat over voortgang, `profiel/settings.tsx` over
knoppen.** Thema, taal, de dagelijkse herinnering, de synchronisatiestatus, het privacybeleid en
uitloggen zijn verhuisd, niet nagebouwd — verwacht ze niet meer op Profiel zelf.

- **De schermen heten `src/app/profiel/settings.tsx` en `src/app/profiel/upload-avatar.tsx`, niet
  `(tabs)/profiel/…`.** Dat kan niet: `(tabs)/profiel.tsx` mag niet worden verwijderd (zie
  "File deletion") en zou dan samen met een `(tabs)/profiel/index.tsx` dezelfde route `/profiel`
  opeisen. Ze staan dus als stack-scherm naast de tabbladen, net als `verhaal/[id]`, en zijn in
  `src/app/_layout.tsx` geregistreerd (`upload-avatar` als `presentation: 'modal'`).
- **De mijlpalen staan niet meer op Profiel.** `PrestatieRaster` is eruit gehaald en daarmee
  orphaned; de veertien badges staan alleen nog op Voortgang (`achievements-grid.tsx`). Twee
  rasters van dezelfde veertien mijlpalen rekenden hun stand ook nog eens verschillend uit — het
  raster op Profiel las de ontgrendelingen, dat op Voortgang leidt ze af uit de vier tellers en
  loopt dus niet achter op een verse ontgrendeling — en een verschil tussen twee schermen leest
  als een fout in de app in plaats van als twee bronnen.
- Profiel bestaat uit vier componenten: `profile-header.tsx` (avatar, naam, streak),
  `profile-stats.tsx` (de drie tellers), `profile-character-collection.tsx` (kop + teller +
  horizontale rij `character-card.tsx` + aanmoedigingsregel) en `pro-access-banner.tsx`.
  `profile-card-collection.tsx` — het oude 70px-cirkelraster rond `CharacterGrid` — is daarmee
  **orphaned**; `character-grid.tsx` zelf wordt nog wel gebruikt door het avatarscherm.
- **Een vergrendelde `CharacterCard` verklapt niets**: naam, portret en teaser zijn de beloning
  voor het uitlezen, dus die verschijnen pas na het ontgrendelen. Zichtbaar blijven het tijdperk
  en `verhaal.portretKleur`, zodat de rij niet als grijze blokken leest. De volgorde is bewust de
  contentvolgorde en niet ontgrendeld-eerst — een rij die zichzelf herschikt laat je je eigen
  collectie steeds opnieuw zoeken.
- **`PRO_BANNER_ENABLED` (in `pro-access-banner.tsx`) staat op `false`** en is de enige
  schakelaar voor het hele Pro-aanbod: de banner, het `pro-paywall.tsx`-venster erachter én de
  regel "Your plan" in Instellingen, die zonder de vlag terugvalt op "Soon". Hij is uitgezet
  voor de Play-inzending en **blijft uit zolang Play Billing een stub is** — zelfde afweging als
  `ADS_ENABLED`: een reviewer die een prijs ziet zonder werkende aankoop wijst af. De paywall zelf
  liegt niet (geen "100+ stories" — het aantal komt uit `verhalen.length`, geen proefperiode die
  niet bestaat, en een voorbehoud onder de prijzen), maar eerlijk is niet hetzelfde als toegestaan.
- **Het spreekwolkje op Profiel opent `feedback-modal.tsx`, geen mailto.** Het bericht gaat als rij
  naar `public.feedback` in Supabase (kolommen `soort` `'bug' | 'idee'`, `bericht`, `app_versie`,
  `platform`; RLS staat alleen insert/select op je eigen rijen toe, geen update/delete). Dus geen
  gesimuleerde `setTimeout`-bevestiging: "verzonden" betekent hier verzonden, en mislukt het, dan
  blíjft de getypte tekst staan. Bewust géén offline wachtrij zoals bij de voortgangssync — dit is
  een losse mededeling en geen groeiende toestand. "Contact support" in Instellingen blijft wél een
  mailto: dat is een gesprek, dit is een melding.
- **"Reset reading progress"** (Account-sectie, 1.4.3, `store/voortgang-wissen.ts`) wist de gelezen
  hoofdstukken, geopende/uitgelezen verhalen en ontgrendelde personages; streak, Dukaten, bevriezers,
  Pro, kroontjes en mijlpaaldata blijven. **Eerst de server (drie `update`s, geen `delete` — er is
  geen delete-policy), pas daarna het toestel, en bij een fout niets**: de voortgang verenigt bij elke
  koude start lokaal met server, dus alleen lokaal wissen komt bij de volgende start terug. Bekend
  gat: een tweede toestel met oude lokale voortgang zet die terug; daarom belooft de tekst niet
  "op al je apparaten". Herlezen levert geen tweede keer Dukaten op (het kasboek kent de sleutels).
- `settings-section.tsx` levert `SettingsSectie` + `SettingsItem`. De sectie zet zelf de
  scheidingslijnen tussen zijn kinderen (`Children.toArray`), dus een voorwaardelijk verborgen
  regel laat geen lijn achter. Een `SettingsItem` zonder `onPress` is informatie en krijgt geen
  chevron; `rechts` vervangt de chevron door bijvoorbeeld een `Switch`.
- `SettingsSectie` heeft sinds de e-mailvoorkeuren een optionele `voet`: een kleine regel *onder*
  de kaart, voor uitleg die bij de hele sectie hoort in plaats van bij één regel.
- **Wat nog niet bestaat draagt een "Soon"-badge en zegt dat ook** (`nogNiet()` → `meld()`) in
  plaats van stilletjes niets te doen. Wachtwoord wijzigen en het app-icoon zijn zulke regels;
  de e-mailvoorkeuren en het abonnement zijn dat sinds deze fase niet meer. Links die er wél zijn
  hangen aan een placeholder-vlag —
  `privacyBeleidIsGepubliceerd`, plus `APP_IS_GEPUBLICEERD`, `supportEmailIsIngesteld` en
  `voorwaardenZijnGepubliceerd` in het nieuwe **`src/constants/app-info.ts`**. Zolang die `false`
  zijn wordt de link niet geopend maar als "binnenkort" getoond, zodat een release nooit een dode
  link bevat. `APP_VERSIE` komt uit `expo-constants`, niet uit een tweede keer overgetypt getal.
- **De avatar (`src/store/profile-store.ts`) heeft twee soorten**: `{ soort: 'personage' }`
  verwijst naar een verhaal-id (bytes zitten in de bundel, overleeft alles) en
  `{ soort: 'foto' }` is een `expo-image-picker`-URI op dít toestel. Een verdwenen fotobestand
  valt in `profile-header.tsx` via `onError` terug op het standaardicoon zónder de keuze te
  wissen. Resolven doe je met `avatarBron(avatar)`, niet met een eigen `if`.
- **`expo-image-picker` is nieuw en native**: na het pullen van deze wijziging is een JS-reload
  niet genoeg, de dev client moet opnieuw gebouwd worden. Het plugin-blok in `app.json` blokkeert
  `CAMERA` en `RECORD_AUDIO` (we openen alleen de galerij) — zie `docs/README.md` voor de
  permissietabel.

### Streak (`voortgang-store.ts`, `use-streak.ts`, LAUNCH-PLAN.md B6)

Three rules, all of them the fix for a real bug:

- **Only a finished chapter counts.** `registreerLeesactiviteit()` is called from
  `handleCompleteChapter` in the reader. `markeerAlsBekeken` (opening a story) deliberately does
  *not* touch the streak — you could otherwise build one without reading a word.
- **Dates are local, never UTC.** `datumSleutel()` uses `getFullYear/getMonth/getDate`;
  `toISOString().slice(0,10)` made "tomorrow" start at 22:00 in UTC+2.
- **A streak expires by the passage of time, not by a state change**, so the stored `streakDagen`
  is not what you render. **Read it through `useStreak()`**, which runs `berekenHuidigeStreak()`
  (alive only if the last read day was today or yesterday) and re-evaluates on every return to the
  foreground. A streak of 0 is an empty state, not a "0": Home hides the flame badge and Voortgang
  shows `streakLeeg`.

The store is `persist` **version 1**; the `migrate` clears the phantom `streakDagen: 1` that v0
seeded for users who never read anything.

### Streak-widget (`src/widget/`, `use-streak-widget.ts`, 1.3)

Een homescreen-widget met de streak en de vos (`react-native-android-widget`, **exact 0.22.1** —
de versies erna waren bij het installeren een of twee dagen oud). Android-only, **native** (rebuild).

- **`index.js` is nu het startpunt** (`main` in package.json, was `expo-router/entry`). Daar wordt de
  headless task geregistreerd, want Android start die ook als de app dicht is en dan wordt geen
  enkel scherm gemonteerd. Achter een `Platform`-controle met `require`: de bibliotheek gooit bij
  het importeren als de native module er niet is (`TurboModuleRegistry.getEnforcing`), dus op web.
  Om dezelfde reden laadt `vernieuw-widget.ts` hem lui, in de vorm van `lib/push.ts`.
- **`streak-fase.ts` is de logica en is zuiver.** De fases tellen af naar **middernacht** (dan
  verloopt een streak die gisteren gelezen is, zie `berekenHuidigeStreak`), niet naar 24 uur na de
  laatste lezing — anders toont de widget een skelet naast een app die nog een levende streak laat
  zien. Het skelet staat er alleen op de dag ná het verlopen; daarna de slapende vos.
- **Geen tekst in de plaatjes**: het getal en de zin komen uit i18n (`widget.zinnen`, getypeerd tegen
  `StreakFase`), dus één set plaatjes voor vier talen. De plaatjes zijn de 384-px-versies in
  `assets/images/vos/widget/` (`derive-fox-icon.mjs`) — RemoteViews hebben een geheugenplafond.
- **Eén widget, twee indelingen** op de breedte die de launcher meldt (≥ 230 dp: getal, zin en
  weekbalk links, vos rechts). De weekbalk is afgeleid: een streak is een aaneengesloten reeks die
  op `laatsteActiviteitDatum` eindigt.
- **Verversen**: Android elke 30 minuten (`updatePeriodMillis`, het minimum) plus
  `useStreakWidget()` in de root layout bij een streak- of taalwissel en als de app naar de
  achtergrond gaat — anders smeekt de vos nog een half uur na een afgerond hoofdstuk.
  `maakStreakWidget` wacht op de hydratie van de stores, want de headless task start koud.
- **Kleuren: `FASE_KLEUR` in `streak-fase.ts`**, gedeeld door de widget en `streak-kaart.tsx` op
  Voortgang. Sinds 1.4.1 gedempt (wens van de eigenaar: de felle Tailwind-tinten staken af tussen
  andere widgets). Niet terug naar `#22C55E`-achtige kleuren.
- Instellingen → Weergave → "Add the widget" (`requestPinWidget`); een launcher die dat niet kan
  krijgt uitleg in plaats van een knop die niets doet.
- Nog niet: de ijsblok-fase (`fase-8-ijs.png` ligt klaar) wacht op de streakbevriezingen.
