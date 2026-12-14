# Titanic-uitkijk, trial 1: Phoxy, opening A (Matje, 14 dec 2026)

Eindvideo: `titanic-uitkijk-phoxy-a.mp4` (9:16, 58.2 s incl. HISTORY-afsluiting), `ig-upload.mp4`, `yt-upload.mp4` (8.7 MB, ook TikTok). Omslag: `omslag.png` ("LOOKOUT WITH / EMPTY HANDS"). Overzicht van alle shots: `overzicht.png`. Machine-controles: `posten.md`. Tussenbestanden: `werk/`.
App-verhaal: The Sinking of the Titanic (event, twintigste eeuw), hoofdstuk 2 (uitkijken Fleet en Lee, verrekijker, sleutel). Alles hieronder is concept; Wouter schrijft de definitieve caption/hashtags.

## Gesproken tekst = tekst in beeld (ondertitels uit de stemtiming, whisper: 164/164 woorden gelijk)
> You're the lookout on the Titanic, and you have no binoculars. It's April 14th, 1912, and you're Frederick Fleet, high above the deck. No moon, no wind, a sea as flat as glass. Normally, waves breaking on an iceberg show white foam. Tonight, nothing. All day, radio messages warned of ice ahead. Yet the ship keeps its speed. At twenty to midnight, a dark shape rises. You ring the bell three times: "Iceberg, right ahead!" About half a minute later, the hull scrapes along the ice. So why were your hands empty? The story goes: the binoculars were locked in a cabinet, and the key went with Officer David Blair, dropped from the crew just before sailing. Afterwards, you tell investigators: with binoculars, you'd have seen it sooner. But were they really in that cabinet? Would they have saved her? Nobody can prove it. One small key, or just a very dark night? Tell me below. Comment HISTORY, and I'll send you the full story.

## De hele set: openingen (zin 1 + 2 verschillen, romp z3-z13 is gedeeld)
| | Zin 1 | Zin 2 | Eerste beeld | Omslag |
|---|---|---|---|---|
| **A** (gebouwd) | You're the lookout on the Titanic, and you have no binoculars. | It's April 14th, 1912, and you're Frederick Fleet, high above the deck. | Phoxy in de uitkijkton, lege handen, bel links, ijsberg half achter hem, nachtblauw | LOOKOUT WITH / EMPTY HANDS, close-up Phoxy |
| **B** (script + shots klaar, niet gerenderd) | One small key never sailed with the Titanic. | That night, April 14th, 1912, you're lookout Frederick Fleet, staring into the dark with bare eyes. | Grote koperen sleutel zweeft voor het vertrekkende schip, schemer-oranje lucht, officier zwaait | THE KEY THAT / STAYED BEHIND, sleutel close-up |
| **C** (script + shots klaar, niet gerenderd) | An iceberg is dead ahead, and you're the lookout. Ring the bell! | Why so late? Rewind. It's April 14th, 1912, and you're Frederick Fleet, high above the deck. | Phoxy luidt de bel, ijsberg dichtbij, rode noodtint | ICEBERG / TOO LATE, Phoxy roept |
Trial 4 en 5 (mens, eigen stijl) gebruiken exact de openingstekst van A en B. Code: `marketing/remotion/scripts/toon/titanic_bouw.py <phoxy|mens> <A|B|C> <map>` (held, stijl, opening en omslag per variant; stijl "mens" = warme koper-schemer, avond-lucht, geen vos). Tekst: `titanic_tekst.py`. Stem van de romp (z3-z13) kan voor 2-5 worden hergebruikt: de machine betaalt alleen zinnen zonder bestand.
Let op voor B en C: in A staat "no binoculars" al in zin 1; in B komt de sleutel pas weer in z9 (daar sluit die lus), in C herhaalt z6 de ijsberg uit zin 1 (bewuste herhaling na "Rewind").

