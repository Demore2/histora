# i18n, thema, motion & haptics

> Uit de root-CLAUDE.md gehaald op 2026-12-02 (regels 1193-1251), tekst ongewijzigd.

### i18n (`src/i18n/`, `src/hooks/use-vertaling.ts`)

Two independent translation concerns, both from `useVertaling()`:

- **UI strings** in `src/i18n/{en,nl,fr,de}.ts`. `en.ts` is the source of truth (`as const`) — add
  new keys there first. The other three are typed `DeepPartial<Vertalingen>` so they can
  under-translate without breaking the build, and `src/i18n/index.ts` (`diepeMerge`) merges each
  language over `en` at read time, so a missing key falls back to English, never a blank or a raw
  key. Parametrized/pluralized strings are **functions**, not template strings, so each language
  picks its own word order: `t(s => s.verhaal.minLeestijd)(n)`.
- **Content fields** (`VertaaldVeld`) resolve with `v(veld)`.

**The whole UI follows the chosen language — no exceptions** (owner, 2026-10-28). Until then the tab
names and the Home/Progress/Profile headings were English in every language on purpose; that rule is
gone, so `tabs`, `voortgang.titel` and `profiel.titel` are translated like everything else. nl/fr/de
should carry **every** key of `en.ts`: the `diepeMerge` fallback is a safety net, not a way to leave
something English. Three things that used to bypass i18n now go through it: Supabase auth errors
(`authFoutTekst` in `useAuth.ts` translates on `error.code`, never show `error.message`), the Android
channel names (`notificatie.kanalen`, re-set on every reschedule so they follow a language switch),
and the empty Home. **Deliberately still English**: the in-app legal texts
(`constants/juridische-teksten.ts`, one reviewed version is the one that counts — see the comment
there) and the story text itself (`VertaaldVeld` with only `en`).

Language preference is `src/store/taal-store.ts` (Zustand + AsyncStorage), seeded once from
`expo-localization` and then sticky.

### Theming (`src/constants/theme.ts`, `src/hooks/use-theme.ts`)

Flat beige design system, **light mode is the default** (not system-detected by default).
`Colors.light`/`Colors.dark` in `theme.ts` are the only place colours are defined; the dark
palette is a warm dark brown, not neutral black — keep it that way. Theme choice is
Licht/Donker/Systeem via `thema-store.ts`; `useEffectieveKleurenSchema()` resolves the actual
scheme (used by both `useTheme()` and the root layout's navigation `ThemeProvider`, so native
chrome and app content never disagree). Never read `useColorScheme()` directly in screens — always
go through `useTheme()`.

### Motion & haptics (`src/constants/motion.ts`, `src/constants/haptics.ts`, LAUNCH-PLAN.md B4)

`react-native-reanimated` (4.5.0) is in use since B4; `expo-haptics` was added there too.

- **`motion.ts` is to duration/springs what `theme.ts` is to colour** — the only place they're
  defined. `Motion.duration.{snel,normaal,traag}`, `Motion.spring.{zacht,stuiter,druk}`,
  `Motion.drukSchaal`, and `staggerVertraging(index)` (caps at `maxStaggerStappen` so a 15-block
  chapter doesn't take a second to finish entering). Don't hardcode a duration in a screen.
- **`haptics.ts` exposes intents, not APIs**: `haptics.tik()` / `.succes()` / `.ontgrendeld()`.
  On Android it routes to `performAndroidHapticsAsync` (system `HapticFeedbackConstants`, feels
  like the rest of the device) and on iOS to `impactAsync`/`notificationAsync`; on web it doesn't
  fire at all. Everything is fire-and-forget with a swallowed `catch` — a device without a
  vibrator must never break an interaction. **Note: `expo-haptics` merges the `VIBRATE`
  permission into the manifest**, so it shows up in the Play listing (normal permission, no
  runtime prompt, nothing to declare in Data Safety).
- **Always use `sharedValue.get()` / `.set()`, never `.value =`.** The `react-hooks/immutability`
  rule in eslint-plugin-react-hooks flags `.value =` as mutating something React considers
  immutable; `.get()`/`.set()` is both the current Reanimated API and the only lint-clean form.
- **`expo-haptics` is a native module**, so after pulling these changes a JS-only reload is not
  enough — the dev client needs a rebuild (`npx expo run:android`).
- Reanimated is unreliable on web (see LAUNCH-PLAN.md); verify motion work on the Android
  emulator, not in the browser.
