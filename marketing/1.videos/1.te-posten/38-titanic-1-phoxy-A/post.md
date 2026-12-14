# Titanic-uitkijk, trial 1: Phoxy, opening A, **v4** (Matje, 14 dec 2026)

**v4 = v3 + de uitgeroepen stemregel zachter (eigenaar hoorde die, niet de gil-cue):** `titanic-uitkijk-phoxy-a-v4.mp4` (58.2 s), `ig-upload-v4.mp4`, `yt-upload-v4.mp4`, `overzicht-v4.png`, `posten-v4.md`. Omslag = `omslag-v3.png` (ongewijzigd, goedgekeurd). v1-v3 staan ongewijzigd ernaast; v3-versie van dit bestand: `werk/v1/post-v3.md`.
Veranderd in v4: (1) stemregel "Iceberg, right ahead!" (woord z6.14 t/m z6.16 = 24.15-25.65 s) 4 dB zachter met 0,06 s fades, geen nieuwe opname; (2) gil-cue helemaal weg; (3) bel, overige stem, muziek ongewijzigd; eindluidheid -14,0 LUFS, piek -1,4 dBFS. Vast in de bouwcode: `titanic_bouw.py` (`STEM_DEMP`, `GIL_WEG`) en `scripts/toon.mjs` (nieuw `stemDemp` in video.json, ruwe stem in `werk/stem-voor-demp.wav`), dus automatisch voor trial 2-5.
Meting venster 24,1-25,8 s: v3 -12,6 LUFS (RMS -16,1 dB) -> v4 -15,9 LUFS (RMS -18,9 dB): 3,3 dB zachter in LUFS, 2,8 dB in RMS; piek -1,5 dBFS in beide (kortste pieken bleven vooral de bel). Verstaanbaarheid: whisper leest nog 171/171 woorden goed; zelf horen kan ik niet, dus niet beluisterd.


**v3 = v2 met aangepast geluid en omslag (eigenaar-goedgekeurd, live 13:00):** `titanic-uitkijk-phoxy-a-v3.mp4` (58.2 s, beeld en tijden identiek aan v2), `ig-upload-v3.mp4`, `yt-upload-v3.mp4`, `omslag-v3.png`, `overzicht-v3.png`, `posten-v3.md`. v2 en v1 staan ongewijzigd ernaast; de v2-versie van dit bestand staat in `werk/v1/post-v2.md`. Alle tijden, tekst, lussen en bronnen hieronder gelden ook voor v3.
Veranderd in v3: (1) zeegeluid weg: alle `w:zee`-cues uit de shots (continue ruis), wind begrensd op volume 0,08 (was 0,2-0,3); (2) gegil (`gil`, shot s14, 24.2 s) volume 0,30 -> 0,12 (-8 dB); (3) klok/bel, stem, muziek en eindnormalisatie (-14 LUFS) ongewijzigd; (4) omslag: Phoxy staat op een kade (donkergrijze kadeplaat onder zijn voeten), tekst en herkenbare Titanic gelijk aan v2. Deze niveaus staan vast in `titanic_bouw.py` (`mix_pas`: ZEE_WEG, WIND_MAX=0.08, GIL_VOL=0.12), dus gelden automatisch voor trial 2-5.
Meting v2 -> v3 (earshot ab, hele mix): ruisvloer -29,5 -> -35,8 dBFS (-6,3 dB); helderheid 3,2 -> 2,1 kHz (sissende zee weg); luidheid -14,0 LUFS, piek -1,4 dBFS (normalisatie trekt niets omhoog). Zeedeel 6.2-14 s: ruisvloer -26,9 -> -34,9 dBFS (-8 dB), sub-band -12 dB, top-band -13 dB. Gegil: -8 dB nominaal in de mix; in de totale mix 24-26 s nauwelijks meetbaar (stem en bel domineren, gil lag al ver onder de stem). Niet gecontroleerd: of de eigenaar het gegil nu laag genoeg vindt (ik hoor niet); earshot-timeline v3 toont geen continue bed meer, alleen muziek, stem en losse cues.


