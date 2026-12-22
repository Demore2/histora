# What if you were a soldier in 1914?

Video 10 · fase: **goedgekeurd en ingepland voor 24 december 2026, 16.00 uur**. Gebouwd door Claude. Instagram-wachtrij `3d4f5a92`, YouTube `-mcf_jFv9gs`, TikTok `7722085979443580182`.

- Instagram: [Exports/Kerstbestand-IG-v1.mp4](Exports/Kerstbestand-IG-v1.mp4) · YouTube en TikTok: [Exports/Kerstbestand-YT-TikTok-v1.mp4](Exports/Kerstbestand-YT-TikTok-v1.mp4) (alleen het slot verschilt)
- 56,5 s · 1080 × 1920 · 30 fps · zonder stem
- Omslag: [omslag.png](omslag.png) · Teksten: [post.md](post.md) · Feiten en geluid: [Bronnen.md](Bronnen.md)
- Rode draad: mama's rode sjaal gaat naar de Duitser; de volgende dag zie je die sjaal in je vizier.

## Shots

| Tijd | Linksboven | Onderschrift |
| --- | --- | --- |
| 0-2,5 | no man’s land no rifle, 25 December 1914 | What if you were a soldier in 1914? |
| 2,5-5,5 | age 19, London, August 1914 | “you’ll be home by Christmas” |
| 5,5-8 | by December a wet ditch, Belgium | mud, cold water and rats |
| 8-10,5 | the enemy ~100 yards, away | you lift your head |
| 10,5-14 | 24 December the guns stop, Christmas Eve | and then you see lights |
| 14-17 | across the wire a song, “Stille Nacht” | you know that tune |
| 17-19,5 | your side sings back, in English | same song, other trench |
| 19,5-21,5 | Christmas morning empty hands, 25 December | a German climbs out |
| 21,5-23 | your rifle is loaded, 25 December | nobody shoots |
| 23-26 | you leave your rifle, behind | and climb out too |
| 26-29,5 | halfway you meet, no man’s land | for one day, no war |
| 29,5-32,5 | first the dead, there is time now | you bury them together |
| 32,5-35,5 | then you swap, hats and buttons | he gets your mum’s scarf |
| 35,5-38 | one soldier opens a shop, cut and shave | the enemy gets a haircut |
| 38-43 | someone finds a ball, Christmas Day | no teams, no score |
| 43-45,5 | then it gets dark, Christmas night | he walks back. so do you |
| 45,5-49 | next morning 3 shots, into the air | both sides salute. the war is back on |
| 49-52 | your orders shoot, 26 December | but you know that scarf |
| 52-54 | home by Christmas? 3 more, 1915, 1916, 1917 | the war lasts until 1918 |
| 54-56,5 | donkere laag | Instagram: Comment HISTORY. YouTube en TikTok: Link in bio |

## Controle V1 (22 december 2026)
- Beide exports: 1695 frames, h264 en AAC, -14,2 LUFS, piek -1,5 dBFS. `review.cjs`: geen meldingen, geen zwarte stukken.
- Hele film bekeken op contactbladen; gewijzigde shots opnieuw bekeken na de laatste render.
- Schoten herkend als geweerschot door earshot (geweer z 4,8; pistool z 4,6).
- **Niet gedaan:** afgespeeld in beweging of beluisterd. Geluid is alleen gemeten.

## Opnieuw maken (vanuit `Code/`)
- `node render.cjs film.js ../QA/v1/frames 0 1695` rendert de frames. Splits in twee of drie delen tegelijk.
- `python mix.py` maakt het geluid, `bash export.sh v1` de Instagram-mp4 (alleen als die nog niet bestaat).
- YouTube en TikTok: frames 1615 tot 1695 met `1 yt` als laatste argumenten, naar `../QA/v1/yt`.
- `node dev.cjs <map>` geeft snelle proefbeelden. Kostuums: `costumes.js`. Loopgraaf en Londen: `sets.js`. De `edit*.py` zijn al verwerkt, niet opnieuw draaien.

## Feedback Quinten
V1 (22 december): in één keer goedgekeurd. "Echt goed", en de geluidseffecten ook.