## Lus-overzicht (tijden uit `werk/timing.json`)
| Lus | Opent | Sluit | Hoe |
|---|---|---|---|
| L1 Waarom geen verrekijker? | 0.0 (z1 "no binoculars") | 37.3 ("the key went with Officer David Blair") | herhaald op 31.8 "So why were your hands empty?"; sluit pas nadat L2-L5 zijn gesloten |
| L2 Waarom is een vlakke zee slecht? | 8.7 ("no moon, no wind, flat as glass") | 15.4-16.5 ("no white foam, tonight nothing") | opent direct L3 |
| L3 Hoe zie je dan nog ijs? | 16.5 ("Tonight, nothing.") | 23.5 ("a dark shape rises") | |
| L4 Waarom vaart het schip door ondanks waarschuwingen? | 17.1-21.4 ("radio messages warned of ice... keeps its speed") | 28.2-31.6 (bel, ijsberg, de romp schuurt) | opent bij 17.1 terwijl L3 nog open is |
| L5 Hoeveel tijd had je? | 26.6 ("Iceberg, right ahead!") | 28.9 ("about half a minute later") | opent L1 opnieuw op 31.8 |
| L6 Hadden ze het kunnen voorkomen? | 41.5 ("you'd have seen it sooner") | blijft open: 46.1-50.2 ("really in that cabinet? ... Nobody can prove it") | |
| L7 Sleutel of donkere nacht? | 50.3 ("One small key, or just a very dark night?") | 54.5-58.2 ("Comment HISTORY... the full story") | de kijker sluit hem zelf in de reacties |
Belangrijkste onthulling (sleutel + Blair) pas op 37.3 s van 58.2 (64%); het eindoordeel ("betwist") is het slot.

**Illusion of Novelty, per punt de zin die het waarmaakt**
1. Nieuwe onthulling: zin 1 "you have no binoculars" (0.0) en "the key went with Officer David Blair" (37.3).
2. Contrast: "Normally, waves breaking on an iceberg show white foam. Tonight, nothing." (12.5-17.1): de kalme zee is hier het gevaar; en "One small key, or just a very dark night?" (50.3).
3. Urgentie: "At twenty to midnight" (22.0), "About half a minute later" (28.2), "the ship keeps its speed" (20.2).
4. Echte bron: radiowaarschuwingen (17.1), Frederick Fleet en Officer David Blair met naam (6.5 / 38.0), Fleets verklaring voor de onderzoekers (41.5).

Hook-check (viral-hooks): topic < 2 s ("lookout on the Titanic"); je-vorm; voorwerp (verrekijker) in zin 1; geen datum/plaats als eerste woorden (datum pas in zin 2, 3.8 s); contrast = je hebt niets terwijl de Titanic op de ijsberg afkoerst; 11 woorden. Verwacht (weekanalyse 14 dec): jij-vorm + voorwerp houdt langer vast dan datum/plaats.

