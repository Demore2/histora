# EAS Update, release, store-assets

> Uit de root-CLAUDE.md gehaald op 2026-12-02 (regels 1475-1552), tekst ongewijzigd.

### EAS Update (`expo-updates`, since 1.4.4)

**New stories and JS-only fixes go live without a Play build**: `npm run update:production -- "Napoleon"`
publishes the JS bundle plus changed assets to the `production` channel. Phones download it on the next
launch (`checkAutomatically: ON_LOAD`, `fallbackToCacheTimeout: 0`, so never a blocking wait) and run
it from the launch after that.

- **`runtimeVersion` is `appVersion`.** An update only reaches builds with exactly the same
  `expo.version`. So: a native change (new package, icon, permission, plugin) = bump the version **and**
  build; content and JS = keep the version and `update:production`. Never publish an update after
  bumping the version without building, or it reaches nobody.
- **The scripts pass an explicit `--platform`, and never `all`.** `update:production` runs
  `scripts/update-production.mjs`, which publishes Android and then iOS as two separate `eas update` runs (iOS
  1.5.1 build 7 went live on 2026-12-02); `update:production:android` and `update:production:ios` publish to one
  platform. `--platform all` (or no `--platform`) makes EAS export web too, and that fails on
  `react-native-google-mobile-ads` (native-only; fixed 2026-12-03). There is no web app to update. Android and iOS
  end up as two update groups; if iOS fails after Android succeeded, run `update:production:ios -- "<msg>"`.
- **iOS OTA check (2026-12-02):** channel `production` (set in `eas.json`, profile `production`), runtime `1.5.1`
  on both platforms (policy `appVersion`, `app.json` version 1.5.1). `app.config.js` only strips Firebase plugins
  (native build config), not `updates`/`runtimeVersion`, so iOS builds receive updates. Before the first iOS OTA,
  check with `npm run eas -- channel:view production` and `git diff <build-commit>..HEAD -- src app.json assets`
  that the JS differs from what the store build contains (iOS build 7 = commit e66f097, 2026-11-23).
  Real users get an iOS OTA, so a native change (new package/plugin) still needs a version bump + build first.
- **Builds with an older version (≤ 1.4.3, no `expo-updates`) never get updates.** They update through
  Play as before.
- `eas.json` sets `channel` per build profile (`production`, `preview`); `--environment production`
  makes the update use the EAS env vars, same as the build, not `.env.local`.
- Supabase-side story parts (quiz questions, `story_catalog`) are already live without either.
- Expo free plan: 1,000 update MAU/month (users above that simply keep the Play version), and
  **15 Android builds/month** — the reason to prefer updates.

### Release & store assets (`eas.json`, `store/`, LAUNCH-PLAN.md A3/A6)

`docs/` holds what gets *published* (the privacy policy); **`store/` holds what gets *uploaded* to
the Play Console** — `listing.md` (all copy plus the answer to every Console field), `README.md`
(the steps that need an Expo login or the Console), `feature-graphic.html` and `assets/`.

- **`eas.json`**: `production` builds an AAB, `preview` an installable APK. `cli.appVersionSource`
  is **`"remote"`**, so EAS owns the versionCode — the counter lives on the server and
  `autoIncrement` bumps it per production build (it stood at **6** after the first AAB).
  **`android.versionCode` is deliberately absent from `app.json`**: eas-cli ignores it under a
  remote source and says so on every build, and a stale number there reads like the truth when it
  isn't. Local `expo run:android` builds fall back to 1, which is fine — they never reach Play.
  Ask EAS for the real number with `npm run eas -- build:version:get --platform android`. Both
  submit profiles are `releaseStatus: "draft"` so an upload never rolls out by itself.
