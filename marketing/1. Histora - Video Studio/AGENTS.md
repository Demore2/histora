# Histora Video Studio

Handleiding voor wie hier een video maakt (Claude of Codex). Praat Nederlands met Quinten. Schermtekst, titels en captions zijn Engels. Lees daarna alleen [STATUS.md](STATUS.md) en het dossier van je video.

**Houd dit bestand kort.** Verandert een regel, vervang hem dan. Stapel geen versies en datums. Wat alleen voor één video geldt, hoort in dat dossier. De lange versie tot 21 december 2026 staat in git (commit b67b37f3).

## Taakverdeling
- **Claude bouwt alle video's** (Hannibal goedgekeurd op 22 december 2026). Start met de `Code/`-map van Kerstbestand 1914 en pak voertuigen, wapens, gebouwen en schepen uit de [3D-bibliotheek](05%20-%203D-Bibliotheek/README.md).
- Quinten kiest of keurt het onderwerp en beoordeelt de hele video. Claude plant en publiceert, alleen na zijn uitdrukkelijke opdracht.
- Werk nooit met twee tegelijk in één dossier.

## Werkwijze
1. Controleer de feiten en schrijf script en shotlijst in het dossier.
2. Maak meteen de hele video met omslag en `post.md`. Leg geen losse beelden of proefjes ter goedkeuring voor.
3. Controleer zelf (zie Controle) en lever de hele video op.
4. Quinten geeft feedback met tijdcodes. Herstel precies dat, render alleen de gewijzigde shots en bewaar de vorige versie.
5. Na akkoord: `final.mp4` (Instagram), `final-yt.mp4` (geen TikTok meer), `omslag.png` en `post.md`. Zet een blijvende les hier als vaste regel.

## De serie: "What if you were...?"
- **Eén persoon, één heel leven**, van kind tot dood, in 13 tot 18 korte momenten. Een gewoon mens in een grote gebeurtenis mag ook, van begin tot eind.
- **55 tot 57 seconden**, nooit langer dan 58.
- **De kijker is die persoon.** Jij-vorm. Het poppetje wordt zichtbaar ouder.
- **Geen stem.** Amour plastique vanaf 31,01 s in het lokale bestand. Alle cuts op het raster van 120 BPM, dus op hele en halve seconden.
- Kies bekende namen die mensen verdelen en waar direct gevaar in zit. Geen Hitler, geen metgezellen van de profeet. Controleer of het verhaal in de app staat.

### Verhaal
- Frame 0 beweegt meteen en toont de openingsvraag met het grootste gevaar of de vreemdste tegenstelling.
- Een tweede haak tussen 12 en 18 s. Tussen 25 en 50% gaat iets mis. De grote wending valt tussen 50 en 70%.
- Houd één rode draad vast. Elk moment verandert iets. Een rij losse feiten is geen verhaal.
- Eén droge grap, en minstens één moment dat mensen willen doorsturen.
- **De tekst verklapt nooit wat het beeld nog moet laten zien.**
- **De oproep staat alleen aan het einde**, in de laatste 2,5 s, op een donkere laag over het bewegende beeld van frame 0. Het feit dat blijft hangen komt er direct vóór.
  - Instagram: "Comment HISTORY and I'll send you his full story"
  - YouTube: "His full story is in Histora. Link in bio"

### Feiten en grenzen
- Gebruik betrouwbare bronnen, liefst de oude bron plus een specialist. Bewaar vindplaatsen in `Bronnen.md`.
- Zet "~", "reported" of "a chronicler's count" bij onzekere gegevens. Verzin geen citaten of exacte aantallen. Noem gedramatiseerde momenten in de caption.
- Geen bloed, lichamen of marteling in beeld. Geen spot met geloof. Tegenstanders zijn serieus, nooit de grap.

## Beeld

### Poppetje: vast 3D-model V1.1
- Gebruik altijd [rig.js, motion.js en props.js](01%20-%20Character%20Sheet%20en%20Branding/ThreeJS-Basis/Code/README.md). Bekijk de [basis](01%20-%20Character%20Sheet%20en%20Branding/ThreeJS-Basis/Character-sheet-3D-basis.png) en de [kostuums](01%20-%20Character%20Sheet%20en%20Branding/ThreeJS-Basis/Character-sheet-3D-personen.png).
- **Alleen het kostuum wisselt.** Hoofdvorm, ogen, huid, sproeten, bruine lok en ledematen blijven gelijk. De oranje sjaal hoort alleen bij de basisoutfit.
- Phoxy is de appmascotte en speelt hier niet mee.
- Geef omstanders een eigen gezicht, kleding en timing. **Niemand lijkt op de hoofdpersoon**, en in één shot staan geen twee dezelfde.
- Een leger bestaat uit hetzelfde poppetje op dezelfde schaal (`bake()`), nooit uit losse kleinere poppetjes.

