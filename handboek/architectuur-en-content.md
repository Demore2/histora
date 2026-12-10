# Architectuur, datamodel, contentbestanden, een verhaal toevoegen

> Uit de root-CLAUDE.md gehaald op 2026-12-02 (regels 174-331), tekst ongewijzigd.

## Architecture

Expo Router app (file-based routing under `src/app`, TypeScript, Zustand for state,
AsyncStorage for persistence). **Three bottom tabs since 1.4.5** (`src/app/(tabs)/`): index
("Home": `StreakKaart` on top — a bar in the phase colour with the widget's flame (paths shared via
`constants/vlam.ts`), the number and the week, then Phoxy in the phase pose with a speech bubble —
journey card, pick-up tile, the "Test your history skills!" card), explore ("Explore": **one**
`NieuwVerhaalKaart` for the newest unread story of the week, then one `TijdperkTegel` per era
showing a percentage) and profiel ("Profile": the crowns `KroontjesBlok` right under the counters,
and the badges `AchievementsGrid`). **Progress is no
longer a tab** — `(tabs)/voortgang.tsx` redirects to `/profiel`, `EraProgressBars` is orphaned.
**The trivia is a stack screen, `src/app/trivia.tsx`**, reachable only from the Home card (and the
crowns block); solo mode is gone, you always play **vs Phoxy** (the code still says `robot`/`duel`;
`trivia-store` v1 migrates a stored `modus: 'solo'`). The `ontdek`, `kaart`, `winkel` and
`voortgang` routes are still registered in `(tabs)/_layout.tsx` with `href: null`.

Stack screens outside the tab group (`collectie/[id]`, `tijdperk/[id]`, `verhaal/[id]/*`,
`profiel/settings`, `profiel/upload-avatar`) share a custom `AppHeader` (`src/app/_layout.tsx`) but
usually hide its title (`options={{ title: '' }}`) in favour of their own coloured header block, so
the back chevron still comes from `AppHeader`. The two `profiel/*` screens are the exception: they
set a translated `title` from inside the screen with `<Stack.Screen options={{ title }} />`.

**`src/app/verhaal/[id].tsx` is a redirect, not a screen** — it marks the story as seen and
`router.replace`s to `/verhaal/[id]/chapters`. The real screens are `verhaal/[id]/chapters.tsx`
(chapter grid) and `verhaal/[id]/reader.tsx` (chapter reader).

### Data model (`src/constants/types.ts`)

`Tijdperk` (era) is the only structural grouping the live UX uses. `Continent`/`Regio` still exist
as types and data but are read only by orphaned code.

`Tijdperk` has `actief: boolean` — only eras with content show a row on Home
(`getActieveTijdperken()` in `src/constants/tijdperken.ts`). All six are currently `true`.

`Verhaal` is the figure or event itself:
- `soort: 'persoon' | 'gebeurtenis'`, `personage: { naam }`, `jaar`, `periodeLabel`, `themas`,
  `leestijdMinuten`
- `titel` / `ondertitel` / `teaser` (all `VertaaldVeld`)
- `afbeelding?` (portrait URL — **is** rendered, see "Images") with `portretKleur` as the
  solid-colour fallback
- `uitgelicht?` (Home hero eligibility), `volgorde?` (order within its era, used by
  `getUitgelichteVerhalenVoorTijdperk`)
- `tijdperkId` — a story belongs to exactly one era
- **`chapters: Chapter[]`** — this is where the content lives. `Verhaal` has no `blokken` field.

`Chapter` = `{ id: number; titel: VertaaldVeld; afbeelding?: ImageSourcePropType; blokken: Blok[] }`,
8 chapters per story by convention. `Chapter.afbeelding` **is** read — `HoofdstukTegel` draws it
behind the Roman numeral, but only once the chapter is unlocked (see "Images").