- **`eas-cli` is deliberately *not* a dependency.** It used to sit in `devDependencies`; that broke
  every cloud build. EAS runs `npm ci --include=dev` with **npm 10**, which wants
  `node_modules/eas-cli/node_modules/typescript@5.9.3` for `@expo/require-utils`' optional peer,
  while local **npm 11** leaves it out of the lockfile — so `npm ci` passed here and failed there,
  every time, in the first two seconds. The `build:android:*` / `submit:android*` scripts go
  through `npm run eas --` (`npx eas-cli@^27.3.0`; was 21, which fails the Apple login with "iTunes service key is empty"), so nothing about the workflow changed. **Don't
  add it back**, and if you ever change dependencies, sanity-check with
  `npx npm@10 ci --include=dev --dry-run`, not just the local npm.
- **The Supabase keys live on EAS, not in the build.** `.env.local` is ignored, so a cloud build
  has no `EXPO_PUBLIC_SUPABASE_*` and `src/lib/supabase.ts` throws at import — the app would crash
  on its first frame with no clue why. Both values are EAS **project environment variables**
  (plain text, in `development`/`preview`/`production`; the publishable key ships in the bundle
  anyway). Each profile in `eas.json` names its `environment` explicitly. Check with
  `npm run eas -- env:list production`; a new EXPO_PUBLIC_ variable has to be added there too.
