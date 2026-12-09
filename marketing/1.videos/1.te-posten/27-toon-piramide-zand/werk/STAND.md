# STAND (Matje, 9 dec, pauze voor pc-herstart)

## Klaar
- Machine: stop op 58 s verhoogd naar 95 s (`MAXDUUR` in marketing/remotion/scripts/toon.mjs). README.md noemt nog "58 s" op twee plekken (niet aangepast).
- Stem BETAALD en gegenereerd (eenmalig, 20 regels): werk/stem.mp3 + werk/stem.json (105 s ruw). Kosten volgens G:/dev-tools/stem/elevenlabs-kosten.tsv: character-cost 763 (12:45). NIET opnieuw genereren (eleven.py weigert ook: bestand bestaat).
- Tekst: werk/tekst.txt (20 zinnen, 311 woorden). Laatste zin = CTA.
- Bibliotheek uitgebreid (src/toon/machine): personages egyptenaar/werker/onderzoeker, acties trek/giet, setting woestijn, props slede/beeld/golf/plons/pyramide/schildering/bak, overlay kracht (balken droog vs nat). `npx tsc --noEmit` in marketing/remotion was schoon.
- werk/maak-json.py genereert werk/video.json (45 shots, 28,9 wissels/min, plan 91,3 s). Droog-run OK. Stills gecontroleerd en bijgesteld (schildering z=-2.4, slede-positie-bug, camera's).
- Hulpscript: marketing/remotion/scripts/toon-stills.mjs (snelle stills per shot naar werk/stills/).

## Bezig toen ik stopte
- Volledige run gestart op de achtergrond (taak bpyr3u4kg): `cd marketing/remotion; npm run toon -- "../1.videos/1.te-posten/27-toon-piramide-zand"`. Kan door de pc-herstart zijn afgebroken. Kijk in werk/machine.log en werk/status.json. Gerenderde shots staan in werk/clips/ (cache; alleen ontbrekende worden opnieuw gerenderd). Stem wordt niet opnieuw betaald.

## Nog te doen
1. Run opnieuw starten met hetzelfde commando (zie boven; ~3 min+, bij falen: lees machine.log, exitcode in status.json).
2. Controleren: freezedetect (doet de machine), LUFS -14, whisper-check ondertitel = stem, earshot op de mix.
3. WHY?-badge in s09 staat op 2,0 s; controleer of hij op het woord "why" valt. Muziekstemmingen zijn een gok (zorg/schepen/mars/komisch/stil/finale); eigenaar luistert.
4. Dave nakijken: s01/s02 (hook), s06-s09 (schildering), s24 (zandkorrels), s26 (balken half), s28 (twee beelden, dubbel gewicht), s31 (modder), s45 (terugslag = zelfde beeld als s01).
5. posten.md bovenin de map: titel (Title Case, 30-45 tekens, geen hashtags; "Why Pyramid Builders Wet the Sand" = 33), IG-caption (stuurt naar comment HISTORY, debatvraag als eerste reactie), Slagingskans. De machine maakt een basis-posten.md; caption/slagingskans nog invullen.
6. Niets gepost, niets gecommit.
