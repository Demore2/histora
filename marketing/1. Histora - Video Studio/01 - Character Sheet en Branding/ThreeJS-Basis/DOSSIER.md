# Vast 3D-poppetje · basis voor alle video's

Gestart 21 december 2026 · opdracht van Quinten · fase: **V1.1 goedgekeurd** · staat los van elke video.

## Doel
Eén vast 3D-poppetje in Three.js dat we in elke video opnieuw gebruiken. **Het poppetje wórdt de historische persoon:** hetzelfde gezicht en dezelfde bewegingen, met andere kleding, hoofddeksel, haar of baard en voorwerpen. Zo is hij de ene keer Genghis Khan en de andere keer Napoleon.

## Herkenbaar in elke rol
Vertrekpunt: [Character-sheet.jpg](../Character-sheet.jpg). Techniek: [Apollo-proef V1.1](../ThreeJS-Apollo/DOSSIER.md), maar die oogde als een kindergame.
- **Altijd gelijk:** hoofdvorm, grote witte ogen met kleine pupillen, wenkbrauwen, sproeten, lichte huid, donkere omlijning en slanke armen en benen.
- **Bruine puntige kuif:** standaard zichtbaar. Onder een hoed of tulband steekt waar mogelijk een pluk uit.
- **Mag wisselen:** kleding, hoofddeksel, baard of snor, schoenen, voorwerpen en houding.
- De oranje sjaal hoort alleen bij de basisoutfit, niet bij een historisch kostuum.

## Deel 1 · Basispoppetje
1. **Aanzichten:** voor, driekwart, zij en achter, in de basisoutfit (blauwgroen jasje, oranje sjaal).
2. **Twaalf gezichten:** neutraal, blij, trots, bang, geschrokken, boos, verdrietig, twijfelend, schuldig, vastberaden, sluw en opgelucht. Ogen, wenkbrauwen en mond bewegen samen.
3. **Handen:** open, vuist, wijzen, iets vasthouden.
4. **Bewegingen**, elk als vloeiende lus of korte actie: stilstaan en ademen, lopen, rennen, omdraaien, wijzen, schrikken, zitten, paardrijden en een zwaard trekken.
   - Bij lopen en rennen: voeten glijden niet, knieën buigen, armen zwaaien tegengesteld en het lichaam veert mee. Controleer van voren en van opzij.

## Deel 2 · Hetzelfde poppetje als vier personen
Voor, driekwart en zij, plus één typische houding:

| Persoon | Uiterlijk | Houding |
| --- | --- | --- |
| **Genghis Khan** | Bontmuts, deel-jas, lamellenharnas (rond 1200), dunne snor en sikje | Te paard, rustig vooruitkijkend |
| **Napoleon** | Zwarte steek dwars op het hoofd, donkergroen of blauw uniform, grijze overjas | Hand in het vest |
| **Willem van Oranje** | Plooikraag, donker wambuis, kalotje, kort baardje (circa 1580) | Hand op een brief |
| **Mehmed II** | Grote witte tulband, rode kaftan met bont, volle baard (circa 1453-1480) | Wijst naar een stadsmuur |

Controleer kleding met portretten uit of kort na de tijd zelf en noteer de bronnen. Respectvol tekenen, geen karikatuur.

## Techniek
- Eén skelet en één set bewegingen. Kostuums zijn losse onderdelen die op elk lichaamsdeel klikken, zodat elke beweging met elk kostuum werkt.
- Een nieuwe persoon toevoegen mag alleen een nieuw kostuumbestand kosten, geen nieuwe animatie.
- Test elk kostuum tijdens lopen: niets steekt door de kleding heen, en jas en mantel bewegen mee.
- Bewaar de code als herbruikbare set in `Code/`, met een korte README.

## Oplevering
1. `Character-sheet-3D-basis.png`: aanzichten, gezichten en handen.
2. `Character-sheet-3D-personen.png`: de getekende jongen, de 3D-basis en de vier personen naast elkaar.
3. `Bewegingen-v1.mp4`: 20-30 s, 1080 × 1920, zonder geluid. Alle bewegingen na elkaar, daarna de vier personen die lopen.

Stop daarna. Geen script en geen video. Quinten beoordeelt. Na akkoord wordt dit de vaste stijl in AGENTS.md en vervangt het de 2,5D-regel.

## V1 · ter beoordeling door Quinten

- [Basis](Character-sheet-3D-basis.png) met vier aanzichten, twaalf reacties en vier handstanden.
- [Personen](Character-sheet-3D-personen.png) met originele tekening, basis, vier kostuums, aanzichten en houdingen.
- [Stille bewegingsproef](Bewegingen-v1.mp4) met negen acties en vanaf 21 s de vier loopproeven. [Code en bronnen](Code/README.md).
- Controle van profiel, houding, kostuums, loopfasen en zwaard via renders en beeldreeksen. Playwright heeft de proef afgespeeld en 58 steekproeven gecontroleerd, geen zwarte beelden. Chrome meldde één overgeslagen afspeelframe. FFmpeg decodeerde foutloos alle 870 frames, H.264, 1080 × 1920, 30 fps, 29 s, zonder geluid. Geen handmatige beoordeling op normale afspeelsnelheid.
- Wacht op Quintens oordeel. De stijlregel blijft ongewijzigd. Geen verhaalproductie gestart.

## V1.1 · haarcorrectie
Op verzoek van Quinten de twee punten boven op het hoofd verwijderd uit rig.js en beide sheets. De lok op het voorhoofd blijft. De vier hoofddeksels verborgen de punten al. De al gerenderde Bewegingen-v1.1.mp4 hoeft niet opnieuw beoordeeld te worden. V1-sheets en rig bewaard in QA/V1-original.

## Akkoord Quinten · 21 december 2026
V1.1 met gladde kruin is de vaste basis voor alle volgende producties. Alleen het kostuum wisselt. Vastgelegd in AGENTS.md. Dit akkoord vervangt de eerdere wachtstatus.
