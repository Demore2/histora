# Assets, icoon, merk (H en vos)

> Uit de root-CLAUDE.md gehaald op 2026-12-02 (regels 82-173), tekst ongewijzigd.

## Assets & Media

Image assets live in **`assets/images/`**. Use paths like `./assets/images/app-icon.png` (NOT
`./src/assets/logo/`). `app.json` references four of them: `app-icon.png` (`icon` + `ios.icon`),
`app-icon-adaptive.png` (Android adaptive foreground), `app-favicon.png` (web) and
`app-splash.png` (the `expo-splash-screen` plugin).

`assets/images/characters/*.webp` holds the 20 story portraits — one per story, no gaps; they
**are** wired up — see "Images" below.

Unreferenced by any code or config right now: `chronicles-logo.webp`, `icon.png`, `favicon.png`,
`splash-icon.png`, `logo.svg`, `android-icon-*.png`, `assets/expo.icon/**` and `assets/flags/*.svg`
(only consumer is orphaned `flag.tsx`).

### Brand mark (`assets/images/mascotte/`)

> **Sinds 1.2.1 zijn het app-icoon en het opstartbeeld de vos, niet meer de blauwe H.** De mascotte
> (rode vos, ronde bruine bril, sjaal in `#0EA5E9`) staat in `assets/images/vos/` — bronnen van
> Higgsfield in `vos/bron/`, transparante versies via `node scripts/prepare-mascot-images.mjs`, en
> het icoon + `app-splash.png` via `node scripts/derive-fox-icon.mjs` (daarna
> `npm run generate:store-assets`). Dat script vervangt stap 1-2 van de pijplijn hieronder voor het
> icoon: het gezicht loopt tot de randen, dus `derive-icon-variants.mjs` (dat een los merk op een
> egale achtergrond zoekt) past er niet op. `adaptiveIcon.backgroundColor` is nu de vachtkleur
> `#E4682B`. **Sinds 1.3.1 ook niet meer op** `login.tsx`/`signup.tsx` (de zwaaiende vos, 72 px) en het meldingsicoon (zie hieronder). Dat laatste moet
> een silhouet blijven, en een vossengezicht wordt in één tintkleur een vlek. Het verhaal
> hieronder over de H klopt nog voor die plekken.

**The logo is a hand-built SVG, not generated art.** `assets/images/mascotte/` holds the source —
a blue disc with a white **H** — plus a `preview.html` that shows every variant at real UI sizes,
and its own README with the full story. It replaced an open-book-with-an-H mark; per the no-delete
rule the `history-book*.svg` files stay put, but nothing imports them any more. The three that
matter:

- `histora-mark.svg` — the mark with its disc and a 15% halo ring, on transparent. This is the one
  the app imports (`splash-screen.tsx` at 96 px, `login.tsx` / `signup.tsx` at 40 px).
- `histora-mark-tile.svg` — white H on a full-bleed `#0EA5E9` tile, no disc. The **icon** source.
- `histora-mark-compact.svg` — a **ring** instead of a disc, plus the H. The notification-icon
  source; see below for why the disc cannot be used there.

Three things about the drawing are deliberate, and undoing any of them breaks a platform:

- **Fixed colours, not `currentColor`.** The book mark followed `theme.accent`; this one does not,
  because a brand mark is one colour in both themes and `#0EA5E9` carries on the beige `#F7F1E4`
  as well as on the dark brown `#1C1A16`. So the call sites pass no `color` prop.
- **The H is three `<rect>`s, not `<text>`.** `react-native-svg` resolves `font-family` against
  whatever the device has (`Arial, sans-serif` is Roboto on Android), so a text-based H renders at
  a different width per platform and the mark stops being one shape.
- **The depth is the halo, not an `feGaussianBlur`.** SVG filters are the least-supported corner of
  `react-native-svg`, and a glow that silently drops out on one platform is worse than none.

**Sinds 1.3.1 is het meldingsicoon de vos** (`assets/images/vos/vos-silhouet.svg`): een effen kop
met puntoren, wangpluimen en een spitse kin, de bril met een masker uitgesneden. Het script
neemt die als standaardbron; `node scripts/generate-notification-icon.mjs assets/images/mascotte/histora-mark-compact.svg`
zet de H-ring terug. Wat hieronder over de ring staat, geldt nog steeds als regel: een silhouet,
geen gevulde vorm met iets erin.

**The notification icon needs a ring, not the disc.** Android repaints every non-transparent pixel
of it in the tint colour, so a filled disc with a white H flattens into a plain white blob and takes
the H with it. `generate-notification-icon.mjs` therefore renders `histora-mark-compact.svg`, and
measures the result (nothing non-white, not more than 60% opaque) rather than assuming.

**Regenerating the icon** is a three-step pipeline, because `derive-icon-variants.mjs` takes a PNG:

1. `npm run generate:logo` — headless Chrome renders `histora-mark-tile.svg` to a 1024×1024 PNG in
   `assets/images/icon-candidates/`, **and** `histora-mark.svg` onto transparent as
   `assets/images/app-splash.png`. It is Chrome + `pngjs` like its two sibling scripts, deliberately
   not `sharp` — no native module for a job three scripts already do without one.
2. `node scripts/derive-icon-variants.mjs assets/images/icon-candidates/histora-mark-tile-1024.png`
   — writes `app-icon.png`, `app-icon-adaptive.png` and `app-favicon.png`, sampling the flat blue
   background from the corners.
3. `npm run generate:store-assets` — `store/assets/icon-512.png` is a 2× downscale of
   `app-icon.png`, and `store/feature-graphic.html` embeds `app-icon.png`, so both follow.

`app.json`'s `adaptiveIcon.backgroundColor` and the `expo-notifications` `color` were `#0EA5E9`
(both are the fox fur `#E4682B` now — the notification `color` is the tint Android paints the
silhouette in, so it has to follow the icon; 1.3.1 shipped the fox with the old blue); the
splash `backgroundColor` stays `#F7F1E4`, because the splash PNG is transparent so the plate behind
it matches the app's own background.

**Since 2026-10-28 the app accent is Phoxy orange** (owner): `accent` is `#C9541C` light /
`#EE7A3E` dark (was teal `#3B6E7D` / `#6FA8B8`) — one shade darker than the fur `#E4682B`, which only
reaches 2.95:1 as text on the beige. Everything that reads `theme.accent` followed; `statHoofdstuk`
is still the old teal.

`scripts/generate-app-icon.mjs` (the Replicate prompt that produced a much older icon) is dead
weight. Don't run it expecting the current mark.

**`currentColor` only resolves when the SVG is inlined.** The current mark has fixed colours so it
does not depend on this, but every rendering script still inlines the markup rather than using an
`<img src>` — keep it that way, because an img is an isolated document and a future `currentColor`
variant would come out black.
