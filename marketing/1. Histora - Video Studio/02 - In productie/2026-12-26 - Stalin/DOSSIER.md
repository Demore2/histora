# What if you were Stalin?

Video 12 · fase: **goedgekeurd (V3, 23 december) en ingepland voor 26 december 2026, 16.00 uur** op Instagram en YouTube, niet op TikTok. Gebouwd door Claude. Instagram-wachtrij `a7e1e279`, YouTube `dzhFfjC92xs` (muziekclaim: in sommige gebieden geblokkeerd).

- Instagram: [Exports/Stalin-IG-v3.mp4](Exports/Stalin-IG-v3.mp4) · YouTube: [Exports/Stalin-YT-v3.mp4](Exports/Stalin-YT-v3.mp4) (alleen het slot verschilt)
- 56,5 s · 1080 × 1920 · 30 fps · zonder stem
- Omslag: [omslag.png](omslag.png) · Teksten: [post.md](post.md) · Feiten en geluid: [Bronnen.md](Bronnen.md)
- Rode draad: de klop op de deur. Onder jou wacht iedereen op de klop, aan het eind durft niemand bij jou te kloppen.
- Verhaal staat in de app (`joseph-stalin`), dus het slot belooft "his full story".

## Shots
Teksten en tijden staan bovenaan `Code/film.js` (`cards`).

| Tijd | Scène |
| --- | --- |
| 0-2,5 | Rode Plein in de sneeuw, "What if you were Stalin?" |
| 2,5-5,5 | Gori: vader met de fles |
| 5,5-9 | Seminarie: Marx bij kaarslicht, monnik in de deur |
| 9-12 | Tiflis 1907: de geldkoets ontploft |
| 12-14,5 | Siberië, de naam Stalin |
| 14,5-17 | 1922: stempelen |
| 17-20 | **Spanning 1:** Lenin dicteert, de verzegelde brief |
| 20-22,5 | Ontknoping: "too rude" |
| 22,5-25 | De brief gaat de la in, jij blijft |
| 25-27,5 | 1928: de koe wordt meegenomen |
| 27,5-31,5 | Hongersnood: lege kommen, graan rijdt weg |
| 31,5-35 | **Spanning 2:** zwarte auto, gezin, koffer, voeten onder de deur, drie kloppen |
| 35-37,5 | Ontknoping: vader gaat mee |
| 37,5-40,5 | Dodenlijsten tekenen |
| 40,5-43 | De foto waaruit Jezjov verdwijnt (droge grap) |
| 43-45,5 | Goelag |
| 45,5-48 | 22 juni 1941 |
| 48-50,5 | Oorlog, dan de graven |
| 50,5-52 | Hij valt |
| 52-54 | De wachters durven niet te kloppen |
| 54-56,5 | Slot over het beeld van frame 0 |

## Controle V1 (23 december 2026)
- Beide exports: 1695 frames, h264 en AAC, -14,2 LUFS (mono), piek -1,5 dBFS. `review.cjs`: geen meldingen, geen zwarte stukken (`QA/review-final-*`).
- Alle shots op contactbladen bekeken, snelle momenten met tussenbeelden (`QA/v1/vel*.jpg`, `snel.jpg`).
- Alle shotwissels op hele of halve seconden (ook met ffmpeg-scènedetectie; 41,03, 41,67 en 47,07 s zijn flitsen binnen een shot). Muziek gemeten op 120,2 BPM.
- Effecten: aanzet in `fx.wav` gemeten op 15 momenten binnen 10 ms; 35,0 en 47,05 s niet los meetbaar door het geluid ervoor.
- **Niet gedaan:** afgespeeld in beweging, beluisterd, of op een telefoon bekeken.

## Opnieuw maken (vanuit `Code/`)
- `bash render_all.sh` (alles, enkele minuten) of `node render.cjs film.js ../QA/v1/frames <van> <tot>` voor een shot. YouTube-slot: 1620 tot 1695 met `1 yt`, naar `../QA/v1/yt`.
- `python mix.py`, daarna `bash export.sh <versie>` (maakt beide mp4's).
- Eerdere proefexports staan in `QA/v1/oud/`.

## V2 (Dave, 23 december 2026)
Alleen beeld en één tekst, geluid en tijden gelijk aan V1:
- 0 s: "1/6 of all land" in plaats van "1/6 of Earth". Ook in post.md.
- 17 s: Lenins deken. 22,5 s: man achter de la. 25 s: gezin vooraan, koe erachter. 35 s: agenten zichtbaar in de deur. 43 s: meer ruimte tussen de gevangenen.
- Frames in `QA/v2`. V1-code: `Code/film-v1.js` en `Code/sets-v1.js`.
- Nog 20 momenten, de regel is 13 tot 18. Inkorten kan bij 22,5 of 25 s.

## Feedback Quinten
V2 (23 december), verwerkt in V3:
- Oranje haarlok weg (zat in `rig.js`), kaarslicht bij 6 s zachter.
- Alle kaarten herschreven: linksboven een jaartal, aantal of kort feit, onderin een hele zin.



