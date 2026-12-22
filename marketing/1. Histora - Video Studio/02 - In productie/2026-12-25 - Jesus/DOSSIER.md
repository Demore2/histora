# What if you were Jesus?

Video 11 · fase: **goedgekeurd (22 december). Instagram en YouTube ingepland voor 25 december 2026, 16.00 uur.** Niet op TikTok (besluit Quinten). Gebouwd door Claude. Instagram-wachtrij `f000dee6`, YouTube `EIaY-RzZuT4`.

- Instagram: [Exports/Jesus-IG-v1.mp4](Exports/Jesus-IG-v1.mp4) · YouTube en TikTok: [Exports/Jesus-YT-TikTok-v1.mp4](Exports/Jesus-YT-TikTok-v1.mp4) (alleen het slot verschilt)
- 56,5 s · 1080 × 1920 · 30 fps · zonder stem
- Omslag: [omslag.png](omslag.png) · Teksten: [post.md](post.md) · Feiten en geluid: [Bronnen.md](Bronnen.md)
- Rode draad: "wood and nails". Eerst je vak als kind, op vrijdag voor jou.
- Jezus staat niet in de app. Het slot belooft daarom de app, niet zijn hele verhaal.

## Shots
Alle teksten en tijden staan bovenaan `Code/film.js` (`cards`).

| Tijd | Scène |
| --- | --- |
| 0-2,5 | Intocht op de ezel, "What if you were Jesus?" |
| 2,5-13 | Voerbak, vlucht naar Egypte, werkplaats, zoek in de tempel |
| 13-24 | Doop, woestijn, de twaalf, storm en stilte |
| 24-35,5 | Heuvel, melaatse, Rome kijkt mee, tafels om |
| 35,5-43,5 | Laatste maal, kus, Pilatus |
| 43,5-51,5 | Dwarsbalk, Golgotha (leeg kruis, je moeder blijft), open graf |
| 51,5-54 | Vandaag 2,3 miljard volgelingen |
| 54-56,5 | Slot: Comment HISTORY, of Link in bio |

## Controle V1 (22 december 2026)
- Beide exports: 1695 frames, h264 en AAC, -14,2 LUFS, piek -1,5 dBFS. `review.cjs`: geen meldingen, geen zwarte stukken.
- Hele film bekeken op contactbladen, snelle momenten beeld voor beeld.
- Twaalf geluidsmomenten gemeten: allemaal binnen 40 ms van het beeld.
- **Niet gedaan:** afgespeeld in beweging of beluisterd.

## Opnieuw maken (vanuit `Code/`)
- `node render.cjs film.js ../QA/v1/frames 0 1695`, in drie delen tegelijk ongeveer 9 minuten. YouTube-slot: 1615 tot 1695 met `1 yt`, naar `../QA/v1/yt`.
- `python mix.py`, daarna `bash export.sh <versie>` (maakt beide mp4's).

## Feedback Quinten
V1 (22 december): goedgekeurd, mocht direct ingepland worden.
