# App: commando's, Metro, lint, reactCompiler

> Uit de root-CLAUDE.md gehaald op 2026-12-02 (regels 5-81), tekst ongewijzigd.

## Commands

```bash
npm install                    # install dependencies
npx expo start                 # dev server (press w/a/i, or use one of the scripts below)
npm run web                    # dev server, web target
npm run android                # dev server, Android
npm run ios                    # dev server, iOS
npx tsc --noEmit               # type-check the whole project — run this after any change
npm run lint                   # expo lint
npm run validate:content       # structural check of src/content/verhalen/**, collecties.ts
npm run content:read-times     # rewrite Verhaal.leestijdMinuten from the real word count
npm run content:read-times -- --check   # same, dry run — exits 1 if any story is stale
npm run generate:map-data      # regenerate src/constants/map-data.ts (orphaned feature, see below)
npm run generate:images:r9     # Replicate portrait generation (R9, not wired into the app yet)
npm run generate:images:scenes # Replicate scene generation, one per chapter (all 20 stories)
npm run generate:batch         # orchestration-controller.mjs batch content/image runs
npm run generate:quizvragen    # één quizvraag per hoofdstuk, 4 talen (--controleer / --apply, zie "1.4")
npm run generate:logo          # histora-mark-tile PNG + app-splash.png (see "Brand mark")
npm run generate:store-assets  # store/assets/ icon-512.png + feature-graphic.png (see "Store assets")
npm run generate:notification-icon # assets/images/notification-icon.png (white-on-transparent, 96px)
npm run check:listing          # count store/listing.md copy against Play's limits (--check = dry run)
npm run check:push             # wat de push-kant nog mist (--check = exitcode 1)
npm run eas -- <cmd>           # eas-cli via npx (it is NOT a dependency — see "Release & store assets")
npm run build:android:preview  # EAS APK build for your own device (needs `npm run eas -- login` first)
npm run build:android:prod     # EAS AAB build for Play
npm run submit:android         # eas submit → internal testing track
npm run update:production -- "msg" # EAS Update: Android then iOS as separate runs (scripts/update-production.mjs); also :android and :ios
```

There is no test suite in this repo — don't invent test commands. `npx tsc --noEmit` is the
primary correctness check and should be run before considering a change done. **`npm run lint` is
clean and should stay that way** — it carried 7 errors + 1 warning for a long time and those are
fixed, so a non-zero exit now means your change, not the baseline. What was wrong is worth
knowing, because two of the four come back easily: `useRef(new Animated.Value(0)).current` reads
a ref during render (`react-hooks/refs`) and rebuilds the value every render — use
`useState(() => new Animated.Value(0))`; a `useState(false)` + `useEffect(() => setX(true))`
hydration flag trips `react-hooks/set-state-in-effect` — use `useSyncExternalStore`; a factory
returning an anonymous arrow component trips `react/display-name` — give the inner function a
name. When editing
content (`src/content/verhalen/**`, `collecties.ts`), also run `npm run validate:content` — see
`CONTENT-SCHEMA.md` for the schema/style rules it checks against.

**Content verification procedure** (after writing new stories):
1. `npx tsc --noEmit` (all types must pass)
2. `npm run validate:content` (all content must validate)
3. Start the dev server (`npm run web`)
4. Navigate to each new story → chapters overview lists all 8 chapters → open chapter 1 → read to
   the end → "Mark Complete" → next chapter tile unlocks → open it and repeat for at least one
   more chapter. Content is not "done" until chapter navigation is verified end-to-end.
   (There is no quiz step — quizzes were removed from the app; see "Data model".)

**Metro's file watcher does not fire on this project.** The repo lives on `G:`, and edits made
while `expo start` is running are not picked up — the dev server keeps serving the bundle it built
at startup, so you verify your change and see the *old* code. It looks exactly like your edit
didn't work. Restart with `npx expo start --web --clear` after every edit you want to see, and if
a result surprises you, confirm what is actually being served before believing it:

```bash
curl "http://localhost:8081/node_modules/expo-router/entry.bundle?platform=web&dev=true&hot=false&lazy=true&transform.routerRoot=src%2Fapp" | grep <something-you-just-wrote>
```

Also check the port: `expo start` silently falls back ("Port 8081 is being used by another
process… Skipping dev server" under `CI=1`), and a stale server from an earlier session will
answer on 8081 and serve a completely different build.

Web preview quirk: **`experiments.reactCompiler` in `app.json` is deliberately set to `false`.**
It was `true` originally, but it miscompiles custom hooks that return more than one plain
function value — `useVertaling()` returns `{ t, v, ... }` and calling `v(...)` threw
`TypeError: v is not a function` at runtime (TypeScript was clean; this only showed up in the
browser). Reproduce with `npx expo start --web --clear` before re-enabling it, and re-test the
hook-heavy screens (Ontdek, Voortgang) if you ever flip it back on.

**File deletion (`rm`, `Remove-Item`) is blocked by `.claude/settings.json`.** Superseded code is
therefore left in place rather than deleted, usually as a one-line re-export shim or a stub with a
comment. This convention is load-bearing — see "Shim files" and "Orphaned code" below.