v2 (eigenaar-wijzigingen: donkerblauwe muts, nieuw omslag, zin 2 zonder datum, Fleets echte citaat): `titanic-uitkijk-phoxy-a-v2.mp4` (9:16, 58.2 s incl. HISTORY-afsluiting), `ig-upload-v2.mp4`, `yt-upload-v2.mp4` (8.7 MB, ook TikTok), `omslag-v2.png`, `overzicht-v2.png`, machine-controles `posten-v2.md`.
v1 staat ongewijzigd ernaast (zonder -v2: `titanic-uitkijk-phoxy-a.mp4`, `ig-upload.mp4`, `yt-upload.mp4`, `omslag.png`, `overzicht.png`, `posten.md`); de oude post.md staat in `werk/v1/post-v1.md`.
App-verhaal: The Sinking of the Titanic (event, twintigste eeuw), hoofdstuk 2. Alles hieronder is concept; Wouter schrijft de definitieve caption/hashtags.

## Gesproken tekst = tekst in beeld (ondertitels uit de stemtiming, whisper 171/171 woorden gelijk)
> You're the lookout on the Titanic, and you have no binoculars. You're Frederick Fleet, high above the deck. No moon, no wind, a sea as flat as glass. Normally, waves breaking on an iceberg show white foam. Tonight, nothing. All day, radio messages warned of ice ahead. Yet the ship keeps its speed. At twenty to midnight, a dark shape rises. You ring the bell three times: "Iceberg, right ahead!" About half a minute later, the hull scrapes along the ice. So why were your hands empty? The story goes: the binoculars were locked in a cabinet, and the key went with Officer David Blair, dropped from the crew just before sailing. Afterwards, a senator asks how much sooner you'd have seen it with binoculars. Your answer: "Enough to get out of the way." But were they really in that cabinet? Would they have saved her? Nobody can prove it. One small key, or just a very dark night? Tell me below. Comment HISTORY, and I'll send you the full story.

Datum: niet uitgesproken, alleen in beeld ("APRIL 14, 1912", shot s03 vanaf 3.8 s). Citaat staat groot in beeld (shot s22b, 43.6-45.8 s: "ENOUGH TO GET / OUT OF THE WAY."), met 0,5 s stilte ervoor en een klokaccent.

## Wat is veranderd t.o.v. v1
1. Muts: gewone donkerblauwe wollen muts met omgeslagen rand in donkerblauw, geen witte streep (in alle shots en op het omslag; nieuw poppetje-veld `mutsRand`, andere personages ongewijzigd).
2. Omslag: "TITANIC'S LOOKOUT" (wit) / "NO BINOCULARS" (oranje), hele Titanic met schoorstenen erachter, Phoxy ervoor; tekst staat boven muts en gezicht en binnen het middelste 3:4-vlak (y 330-680 van 1920; 3:4-uitsnede begint op y 240).
3. Zin 2: "You're Frederick Fleet, high above the deck." (datum alleen in beeld). Tekstbron aangepast: opening B en C krijgen dit ook (B: "That night, you're lookout Frederick Fleet, staring into the dark with bare eyes."; C: "Why so late? Rewind. You're Frederick Fleet, high above the deck."). B en C zijn niet gebouwd.
4. Zin 10 + nieuwe zin 11: Fleets echte antwoord als onthulling (zie bronnen). Oude zin 10 ("you tell investigators... sooner") vervalt; oude zin 11-13 zijn nu 12-14. Dit zit in de gedeelde romp, dus ook voor trial 2-5.
5. Lengte: 58.2 s (v1 58.2 s). Winst door korte zin 2 (-2.4 s) is opgegaan aan het citaat; niets geschrapt.

## Openingen voor de hele set (romp gedeeld)
| | Zin 1 | Zin 2 |
|---|---|---|
| **A** (gebouwd, v2) | You're the lookout on the Titanic, and you have no binoculars. | You're Frederick Fleet, high above the deck. |
| **B** (niet gebouwd) | One small key never sailed with the Titanic. | That night, you're lookout Frederick Fleet, staring into the dark with bare eyes. |
| **C** (niet gebouwd) | An iceberg is dead ahead, and you're the lookout. Ring the bell! | Why so late? Rewind. You're Frederick Fleet, high above the deck. |
Mens (trial 4/5): exact de tekst van A en B, stijl "mens" (warm koper-schemer). Code: `marketing/remotion/scripts/toon/titanic_bouw.py <phoxy|mens> <A|B|C> <map> [-v2]`, tekst `titanic_tekst.py`.

