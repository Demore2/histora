# What if you were Marie Antoinette?

Video 13 · fase: **goedgekeurd (V2, 23 december) en ingepland voor 27 december 2026, 16.00 uur** op Instagram en YouTube, niet op TikTok. Gebouwd door Claude. Instagram-wachtrij `4d560f27`, YouTube `inxctB0i638`.

- Instagram: [Exports/Marie-IG-v2.mp4](Exports/Marie-IG-v2.mp4) · YouTube: [Exports/Marie-YT-v2.mp4](Exports/Marie-YT-v2.mp4) (alleen het slot verschilt)
- 56,5 s · 1080 × 1920 · 30 fps · zonder stem
- Omslag: [omslag.png](omslag.png) · Teksten: [post.md](post.md) · Feiten en geluid: [Bronnen.md](Bronnen.md)
- Rode draad: je haar. Blond kind, een toren die blijft groeien, wit op de terugrit, afgeknipt op de laatste dag.
- Spanning: 17 tot 20,5 s (wie koopt die ketting?) en 33 tot 37 s (de man met het biljet).
- Droge grap: je trouwt een jongen die graag sloten maakt.
- Verhaal staat in de app (`marie-antoinette`), dus het slot belooft "her full story".

## Shots
Teksten en tijden staan bovenaan `Code/film.js` (`cards`).

## Opnieuw maken (vanuit `Code/`)
- `bash render_all.sh` (vier delen tegelijk, ongeveer 4 minuten), of `node render.cjs film.js ../QA/v1/frames <van> <tot>` voor een shot. YouTube-slot: 1620 tot 1695 met `1 yt`, naar `../QA/v1/yt`.
- `python mix.py`, daarna `bash export.sh <versie>` (maakt beide mp4's).
- Losse stills: `bash QA/still.sh <naam> <frame,frame,...>`.

## Controle V1
- Beide exports: 1695 frames, h264 en AAC, -14,2 LUFS, piek -1,5 dBFS. `review.cjs`: geen meldingen, geen zwarte stukken (`QA/review-v1-*`).
- Shotwissels (ffmpeg-scènedetectie) allemaal op hele of halve seconden.
- Effecten: 27 aanzetten in `fx.wav` gemeten, alle binnen 20 ms van het geplande moment.
- Beelden bekeken als stills en contactbladen (om de 0,5 s, `QA/v1/vel*.jpg`), niet elk frame op ware grootte.
- **Niet gedaan:** afgespeeld in beweging, beluisterd, of op een telefoon bekeken.

## V2 (Dave, 23 december 2026)
Geluid en tijden gelijk aan V1. V1-code: `Code/film-v1.js`.
- Linksboven geen halve zinnen meer (0, 11, 23,5 en 37 s), ketting "~2 million".
- 30 s: diepere buiging. 37 s: mannen zichtbaar rond het gezin, "a man recognizes the king". 40 s: haar echt wit. 45,5 s: wachters beter in beeld.