- **`.easignore` exists and it *replaces* every `.gitignore`** ("if .easignore exists, .gitignore
  files are not used" — `eas-cli/build/vcs/local.js`), so it is a superset and a rule you add only
  to `.gitignore` has no effect on what gets uploaded. It exists because `.claude/skills/` holds
  symlinks into the ignored `.agents/`, and Windows refuses to copy a symlink without developer
  mode: the upload died on `EPERM: operation not permitted, symlink`.
- `eas config` refuses to run without a logged-in account, so eas.json is validated offline against
  `@expo/eas-json` from `node_modules` instead — same parser eas-cli uses. That only worked while
  eas-cli was installed; use `npm run eas -- config` now that you are logged in.
- **The feature graphic has a source file.** `store/feature-graphic.html` is rendered to PNG by
  `npm run generate:store-assets` (headless Chrome). Edit the HTML, re-run the script, never touch
  the PNG. Play **rejects a feature graphic with an alpha channel**, so the script flattens the
  browser's RGBA output to colour type 2; the 512×512 icon keeps its (fully opaque) alpha because
  Play wants a 32-bit PNG there.
- **Since 1.3 the phone screenshots are a template too**: `store/screenshots.html` (six slides, the fox from
  `assets/images/vos/` next to a phone) → `npm run generate:store-screenshots` →
  `store/assets/screenshots-1.3/`. The screens inside are real captures in `store/screenshots-bron/`
  at the emulator's **native 1080×2400** — don't `wm size` the emulator for these: the letterboxed
  display changes the launcher grid, so the widget renders at a size no phone uses. Hide the dev
  client's Tools button (dev menu → "Tools button") and dismiss LogBox first.
- **Phone screenshots must be 9:16 or 16:9.** The Pixel_8 emulator is 1080×2400 (9:20), so capture
  with `adb shell wm size 1080x1920` and `wm size reset` afterwards. `adb exec-out screencap -p >
  file` **corrupts the PNG in PowerShell 5.1** (BOM + text encoding) — use `adb shell screencap -p
  /sdcard/x.png` followed by `adb pull`.
- `npm run check:listing` counts the copy in `listing.md` against Play's 30/80/4000 limits and
  rewrites the `(n/limit)` lines; `-- --check` is the dry run.
- Anything claimed in the listing copy must be checked against the content first — the
  "every chapter opens with an illustrated scene" line is backed by 152 `afbeelding` blocks, not by
  assumption.

### Maximaal 1000 bestanden per EAS-update (2026-12-08)

De server weigert een update met meer dan 1000 bestanden (beelden + lettertypes + de bundel zelf), ook al noemt de CLI 2000. Stand op 8 december 2026: Android 983 + 1, iOS 979 + 1, dus ruimte voor ongeveer 3 events (5 scenes; een omslag die een exacte kopie van een scene is telt niet mee).
**Asset selection (voorbereid voor 1.5.4, slapend tot de versie 1.5.4 is).** Expo kent `updates.assetPatternsToBeBundled` (SDK 57: onder `updates`, niet meer onder `extra.updates`): alleen assets die aan het patroon voldoen gaan in de update; de rest wordt als "embedded" gezien en uit `metadata.json` gelaten, en telt dus niet mee voor de 1000. Zonder patroon gaat alles mee. De app leest embedded assets uit de `app.manifest` van de build (`DatabaseLauncher.embeddedAssetFileMap`), dus elke update op die build vindt ze daar. Wat dus **niet** in de build zit en ook niet in het patroon staat, ontbreekt op de telefoon.
- `assets-in-build.json` = md5's van de assets die de build van `versie` op beide platforms insluit, uit een volledige export. `app.config.js` (via `assets-baseline.js`) stuurt alles mee wat daar niet op staat: nieuwe verhalen en vervangen plaatjes gaan vanzelf mee. Hoort de lijst niet bij `expo.version`, dan gaat alles mee. Schrijf de lijst **nooit opnieuw na de build** (het script weigert dat), anders missen gebruikers de plaatjes van daarna.
- Patronen zijn exacte paden: globs werken op Windows niet. Assets uit een ander npm-pakket dan `@expo/vector-icons` en `@expo-google-fonts` gaan niet vanzelf mee; `assets:verify` vangt dat.
- **Build-stappen:** versie ophogen, `npm run baseline:assets` (schrijft de lijst voor de nieuwe versie), bouwen. Daarna, bij elke OTA, vóór publiceren: `npx expo export --platform android --platform ios --output-dir <tempmap buiten de repo> --dump-assetmap`, tel de bestanden in `metadata.json` (moet ruim onder 1000), en draai per platform `npx expo-updates assets:verify . -a <tempmap>/assetmap.json -e <tempmap>/metadata.json -b <app.manifest van de build> -p android|ios`. De `app.manifest` zit in de gebouwde app (apk/aab: `assets/app.manifest`; ipa: `app.manifest` in de app-bundle, naast `app.bundle`); pak hem uit het artefact van EAS Build. Staat er "All resolved assets found", dan mist er niets.
- **1.5.3-gebruikers:** hun build bevat de plaatjes van commit 0ff403a; ~344 plaatjes (events) kwamen er later via OTA bij. Runtime is `appVersion`, dus een update van deze code bereikt hen alleen zolang `expo.version` 1.5.3 is, en dan is er geen patroon (alles mee). Spoed-OTA voor 1.5.3: houd `expo.version` op 1.5.3. Pas na het ophogen naar 1.5.4 bereikt een update 1.5.3 niet meer.
- Het ophogen van `expo.version` verandert de runtime; zie hierboven: bump en build horen bij elkaar.
- **Afhankelijkheden (8 dec 2026):** `npm audit fix` + `npx expo install --fix` hebben de hele SDK-57-lijn omhooggezet (expo 57.0.34, react-native 0.86.3, expo-router, expo-updates, reanimated, screens, worklets e.d., allemaal native modules). JS uit die lijst past niet bij de native kant van 1.5.3. **Publiceer dus geen OTA voor 1.5.3 vanuit een boom met deze package.json/lock**: gebruik een tak vanaf de laatste 1.5.3-commit (met `npm ci`), of rol deze twee bestanden terug tot de 1.5.4-build. `scripts/ota-check.mjs` houdt zo'n OTA tegen bij alle `update:production`-scripts.

Importeer iconen daarom per set (`import Ionicons from '@expo/vector-icons/Ionicons'`), nooit uit `'@expo/vector-icons'` zelf: dat sleept 17 ongebruikte lettertypes mee.