## Lus-overzicht (v2, tijden uit `werk/timing.json`)
| Lus | Opent | Sluit | Hoe |
|---|---|---|---|
| L1 Waarom geen verrekijker? | 0.0 (z1 "no binoculars") | 35.2-36.3 ("the key went with Officer David Blair") | herhaald op 29.4 "So why were your hands empty?" |
| L2 Waarom is een vlakke zee slecht? | 6.2 ("no moon, no wind, flat as glass") | 12-14.6 ("white foam... Tonight, nothing") | opent direct L3 |
| L3 Hoe zie je dan nog ijs? | 14.0 ("Tonight, nothing.") | 21.3 ("a dark shape rises") | |
| L4 Waarom vaart het schip door ondanks waarschuwingen? | 14.7-19.5 ("radio messages warned... keeps its speed") | 25.7-29.2 (bel, ijsberg, romp schuurt) | opent terwijl L3 nog open is |
| L5 Hoeveel tijd had je? | 23.8 ("Iceberg, right ahead!") | 26.1 ("about half a minute later") | opent L1 opnieuw op 29.4 |
| L6 Hoeveel eerder had hij het gezien? | 39.0 ("a senator asks how much sooner...") | 45.2-45.8 ("Enough to get out of the way.") | citaat = grote onthulling, na L1 en L5 |
| L7 Was het echt de kast, en had het gekund? | 46.1 ("But were they really in that cabinet? Would they have saved her?") | blijft open: 49.1 "Nobody can prove it" | Fleets mening wordt direct genuanceerd |
| L8 Sleutel of donkere nacht? | 50.3 ("One small key, or just a very dark night?") | 54.6-58.2 ("Comment HISTORY... the full story") | kijker sluit hem in de reacties |
Belangrijkste onthulling (sleutel+Blair 35.2 s; Fleets citaat 44.4-45.8 s) pas in het laatste kwart (76% van 58.2 s). Overgang naar zin 12 loopt logisch: eerst Fleets eigen overtuiging, dan de twijfel (was de verrekijker er wel, had hij geholpen?).

**Illusion of Novelty, per punt de zin die het waarmaakt**
1. Nieuwe onthulling: "you have no binoculars" (0.0), "the key went with Officer David Blair" (35.2), Fleets antwoord (44.4).
2. Contrast: "Normally, waves breaking on an iceberg show white foam. Tonight, nothing." (10.0-14.6) en "One small key, or just a very dark night?" (50.3).
3. Urgentie: "At twenty to midnight" (19.6), "About half a minute later" (25.7), "the ship keeps its speed" (17.5).
4. Echte bron: radiowaarschuwingen (14.7), Fleet en Blair met naam, het verhoor van de Amerikaanse Senaat met Fleets letterlijke woorden (39.0-45.8).

Hook-check (viral-hooks, short-form-video): topic < 2 s, je-vorm, voorwerp in zin 1, geen datum/plaats in de eerste woorden (datum alleen als beeld-badge vanaf 3.8 s), contrast (je hebt niets terwijl de ijsberg nadert), 11 woorden; vol beeld in frame 0, tekst NO BINOCULARS direct.

