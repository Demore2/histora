# What if you were Hannibal?

Video 9 · fase: **live op Instagram, YouTube en TikTok sinds 23 december 2026, 16.00 uur** (gecontroleerd 16.05-16.15 uur). Gebouwd door Claude. Instagram-wachtrij `00803ba9`, YouTube `6AbYCKrNw88` (muziekclaim: niet te zien in Rusland), TikTok `7722059968878284054`.

- Video: [Exports/Hannibal-IG-v2.mp4](Exports/Hannibal-IG-v2.mp4) · 56,5 s · 1080 × 1920 · 30 fps · zonder stem
- Omslag: [omslag.png](omslag.png) · Teksten: [post.md](post.md) · Feiten en geluid: [Bronnen.md](Bronnen.md)

## Shots

| Tijd | Linksboven | Onderschrift |
| --- | --- | --- |
| 0-2,5 | Rome's worst nightmare, 218 BC | What if you were Hannibal? |
| 2,5-6,5 | age 9, Carthage | your father makes you swear to hate Rome |
| 6,5-9,5 | age 26, Spain | the army picks you |
| 9,5-12,5 | Rome's navy rules the sea | so you take the mountains |
| 12,5-16 | first a wide river, the Rhône | one elephant panics |
| 16-20 | the Alps, ~15 days | rocks above you, ice below you |
| 20-22,5 | your army, ~26,000 | you lose thousands to reach Italy |
| 22,5-26 | one eye goes blind | an infection. you keep marching |
| 26-29,5 | surrounded, 2,000 oxen | you set fire to their horns |
| 29,5-32 | that night you escape | Rome chases the cows |
| 32-34,5 | Rome sends ~80,000 men | their biggest army ever |
| 34,5-38,5 | you have ~50,000 | you let them push in, then close the trap |
| 38,5-41 | the dead, ~50,000 | you send home their gold rings |
| 41-44 | Rome, at the gates | but the walls hold |
| 44-47 | Zama, 202 BC | your own elephants turn. you lose |
| 47-49,5 | in exile, clay jars | you throw jars full of live snakes |
| 49,5-52,5 | age ~64 | Rome finds you. you take poison |
| 52,5-54 | your oath, kept | you never forgave Rome |
| 54-56,5 | donkere laag | Comment HISTORY and I'll send you his full story |

## Controle V2 (22 december 2026)
- Export: 1695 frames, h264 en AAC, -14,2 LUFS, piek -1,6 dBFS. `review.cjs`: geen meldingen, geen zwarte of bevroren stukken.
- Alle shots bekeken op stills; de val op het ijs en het zeegevecht beeld voor beeld.
- **Niet gedaan:** afgespeeld in beweging of beluisterd. Geluid is alleen gemeten.
- De twee open feiten zijn nagezocht, zie Bronnen.md.

## Opnieuw maken (vanuit `Code/`)
- `node render.cjs film.js ../QA/v2/frames 0 1695` rendert de frames. Splits in twee of drie delen tegelijk.
- `python mix.py` maakt het geluid, `bash export.sh v2` de mp4 (alleen als die nog niet bestaat).
- YouTube en TikTok: zelfde render met `yt` als laatste argument, alleen frames 1575 tot 1695.
- Vallen: `fall()` in `lib.js`. Olifant en os: `beasts.js`. Kostuums: `costumes.js`. Licht, bergen, gras, water en lucht: `env.js`. Locaties: `sets.js`. V1 staat in de `-v1.js`-bestanden; de `patch*.py` zijn al verwerkt.

## Feedback Quinten
V1 (22 december), verwerkt in V2:
- 3 s: vader pakt de pols, hand boven het altaar, ruimer kader.
- 10 s: echte berg, gras, dennen en wolken. Baard lager en dicht onder de kin.
- 17 s: ijspegels vast aan de rots, hoekige rotsblokken, olifant remt en staat stil bij de gevallen man.
- 28 s: nieuwe ossen, nachtlandschap met maan.
- 38 s: ring van dezelfde poppetjes op dezelfde schaal. 35 s (val van boven) vond hij heel goed: zo gelaten.
- 47-49,5 s: echte slangen; Hannibal gooit zelf, drie duidelijk andere matrozen.
- Slot: donkere laag met de oproep.
- Overal nieuw licht, lucht, sneeuw, water en landschap.

## Controle na livegang (23 december 2026)
- Instagram: https://www.instagram.com/reel/DhS5mCEzSki/ · omslag en caption goed, eerste reactie geplaatst en vastgezet door de wachtrij.
- YouTube: omslag ontbrak (automatisch frame); `Publicatie/omslag-upload.jpg` ingesteld, opgeslagen en na herladen bevestigd. Reactie uit post.md geplaatst en vastgezet.
- TikTok: https://www.tiktok.com/@gethistora/video/7722059968878284054 · live, openbaar, met omslag. Geen reactie.