`Blok` is a tagged union of **`tekst` | `afbeelding` | `citaat` | `kop` | `weetje` |
`sleutelmoment`**, rendered by `src/components/blok-weergave.tsx`. The last three were added in
LAUNCH-PLAN.md B3 (subheading, "did you know" callout, year-in-the-margin). **Adding a variant
touches four places**: `types.ts`, a branch in `blok-weergave.tsx`, a `case` in
`scripts/validate-content.mjs` (its `default` errors on unknown types, deliberately), and
`telWoordenInBlok` in `src/content/leestijd.ts` if the block shows readable text — otherwise its
words silently vanish from the read time.

`{ type: 'afbeelding' }` carries **`bron: ImageSourcePropType`** (a bundled `require()`, not a
URL) plus `alt` and an optional `bijschrift`. `sleutelmoment` carries a plain `jaar: number`;
negative means BC, and the "753 BC" / "753 v.Chr." formatting lives in i18n (`blok.jaarLabel`),
not in the component.

**There is no `quiz` variant** — `verhaal/[id]/quiz.tsx` and `verhaal/[id]/chapter-quiz.tsx` are
"Quiz verwijderd" tombstone screens, and `scripts/validate-content.mjs` still carries a dead
`case 'quiz'` branch that nothing can trigger. Er is sinds "Interactief lezen" wél weer een quiz,
maar die is **geen `Blok` en geen scherm**: hij komt uit Supabase. Sinds 2026-10-22 staat hij niet
meer onder de blokken maar in een **verplicht paneel ná "Mark Complete"** (`hoofdstuk-vragen.tsx`), op
wens van de eigenaar. De oude route (een apart quizscherm) blijft een grafsteen; zie "Interactief lezen"
voor wat het paneel wél en níet blokkeert.

`Collectie` is a curated cross-cutting list of `verhaalIds`. **`src/content/collecties.ts`
currently exports an empty array**, so Home's "Storylines" row and `collectie/[id]` render nothing.

All user-visible text fields (`titel`, `naam`, `periode`, `korteBeschrijving`, `teaser`,
`ondertitel`, and every string inside `Blok`) are typed `VertaaldVeld = { en: string; nl?; fr?;
de? }`, not plain `string`. Resolve them with `v()` from `useVertaling()`, never by reading `.en`
or a language key directly — real content is still English-only, and `v()` is the fallback.

**Do not rename data-model identifiers** (`Verhaal`, `Tijdperk`, `Blok`, `Chapter`, `Collectie`,
…) — internal code stays Dutch by convention; only user-facing *strings* go through i18n.

### Content files & shim files

Real story content lives in **`src/content/verhalen/<tijdperk-id>/personen.ts`** (plus
`oudheid/gebeurtenissen.ts`), with a per-era `<tijdperk-id>/index.ts` barrel. **42 stories total**:
Oudheid has 12 (the timeline now starts with Tutankhamun, c. 1341 BC, not Rome), Middeleeuwen
10, Vroegmoderne tijd 11, the other three eras 3 each. The goal (owner, 2026-10-27) is **10 per
era**; see "Adding a story" below for the recipe.

**Portrait shape follows the era.** Oudheid portraits made since 2026-10-27 are 3:4; the
Middeleeuwen and Vroegmoderne portraits are **16:9**, full figure in the middle of a scene, like
the originals of those eras (owner: one style per era). For a new portrait in those eras use
`aspect_ratio: '16:9'` and keep the figure centred — the route circles crop to the middle.

The twentieth, **`ashoka-maurya`, was autogenerated and now lives in `oudheid/personen.ts`** like
the rest. It was moved out of `oudheid/gegenereerd.ts` on purpose, and the reason is written at
the top of every `gegenereerd.ts`: **a batch run rewrites those files in their entirety**, so a
story you edit by hand there loses the edit at the next `npm run generate:batch`. All six
`gegenereerd.ts` files are now empty arrays. Anything worth keeping goes to `personen.ts` first.

It still differs from the other nineteen in one way: **it is English-only** — every
`VertaaldVeld` has just an `en` key, so `v()` falls back to English in all four languages. Its
images are no longer a difference (see "Images"), and it does have the rich block types.

Two layers of shims sit on top, both artefacts of the no-delete rule. Node/TS resolve a file
before a same-named directory, so:

- `src/content/verhalen.ts` → one line, `export * from './verhalen/index'`
- `src/content/verhalen/<tijdperk-id>.ts` → one line, `export * from './<tijdperk-id>/index'`