## Feiten en bronnen
| Claim | Status | Bron |
|---|---|---|
| Fleet: bel drie keer, "Iceberg, right ahead!", 23.40 uur, ruim een halve minuut tot de aanvaring | bekend; "about" | app (event titanic hfst. 2); Wikipedia "Frederick Fleet" |
| Geen maan, windstil, geen brekende golven aan de voet van een ijsberg | bekend | app; Wikipedia "Sinking of the Titanic" |
| Radiowaarschuwingen voor ijs, snelheid ~22 knopen aangehouden | bekend | Wikipedia "Sinking of the Titanic" |
| Sleutel ging met officier David Blair van boord (uit de bemanning gehaald vlak voor vertrek) | bekend | app (weetje) |
| Verrekijker lag in een afgesloten kast | **betwist**: "The story goes" + zin 12 trekt het weer in twijfel. Andere lezing: Blair leende eigen kijker uit en nam hem mee of gaf hem aan Lightoller | app-weetje; Wikipedia |
| Fleet in het verhoor: "We could have seen it a bit sooner." Smith: "How much sooner?" Fleet: "Well, enough to get out of the way." | **nu gecontroleerd tegen het transcript** (opgegeven door Dave, Amerikaanse Senaat, titanicinquiry.org/USInq/AmInq04Fleet02.php); citaat letterlijk, alleen "Well," weggelaten; de vraag van de senator is geparafraseerd ("how much sooner you'd have seen it with binoculars"), niet tussen aanhalingstekens. Zelf niet opnieuw opgezocht (geen internet in mijn sessie): ik vertrouw op Daves transcriptcontrole | US Senate Inquiry, dag 5 |
| Zou een verrekijker hebben geholpen? | **betwist**: Fleets mening staat als zijn eigen mening (zijn antwoord), daarna "Nobody can prove it". Deskundigen: een kijker herkent, ontdekt niet; White Star-uitkijken gebruikten ze niet standaard | Wikipedia "Frederick Fleet" |
Brand: geen "Phoxy" in beeld/tekst, geen aantallen uit de app, de doden niet als grap.
Anders dan #14 (6 nov, 3D-blokjes + echte foto's, hoek: de Californian en de marconist): hier toon-machine, Phoxy, hoek uitkijk/verrekijker.

## Voorstel caption (Wouter beslist)
**Caption:** The Titanic lookout had no binoculars. Asked how much sooner he'd have seen the iceberg with them, Fleet said: "Enough to get out of the way." The key to the locker reportedly left with an officer dropped from the crew just before sailing. Nobody can prove it would have mattered. Comment HISTORY for the full story.
**Hashtags (3-5):** #titanic #history #historyfacts #1912 #storytime
**Eerste reactie (vastzetten):** One small key, or just a very dark night? Fleet told the Senate they would have seen the iceberg sooner with binoculars. Some experts say binoculars would not have helped. What do you think?
**YouTube-titel:** The Titanic Lookout Who Had No Binoculars

## Slagingskans
Schatting 25-30% op >= 2.000 IG-views in 48 u en >= 40% kijktijd (geen meting). Voor: je-vorm + voorwerp in zin 1, bekende gebeurtenis, echt citaat als onthulling, 8 lussen, echte discussie. Tegen: zin 3-5 (6-19 s) is uitleg met weinig actie; 58 s is lang voor niet-volgers; eerdere Titanic-short haalde ~1.000; of Phoxy iets doet is nog niet beslist (trial 4/5).

## Controles (v2)
| Controle | Uitkomst |
|---|---|
| Duur | 58.2 s (grens 60) |
| Ondertitel = stem | 171/171 woorden gelijk, tijdverschil mediaan 0.06 s, max 0.61 s |
| Bevroren beeld | 0 plekken |
| Luidheid (earshot) | -14.0 LUFS, true peak -1.3 dBTP, LRA 2.6, geen clipping |
| Eerste 3 s | losse frames (0-3.5 s) en frames 4.5, 5.5 s bekeken: vol beeld, tekst in frame 0, geen zwart, muts donkerblauw |
| Omslag | bekeken: tekst boven muts/gezicht, Titanic herkenbaar, leesbaar in 3:4-uitsnede |
| Quote-shot | frame op 45.3 s bekeken: citaat groot boven Phoxy, ondertitel "WAY." |
| Waarschuwingen machine | woorden/s 2.99 (rustig tempo), 29.9 beeldwissels/min (iets boven 29) |
| ElevenLabs v2 | 67 tekens extra (z2 18, z10 31, z11 18); romp-zinnen verhuisd, niet opnieuw betaald |
Niet opnieuw gedaan voor v2: volledige earshot-timeline (alleen measure); luisteren naar de pauze/klok bij het citaat kon ik niet.