### Beweging
- **Vallen gaat met echte zwaartekracht** (feedback op Genghis). Eerst uit balans, dan een boog met draaiing, losse armen en benen, een klap met stof, een stuiter en uitglijden. Nooit in de lucht hangen of stijf omkiepen als een plank. Gebruik `fall()` uit `02 - In productie/2026-12-23 - Hannibal/Code/lib.js`.
- In elk shot gebeurt iets. Blik, wenkbrauwen, mond en lichaam reageren vóór of tijdens de handeling.
- Voeten staan op de grond en glijden niet. Handen raken wat ze vasthouden. Niets steekt door iets anders heen: geen arm in steen, geen dier door een mens. Volg een voorwerp van oppakken tot neerkomen.

### Decor en camera
- Elke scène een eigen plek, tijdstip en kleur, met diepte in lagen, een herkenbare lichtbron en slagschaduw.
- **Landschap en licht maken het verhaal** (feedback op Hannibal V1): echte bergen, gras, bomen, wolken, sneeuw en ijs, met duidelijk zon- of maanlicht. Begin met `env.js` en `sets.js` uit `02 - In productie/2026-12-23 - Hannibal/Code/`. Alles hangt of staat ergens aan vast.
- Controleer de grondhoogte onder de poppetjes (`massif(..., {keep})`); open de pagina met `#dbg` voor de getallen.
- Gezichten zijn het helderste grote vlak.
- Wissel totaal, gezicht, voorwerp en hoog of laag standpunt af. Gemiddeld 2 tot 3 s per shot. Toon geen kader twee keer.
- Film het hoogtepunt van dichtbij en laat het voller eindigen dan het begint.
- Linksboven staat alleen een jaartal, aantal of kort feit. Onderin staat één hele, kloppende zin die je ook zonder linksboven begrijpt. Laat een zin nooit linksboven beginnen en onderin doorlopen.
- Geen oranje haarlok op het poppetje: gebruik `rig.js` van Stalin (26 december).
- Houd hoofden en hoofddeksels onder de tekst linksboven en gezichten boven het onderschrift.
- De Master Shorts kit geeft methodes voor licht en natuur. Hij staat buiten git en mag nooit gedeeld worden.

### Tekst in de video
Montserrat, lokaal geladen, rand #1C1A16 van 8 px (label 5 px). Geen cursief, goud, geel, kleurverloop of zinnen in hoofdletters.

| Onderdeel | Stijl |
| --- | --- |
| Label linksboven | 26 px, 700, hoofdletters, wit |
| Waarde (leeftijd, jaar, getal) | 84 px, 800, wit, maximaal 640 px breed |
| Pil | oranje #EE7A3E, tekst #1C1A16, 25 px, 700 |
| Onderschrift rond y 1330 | 58 tot 60 px, 800, wit, één woord oranje |

### Omslag
Wit "WHAT IF YOU WERE", daaronder groot in oranje de naam, met donkere rand. De hele titel staat tussen y 320 en 1600, want het raster van Instagram toont alleen y 240 tot 1680. De omslag is een los bestand en komt niet in de video.

## Geluid
- Muziek voorop, met een echt opgenomen effect per duidelijke actie. Kies CC0 en noteer de bron.
- Geen wind- of ruisbed en geen synthetisch rengeluid; dat deed pijn aan zijn oren.
- Rond -14 LUFS, piek onder -1 dBTP. Claude kan niet horen: meet het en zeg dat erbij.

## Techniek en controle
- 1080 × 1920, 30 fps, H.264 en AAC. Eigen `Code/`-map per video. Splits lange renders in twee of drie delen tegelijk.
- Voer voor elke export uit: `node tools/playwright/review.cjs "<video.mp4>" "<nieuwe map>"`. Bekijk `index.html` en `metrics.txt`.
- Bekijk van elk snel moment ook opeenvolgende beelden, vooral bij vallen, botsen en overgangen.
- Zeg eerlijk wat je niet in beweging hebt gezien of niet hebt gehoord.

## Mappen
- `01` character sheet en branding · `02 - In productie` één map per video (`JJJJ-MM-DD - Onderwerp`, kopieer `_Sjabloon`) · `03 - Gepost` pas nadat Quinten bevestigt dat de video live staat · `04` onderzoek · `05` 3D-bibliotheek.
- `post.md` bevat Engelse titel, captions en hashtags, een eerste reactie voor Instagram en YouTube, en een geschatte slagingskans.
- **Vraag standaard wie de volgende moet zijn: "Who should you be next?"** Als laatste zin van elke caption (vóór de hashtags) en van de vastgezette reactie op Instagram en YouTube. Niet in de video: daar blijft één oproep staan. Kies je een naam uit de reacties, noem dat dan in de caption van die video.

## Meten
Na 24 uur en 7 dagen: views, bleef kijken, kijktijd, delen, HISTORY-reacties en nieuwe volgers. Verbeter per video één zwak punt. Eén meting is een vermoeden, nog geen regel.
