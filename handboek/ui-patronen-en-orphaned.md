# Herbruikbare UI-patronen en orphaned code

> Uit de root-CLAUDE.md gehaald op 2026-12-02 (regels 2065-2128), tekst ongewijzigd.

### Reusable interaction patterns

- `animated-pressable.tsx` (`AnimatedPressable`): `Pressable` that springs inward on touch and
  fires `haptics.tik()`. Use it where a touch leads to a reward or navigation (chapter tile,
  reader footer, character circle) — not on every button, or the feedback becomes noise. Pass
  `haptisch={false}` when the handler already fires a heavier haptic. `disabled` keeps locked
  items completely inert (no scale, no haptic), which is why `character-grid` and the chapter
  tiles use `disabled` rather than an `if` inside `onPress`.
- `hoofdstuk-tegel.tsx` (`HoofdstukTegel`): one tile on the chapters screen. Lives outside
  `chapters.tsx` because each tile needs its own shared values and hooks can't go in a `.map()`.
  Staggered `FadeInDown` entry, spring pop on a real not-completed→completed transition (guarded
  by a `wasVoltooid` shared value, otherwise the whole grid bounces every time you open a
  half-finished story), animated opacity on unlock, and a delayed pulse on the `isVolgende`
  tile — the first unlocked-but-unfinished chapter. That pulse is deliberately mount-driven:
  navigation here is `router.push`, so the screen remounts and a "locked → unlocked" state
  transition would almost never be seen.
- `horizontale-rij.tsx` (`HorizontaleRij`): horizontal `FlatList` wrapper with optional edge
  arrows (only >768px wide, hidden at scroll start/end, one-item-width step).
- `tijdperk-rij.tsx` (`TijdperkRij`): one full-width Home section per active era — title +
  `korteBeschrijving` + a `HorizontaleRij` of that era's `VerhaalCarouselKaart`s, with a single
  "Discover more" link to `tijdperk/[id]` at the section bottom. Home renders one per
  `getActieveTijdperken()` entry in `nummer` order.

**UI principles:** prefer minimalist, elegant button placement over full-width bars. Section-level
CTAs go at the section bottom, not on every card. Character interactions use circles with visual
feedback (checkmarks). The chapters screen has no header bar — just an absolutely-positioned
"Home" button (chevron-back + text) top-left.

## Orphaned code

Present, still compiles, referenced by no live screen. Not deleted because `rm` is blocked — don't
delete it, and don't wire it back up without reading why it was dropped.

| Path | Dropped in |
|---|---|
| `(tabs)/kaart.tsx`, `components/world-map.tsx`, `constants/map-data.ts`, `scripts/generate-map-data.mjs` | R1 — Kaart tab / Regio+Continent removed from UX |
| `(tabs)/ontdek.tsx` (redirects to `/`) | superseded by `(tabs)/index.tsx` |
| `app/regio/[id].tsx` | R2 — no live screen routes to it |
| `components/continent-map.tsx`, `app/continent/[continentId].tsx` | superseded by the old WorldMap flow |
| `components/flag.tsx` | R2 — only consumers are orphaned |
| `components/tijdperk-kaart.tsx`, `components/tijdperken-carousel.tsx` | superseded by `tijdperk-rij.tsx` (R4) |
| `components/tijdperk-rij.tsx` | 1.4.2 — Home toont één `TijdperkTegel` per tijdperk; de verhalen staan op de routekaart |
| `components/prestatie-raster.tsx` | mijlpalen alleen nog op Voortgang (`achievements-grid.tsx`) |
| `VasteMeldingRegel` in `components/notification-preferences.tsx` | streak-/mijlpaalregels uit Instellingen gehaald |
| `components/ad-modal.tsx` | v1.2 — replaced by the AdMob interstitial (`toonInterstitial`) |
| `components/interactieve-sectie.tsx` | 2026-10-22 — vragen verhuisd naar het verplichte paneel `hoofdstuk-vragen.tsx` |
| `components/story-poll.tsx`, `components/story-choice.tsx`, `components/interactie-stem.tsx` | 1.4 — het vragenpaneel toont alleen nog quizvragen (peilingen/keuzepunten blijven in de database voor oudere app-versies) |
| `components/placeholder-screen.tsx` | Voortgang/Profiel are fully built |
| `components/hoofdstuk-tegel.tsx` | 1.4.3 — het hoofdstukkenoverzicht is een routekaart (`RoutePad`) |
| `components/recommended-story-card.tsx` | 1.4.2 — Home toont de reiskaart (`reis-kaart.tsx`); zie de waarschuwing bij "Aanbevelingen" |
| `components/profile-card-collection.tsx` | superseded by `profile-character-collection.tsx` (kaarten i.p.v. cirkelraster) |
| `components/era-progress-bars.tsx` | 1.4.5 — Progress tab removed; the era tiles on Explore show the same |
| `components/progress-stats-header.tsx` | 1.3 — Voortgang toont `streak-kaart.tsx` (de vos); de tellers staan op Profiel |
| `verhaal/[id]/quiz.tsx`, `verhaal/[id]/chapter-quiz.tsx` | quizzes removed; now tombstone screens |
| `profiel/analytics.tsx` | dev analytics dashboard removed; now a tombstone screen |
| `app/land/[landId]/**`, `components/story-card.tsx`, `components/tijdperk-section.tsx`, `constants/stub-data.ts` | pre-Regio/Tijdperk content model; last three are empty stubs |

`getVerhalenByRegio()` in `content/verhalen/index.ts` always returns `[]` — `Verhaal.regioIds` was
removed in R3. It survives only so the orphaned files above still compile; don't try to make it
filter again without reintroducing a region-to-story mapping first.

`constants/continenten.ts` / `constants/regios.ts` still hold the old country data, read only by
orphaned code.