## Feiten en bronnen (betwist = gemarkeerd)
| Claim in de video | Status | Bron |
|---|---|---|
| Uitkijk Frederick Fleet: bel drie keer, "Iceberg, right ahead!" naar de brug | bekend | app (event titanic, hfst. 2); Wikipedia "Frederick Fleet"; US Senate Inquiry en British Wreck Commissioner's inquiry 1912 |
| Geen maan, windstil, vlakke zee, geen brekende golven aan de voet van een ijsberg | bekend (overlevenden, beide enquetes) | app hfst. 2; Wikipedia "Sinking of the Titanic" |
| Radiowaarschuwingen voor ijs, schip houdt snelheid (~22 knopen) | bekend ("seven warnings") | Wikipedia "Sinking of the Titanic" |
| 23.40 uur gezien, "ongeveer een halve minuut" tot het schuren | bekend; vaak genoemd ~37 s, daarom "about" | app hfst. 2 |
| Sleutel ging met officier David Blair van boord (uit de bemanning gehaald vlak voor vertrek) | bekend | app (weetje); Wikipedia "Frederick Fleet" |
| Verrekijker lag in een afgesloten kast | **betwist**: staat in de video als "The story goes" en wordt in z11 weer in twijfel getrokken ("were they really in that cabinet?") | app-weetje; Wikipedia noemt ook een andere lezing (Blair leende zijn eigen kijker uit en nam hem mee/gaf hem aan Lightoller) |
| Fleet zei bij de onderzoeken dat ze het met een verrekijker eerder hadden gezien | bekend; geformuleerd als "sooner" (hij beweerde in de VS zelfs dat de ramp dan niet was gebeurd; dat laten we weg) | Wikipedia "Frederick Fleet"; US Senate Inquiry |
| Zou een verrekijker hebben geholpen? | **betwist/onbewezen**: staat als "Nobody can prove it". Deskundigen: verrekijkers zijn om iets te herkennen, niet om iets te ontdekken; White Star-uitkijken gebruikten ze niet standaard | Wikipedia "Frederick Fleet" |
**Niet gecontroleerd**: ik had geen internet in deze sessie; bronnen zijn de app-tekst (src/content/verhalen/twintigste-eeuw/gebeurtenissen.ts r.310-311) en de Wikipedia-tekstbestanden die uit de eerdere poging in de scratchpad stonden. Wouter/eigenaar kan de enquetes (US Senate Inquiry dag 5, Fleet) nalezen voor het posten.
Brand: geen "Phoxy" in beeld/tekst, geen aantallen uit de app, geen gore, de doden niet als grap (de video noemt het sterven niet; slot is de vraag).
Anders dan #14 (6 nov, 3D-blokjes + echte foto's, hoek: de Californian/de marconist die sliep): hier toon-machine, Phoxy, hoek: de uitkijk en de verrekijker, nieuwe decors (kraaiennest, kastje, sleutel).

## Voorstel caption (Wouter beslist)
**Caption:** The Titanic lookout had no binoculars. The story says the key to the locker left with an officer who was dropped from the crew just before sailing. Would they have saved the ship? Nobody can prove it. Comment HISTORY for the full story.
**Hashtags (3-5):** #titanic #history #historyfacts #1912 #storytime
**Eerste reactie (vastzetten):** One small key, or just a very dark night? Fleet said they would have seen the iceberg sooner with binoculars. Some experts say they would not have helped. What do you think?
**YouTube-titel:** The Titanic Lookout Who Had No Binoculars (alternatief: One Missing Key and the Titanic Iceberg)

## Slagingskans
Schatting 25-30% op >= 2.000 IG-views in 48 u en >= 40% kijktijd (geen meting). Voor: jij-vorm + voorwerp in zin 1, bekende naam, lus op lus (7 lussen in 58 s), echte discussie (betwist) met duidelijke vraag. Tegen: zin 4-5 (7-17 s) is uitleg zonder actie; Titanic is bekend maar onze eerdere Titanic-short haalde maar ~1.000; 58 s is lang voor niet-volgers; Phoxy-vraag is nog niet beslist (trial 4/5 beslist dat).

## Controles
| Controle | Uitkomst |
|---|---|
| Duur | 58.2 s (grens 60) |
| Ondertitel = stem | 164/164 woorden gelijk, tijdverschil mediaan 0.07 s, max 0.53 s |
| Bevroren beeld | 0 plekken |
| Luidheid | -14.0 LUFS (earshot), true peak -1.3 dBTP, LRA 2.7, geen clipping, geen stilte |
| Earshot timeline | muziekbed doorlopend (zorg, ~37 s naar treur), geen ruisbed; 78% van 32 cuts heeft binnen 100 ms een geluid; 3 cuts zonder treffer (22.0, 31.8, 33.9) |
| Eerste 3 s | losse frames bekeken (0, 0.5 ... 3.5 s): vol beeld, tekst NO BINOCULARS in frame 0, geen zwart |
| Waarschuwing machine | woorden/s 2.89 (onder 3,3): tempo rustig, bewust niet bijgewerkt |
| ElevenLabs | 367 tekens betaald (13 zinnen), niets opnieuw |