**Editing `middeleeuwen.ts` edits a one-line re-export, not content.** Write content in
`middeleeuwen/personen.ts`. Import from `@/content/verhalen` as normal — it resolves through both
shims to `src/content/verhalen/index.ts`, which concatenates the eras and exposes
`getVerhaal`/`getVerhalenByTijdperk`.

`src/content/leestijd.ts` is the single source of truth for word counts and read time (250 wpm).
Both the chapter tiles (`chapters.tsx`) and `scripts/recalculate-read-times.mjs` use it, so
`Verhaal.leestijdMinuten` can never drift from the tiles again. It takes a `VeldResolver` argument
rather than reading `.en` itself — pass `v()` from `useVertaling()` in the app, `(veld) => veld.en`
in Node scripts. **After adding or editing chapter text, run `npm run content:read-times`.**

**The content files are CRLF.** A script that rewrites them (or inserts blocks) must detect and
reuse the file's line ending — writing `\n` into `oudheid/personen.ts` leaves a file with mixed
endings and a diff that touches every line you added. `oudheid/gebeurtenissen.ts` also puts a whole
chapter on one line while `personen.ts` spreads each block over several, so anything doing string
surgery has to handle both layouts.

`src/content/queries.ts` holds derived lookups (`getUitgelichtVerhaal`, `getNieuwToegevoegd`,
`getVolgendVerhaal`, `getTijdperkVoortgang`, `getUitgelichteVerhalenVoorTijdperk`, collection
queries) — add cross-cutting queries there rather than inline in screens.


### Adding a story (recipe, first used for `alexander-the-great`, 2026-10-27)

`CONTENT-SCHEMA.md` is **outdated** (it still describes `blokken` on `Verhaal` and placeholder images);
follow an existing story in `<era>/personen.ts` instead. Story text is English-only; only the quiz
questions are in four languages.

1. **Write the story** in `src/content/verhalen/<era>/personen.ts` (CRLF!) and add it to the era's
   array: 8 chapters, each opening with a `{ type: 'afbeelding' }` of its scene, plus `kop`,
   `weetje`, `sleutelmoment` and where well attested a `citaat`. `beginJaar` places it on the
   timeline automatically; **`toegevoegdOp` = the day it goes live** (drives the 7-day "New").
   Mark legend as legend, and check every date against Arrian/Plutarch-level sources.
2. **Images via Higgsfield**: model `gpt_image_2_5`, `quality: high`, `resolution: 1k` —
   **1.5 credits per image**, so **13.5 credits per story** (8 scenes at `16:9` + 1 portrait at
   `3:4`). Append the shared `STIJL` suffix from `scripts/generate-scene-images.mjs` to every
   scene prompt, so they match the existing series. Save as WebP (scenes q82, portrait q85) to
   `assets/images/scenes/<id>-<n>.webp` and `assets/images/characters/<id>.webp`, then add the
   `require()` lines to `SCENE_IMAGES` / `CHARACTER_IMAGES`.
3. `npx tsc --noEmit`, `npm run validate:content`, `npm run content:read-times`.
4. **Quiz**: `scripts/seed/quizvragen/<id>.json` with all 8 under `"nieuw"` (one per chapter, four
   options, answers spread over A–D, nl/fr/de in `vertalingen`, never the word "chapter" — then
   they also join the trivia wheel). Don't duplicate a question already in `scripts/seed/trivia`.
   **Fixed rule (owner, 2026-12-10): at least half of the questions for a new event are why / cause /
   consequence questions ("why did…", "what was the effect of…"), at most ~20% who-questions** (the
   rest "what"). Draw them from the chapter text, wrong options also from the text.
   `npm run generate:quizvragen -- --controleer --only <id>` writes the `.md`; then
   `npm run sync:verhaalcatalogus` **before** `npm run generate:quizvragen -- --apply --only <id>`.
5. **Test** in the emulator: journey card / roadmap position, "New" label, all 8 chapters with
   their quiz, the unlock modal.
6. Commit, push, `npm run update:production -- "<Name>"` — no Play build needed.
