# What if you were the real Dracula? (Vlad the Impaler)

Video 8 · fase: **Live op alle drie** (gecontroleerd 22 december, 16.05 uur) · dinsdag **22 december 2026, 16.00 uur (Amsterdam)** op Instagram, YouTube en TikTok.

**Bewerking Codex afgerond.** Ingepland door Claude op 21 december:
- Instagram: wachtrij-id 4a90e04e-91b4-4ba6-a932-2a9076628d2c, eerste reactie gaat automatisch mee. Live: https://www.instagram.com/reel/DhQUysstYHf/, reactie staat vast.
- YouTube: https://youtube.com/shorts/Nwb9KxUCAwM. Live, niet zichtbaar in Rusland (muziekclaim). Reactie geplaatst en vastgezet: "Hero or monster? Tell me where you're from and what you learned about him."
- TikTok: live, zichtbaar voor iedereen. Geen reactie.

## V1.1 · correcties (Quinten en Claude, 21 december, 17.10 uur)
Verhaal, volgorde, tijden, muziek en omslag van V1 blijven staan. Verander alleen dit. Lever `Exports/Vlad-IG-v1.1.mp4` uiterlijk **22 december 12.30 uur**. Gaat bij tegenspraak vóór de rest van dit dossier en vóór de tekststijl in AGENTS.md.

### 1. Nieuwe tekststijl: strak wit, zwart en oranje
[Voorbeeld op onze eigen beelden](QA/voorbeeld-tekststijl.jpg). Zelfde plek en opbouw als nu, andere letter. Geen EB Garamond, cursief of goud meer.
- **Letter:** Montserrat (Google Fonts, OFL), gewicht 700 en 800. Laad lokaal en controleer dat hij echt gebruikt wordt.
- **Rand:** #1C1A16, 8 px `-webkit-text-stroke` met `paint-order: stroke fill`. Bij het kleine label 5 px. Geen zachte schaduw.
- **Label:** 26 px, 700, hoofdletters, letterafstand 3 px, wit.
- **Waarde:** 84 px, 800, letterafstand -2 px, wit. Maximaal 640 px breed.
- **Pil:** #EE7A3E, tekst #1C1A16, 25 px, 700, geen rand.
- **Onderschrift:** rechtop, 58 px, 800, regelhoogte 1,2, letterafstand -1 px, wit, gecentreerd rond y 1330. Eén woord in oranje #EE7A3E. Kleine letters blijven, geen hoofdletterzinnen. Oproep 52 px.
- De tekst op 47-51,5 s valt nu weg op het witte papier. Laat het papier hoger eindigen, zodat het onderschrift op het donkere bureau staat.

### 2. Beeld, op volgorde van belang
1. **36-40 s, het bos van staken (moet beter).** Dit is het hoogtepunt, maar je ziet nu grijze mist die steeds leger wordt. Maak de staken donker en duidelijk, met grote silhouetten vooraan, rijen erachter en een laag die in de mist verdwijnt. Zet Mehmed klein en van achteren op de voorgrond voor de schaal. Twee shots: 2 s laag tussen de staken, dan 2 s omhoog tot ze de hele horizon vullen. Het beeld moet aan het einde voller zijn dan aan het begin. Nog steeds geen lichamen.
2. **0-2,5 s, de schaduw.** Die leest nu als een blok met een oog. Maak één effen, herkenbaar silhouet: muts, lange krullen en brede mantel. Geen lichte ovaal of los snorretje. Houd het hele gezicht van de jongen in beeld, want na 1,5 s loopt het links uit het kader. Zelfde schaduw op 51,5-55,5 s.
3. **6,5-12,5 s, zes seconden zonder gezicht.** Hier haken mensen af. Laat 6,5-8 s het paard zonder ruiter zien en 8-9,5 s de jongen die het nieuws hoort en schrikt. Laat 9,5-11 s de schep zien en 11-12,5 s zijn gezicht dat van verdriet naar woede gaat. Alle vier de cuts blijven op de beat. De mantel op 6,5 s is nu een roze vlek: donkerrood, met plooien en een gesp.
4. **20,5-24,5 s, het diner.** We zien alleen achterhoofden van identieke mannen. Draai de camera, zodat drie edelen met eigen gezicht, muts en kleur lachen. Bij het dichtslaan van de deuren stoppen ze en kijken ze naar Vlad.
5. **40-43,5 s, de cel.** Hij draagt nog zijn vorstenkleding. Muts af, sober hemd, stoppels. Elke nieuwe rij streepjes maakt zijn haar langer en grijzer.
6. **2,5-6,5 s, zijn vader** lijkt op een wachter. Geef hem een eigen mantel en hoofddeksel en laat hem één keer omkijken.
7. **Muts en tulband onder de tekst.** Op 26,5-31 s loopt de waarde over het hoofddeksel. Zet de camera iets verder weg of lager.
8. **Vlads haar** lijkt op vlechten van worst. Maak er losse golvende krullen van, ook op de omslag als dat zonder andere wijzigingen kan.
9. **16,5-20,5 s, zijn terugkeer** is nu één stilstaand shot. Laat eerst 1,5 s de deuren openvliegen met zijn silhouet in de sneeuw en ga dan naar het gezicht. Vastberaden, geen glimlach.
10. **47 s, de vleermuis** is bijna onzichtbaar. Donkerder tegen een lichtere bliksemlucht, en hij fladdert.

Is er te weinig tijd, dan gaan punt 1 tot en met 4 en de tekststijl voor.

### 3. Controle
Herhaal de controle op telefoonformaat, de beatmeting en het geluid. Bekijk 0, 9, 22, 38 en 49 s apart. Daarna pas opleveren aan Quinten.

## Wat je maakt
Eén leven van kind tot dood in 55,5 s, in dezelfde vorm als [Genghis Khan V2.1](../2026-12-21%20-%20Genghis%20Khan/DOSSIER.md). Hergebruik de code uit `../2026-12-21 - Genghis Khan/Code` (tekstlaag hud21, montage, beatmeting, mix21, vuur, ruiters, leger) en het vaste 3D-poppetje uit ThreeJS-Basis. Kopieer naar een eigen `Code/`-map en laat het Genghis-dossier ongemoeid.

- 1080 × 1920, 30 fps, 55,5 s, nooit langer dan 58 s. Geen stem.
- Amour plastique, zelfde lokale bestand en startpunt als V2.1 (31,01 s). Alle cuts op het 120 BPM-raster, dus op hele en halve seconden. Meet dit na.
- Geluidseffecten onder de muziek. Geen wind- of ruisbed.
- Tekst exact als Genghis V2.1, punt 2: EB Garamond, linksboven label, waarde en oranje pil, onderin cursief met één gouden woord. Geen dikke hoofdletters in de video.
- Frame 0 beweegt meteen en toont de hele vraag.
- **De oproep staat helemaal aan het einde** (Quinten, 21 december). Niet meer rond 75%.

## Verhaal en tekst
**Vet** = gouden woord.

| Tijd | Label | Waarde | Pil | Onderschrift | Beeld |
| --- | --- | --- | --- | --- | --- |
| 0-2,5 | future prince | a hostage | 1440s | What if you were the real **Dracula**? | De jongen dicht op de camera in een hoge, donkere paleisgang met fakkels, bange blik. Op de muur achter hem groeit een reusachtige schaduw van een volwassen man met mantel en snor. Camera duwt in. |
| 2,5-6,5 | age | ~11 | Ottoman court, 1442 | your father goes home **without** you | Zonnige binnenplaats. Zijn vader rijdt door de poort weg, de poort valt dicht. Daarna: Vlad en zijn kleinere broertje Radu alleen op het grote plein. |
| 6,5-9,5 | year | 1447 | Wallachia | your father is **murdered** | Nacht, moeras en mist. Alleen een paard zonder ruiter en een mantel op de grond. |
| 9,5-12,5 | your brother | Mircea | reported | they bury him **alive** | Grijze ochtend, een schep in verse aarde. Eén beweging in de aarde, dan cut. Geen lichaam. |
| 12,5-16,5 | first reign | 2 months | 1448 | you take the throne, then **lose** it | **Tweede haak, met een grap.** De tiener gaat trots op een te grote troon zitten. De troon kantelt, zijn muts rolt weg, hij rent de deur uit. |
| 16,5-20,5 | year | 1456 | after 8 years | you come **back** for it | Sneeuwstorm in de Karpaten. Deuren vliegen open: de volwassen Vlad, nu met rode muts, lang haar en snor. Muziek opent. |
| 20,5-22,5 | the nobles | invited | a chronicler's story | you ask them to **dinner** | Warme feestzaal, lange tafel, lachende edelen. Vlad aan het hoofd glimlacht niet. |
| 22,5-24,5 | the doors | locked | a chronicler's story | it's a **trap** | De deuren slaan dicht, het lachen stopt, alle hoofden draaien naar Vlad. |
| 24,5-28,5 | the sultan | Mehmed II | 1462 | he comes with a huge **army** | Fel daglicht, brede rivier, eindeloze rijen tenten en ruiters. Mehmed te paard, waardig en sterk. |
| 28,5-31 | 17 June | night attack | 1462 | you hit his camp in the **dark** | Fakkels en omvallende tenten, Vlad galoppeert recht op de camera af. |
| 31-33 | the sultan | survives | 1462 | you **miss** him | Vlad rijdt de grote tent binnen: leeg. Verraste blik. |
| 33-36 | your capital | silence | Târgoviște | then his army **stops** | Mist. Mehmed trekt aan de teugels, zijn mannen staan stil en kijken omhoog. Wij zien nog niet waarnaar. |
| 36-40 | in front of them | 20,000 stakes | one chronicler's count | even the sultan is **shocked** | De camera draait en stijgt: een eindeloos bos van staken als silhouet in de mist. |
| 40-43,5 | prisoner | ~12 years | Hungary | your own ally locks you **up** | Koele torencel, streepjes op de muur. Zijn haar wordt langer. Een ratje kijkt mee. |
| 43,5-47 | age | ~45 | winter 1476-77 | you're killed. your head goes to the **sultan** | Sneeuwveld bij schemering. Alleen zijn rode muts in de sneeuw, een ruiter rijdt weg met een gesloten kist. |
| 47-51,5 | London | 1897 | Bram Stoker | a writer borrows your **name** | Kaarslicht, regen op het raam. Een schrijver zet de titel "Dracula" op papier. Een vleermuis vliegt langs het raam. |
| **51,5-55,5** | your legend | never died | *(geen pil)* | **Comment HISTORY and I'll send you his full story** | Oproep. Dezelfde gang en schaduw als in frame 0, nu staat de volwassen Vlad er en stapt de schaduw langzaam uit de muur. De beweging sluit aan op frame 0, zodat de video rondloopt. |

- YouTube en TikTok: zelfde video, laatste onderschrift "His full story is in **Histora**. Link in bio".
- De tekst verklapt nooit wat het beeld nog moet laten zien. Let extra op 33-40 s.
- **Doorstuurmomenten:** de val op 20,5-24,5 s en de staken op 33-40 s.

## Kostuum en leeftijd
- Volwassen Vlad volgens het bekende portret in Schloss Ambras: rode muts met parelband en ster, lange donkere krullen, brede snor, rode jas met bontkraag. Maak hiervoor één los `vlad.js`.
- Zelfde poppetje, gezicht en bruine lok. Kind: klein, eenvoudige tuniek, geen snor. Tiener: groter, dun snorretje. Vanaf 1456 het volledige kostuum. Na de cel wat grijs in het haar.
- Mehmed: gebruik `mehmed.js`, met een kortere en donkere baard (hij was 30).

## Grenzen
- **Geen bloed, lichamen of herkenbare slachtoffers.** Staken alleen als verre silhouetten in mist. Geen marteling in beeld.
- Mehmed en de Ottomanen zijn een serieuze tegenstander, nooit de grap. Geen religieuze symbolen, geen spot met geloof.
- Vlad is geen vampier: geen hoektanden en geen bloed drinken. De knipoog zit alleen in schaduw en vleermuis.

## Omslag
- Wit **WHAT IF YOU WERE**, oranje (#EE7A3E) **THE REAL DRACULA?** Vaste letter en rand.
- **De hele titel, inclusief rand, tussen y 320 en 1600.** Het Instagram-raster toont alleen y 240 tot 1680. Bij Genghis viel de bovenste regel weg. Controleer de omslag op die uitsnede.
- Beeld: volwassen Vlad dicht op de camera, strenge blik, grote schaduw achter hem.

## Feiten
Codex controleert ze en legt bronnen vast in `Bronnen.md`. Klopt een kaart niet, pas de tekst dan zo klein mogelijk aan en meld het.

- **Geboren rond 1431**, jaar onzeker. Daarom "~11" en "~45".
- **1442:** Vlad en Radu achtergelaten als gijzelaars bij sultan Murad II. Sommige bronnen noemen 1443. [Medievalists.net](https://www.medievalists.net/2020/10/vlad-iii-tepes-dracula/), [Live Science](https://www.livescience.com/40843-real-dracula-vlad-the-impaler.html)
- **1447:** vader Vlad II gedood. Broer Mircea volgens de overlevering verblind en levend begraven. [Mircea II](https://en.wikipedia.org/wiki/Mircea_II_of_Wallachia)
- **1448:** eerste regering, ongeveer twee maanden. In 1456 terug op de troon.
- **Feestmaal:** verhaal van Chalkokondyles en latere Roemeense overlevering, niet bewezen. Daarom de pil "a chronicler's story".
- **17 juni 1462:** nachtaanval op het kamp, Mehmed overleeft. [Night attack at Târgoviște](https://en.wikipedia.org/wiki/Night_attack_at_T%C3%A2rgovi%C8%99te). Dat Vlad een lege tent binnenrijdt is onze verbeelding: controleer het verloop, en zet het in de beschrijving als "dramatized".
- **20.000 staken:** alleen van Chalkokondyles. [Mental Floss](https://www.mentalfloss.com/article/502283/when-vlad-impaler-repelled-invasion-forest-corpses). Zeg nergens dat de sultan daarom omkeerde, dat is omstreden.
- **Gevangenschap:** vanaf 1462 door Matthias Corvinus, ongeveer twaalf jaar volgens ons app-verhaal. Nog te controleren door Codex.
- **Dood:** eind december 1476 of begin januari 1477. Hoofd naar Constantinopel. [Vlad the Impaler](https://en.wikipedia.org/wiki/Vlad_the_Impaler)
- **Stoker:** vond de naam in het boek van William Wilkinson en wist waarschijnlijk weinig van Vlad. Daarom "borrows your name", niet "based on you". [Gizmodo](https://gizmodo.com/no-bram-stoker-did-not-model-dracula-on-vlad-the-impal-1648969679)
- **Dracula** betekent zoon van Dracul. Vlad gebruikte die naam zelf.

App-verhaal: "Vlad the Impaler" (Middeleeuwen), `src/content/verhalen/middeleeuwen/personen.ts`.

## Controle vóór je oplevert
1. Op telefoonformaat: geen tekst over gezichten, alles leesbaar binnen de tijd. Let op de kaarten van 2 s.
2. Het vuur blijft puntig en flakkerend, zoals in Genghis V2.1.
3. Vlad kijkt trots op 16,5 s en verrast op 31 s. Niemand glimlacht bij een sterfscène.
4. Geluid rond −14 LUFS, piek onder −1,5 dBTP. Cuts gemeten op de beat.
5. De donkere scènes blijven leesbaar op een telefoon met lage helderheid.

## Oplevering
Eerst alleen `Exports/Vlad-IG-v1.mp4` en `omslag.png` voor Quinten. Na zijn akkoord:
- `final.mp4` (Instagram) en `final-yt-tiktok.mp4`. **Geen aparte TikTok-versie zonder lied.**
- Uploadkopieën in `Publicatie/`, zodat Claude niet hoeft te wachten:
  - `ig-upload.mp4`: H.264, maximaal 35 MB.
  - `yt-tiktok-upload.mp4`: HEVC met tag hvc1, **maximaal 9,5 MB**.
  - `omslag-upload.jpg`: 1080 × 1920.
- [post.md](post.md) staat klaar. Pas alleen aan wat door de feitencontrole verandert.

## Evaluatie
Meten na 24 uur en 7 dagen. Vergelijk met Genghis Khan: views, delen, kijktijd en het aantal HISTORY-reacties.

## Instagram V1 · ter beoordeling bij Quinten

[Video](Exports/Vlad-IG-v1.mp4) · [Omslag](omslag.png) · [Raster](QA/raster.png) · [Feitencontrole](Bronnen.md) · [Post](post.md)

- De kaarten in QA/v21/cards.json zijn de actuele versie. De tabel hierboven is de oorspronkelijke opdracht. Wijzigingen voor onzekerheden zijn c. 1442, ~2 months, later tradition, 16–17 June, ~20,000 stakes en taken prisoner / 1462 / Hungary. Lege tent expliciet als dramatisering vermeld. De cel staat voor het begin van de gevangenschap. Het boek en de pen staan voor Stoker. Het slot springt terug van de volwassen Vlad naar het kind.
- 1080 × 1920, H.264/AAC, 30 fps, 1.665 frames, 55,500 s. Playwright 111 beelden zonder vlaggen. −14,2 LUFS, −2,3 dBTP. Muziekstart 31,01 s. [Beatmeting](QA/beat.txt) 120 BPM. Extra cameracuts op 4,5 en 26,5 s. [Overgangen](QA/cuts.jpg) en [beeldverschillen](QA/motion.txt) gecontroleerd op gedecodeerde frames. Geen handmatige afspeelcontrole met geluid op een telefoon.
- Frame 0 volledige vraag. Oproep alleen op frames 1545 t/m 1664. Omslag gecontroleerd op 3:4. Titel en rand binnen y 320–1600.
- Eigen codekopie met Code/dracula.js, vlad.js, rev21.cjs, hud21.cjs, mix21.py, export.py. De overige Genghis-scripts zijn referentie. Voor een revisie de gewijzigde frames renderen met node rev21.cjs begin eind (exclusief) vanuit Code. Kies in export.py een nieuwe versienaam. Het extra frame 1665 is de PNG-omslag.
- Wacht op akkoord of tijdcodes. Geen overdracht, definitieve bestanden, andere kanaalversies of uploadkopieën gemaakt.


## V1.1 · opgeleverd op 21 december

[Instagram V1.1](Exports/Vlad-IG-v1.1.mp4) · [Telefoonformaat op 0, 9, 22, 38 en 49 s](QA/v11/phone.jpg) · [Overgangen](QA/v11/cuts.jpg) · [Beatmeting](QA/v11/beat.txt) · [Audiocontrole](QA/v11/export.txt)

Alle tien beeldpunten aangepast. De nieuwe reacties beginnen op 8 en 11 s, de close-up op 18 s en het tweede stakenshot op 38 s. De omslag van V1 bleef ongewijzigd omdat opnieuw renderen ook de schaduw en kadrering zou veranderen. De nieuwe krullen zitten in de film. De 17 kaarten hebben dezelfde woorden, accentwoorden en starttijden als V1. Chrome bevestigt lokaal Montserrat Bold en ExtraBold in QA/v11/fonts.json.

55,5 s, 1.665 frames, 1080 × 1920, H.264 en AAC. Audiostream identiek aan V1. 120 BPM, nul frames rasterafwijking. Playwright 111 beelden zonder waarschuwingen, −14,2 LUFS. Beoordeeld met gedecodeerde beeldreeksen en uitsneden op telefoonformaat. Geen afspeeltest op een fysieke telefoon.

Gebruik voor revisies Code/film11.js, vlad11.js, render11.cjs, hud11.cjs en export11.py met nieuwe versie- en cachepaden. Wacht op Quintens akkoord of tijdcodes.


## Definitieve oplevering na akkoord V1.1

[Instagram](final.mp4) en [YouTube/TikTok](final-yt-tiktok.mp4) hebben tot 51,5 s dezelfde videostream. De 120 dinerframes hebben warmer kaarslicht. De [omslag](omslag.png) heeft de nieuwe krullen en effen schaduw met de eerdere titelinstellingen. [Post](post.md) ongewijzigd.

- [Instagram-upload](Publicatie/ig-upload.mp4) H.264, 31.550.248 bytes.
- [YouTube/TikTok-upload](Publicatie/yt-tiktok-upload.mp4) HEVC hvc1, 9.121.740 bytes.
- [JPEG](Publicatie/omslag-upload.jpg) 1080 × 1920.
- [Controle](QA/master/check.txt). Vier keer 55,5 s, 1080 × 1920, 30 fps en dezelfde AAC als V1.1. Playwright 111 beelden per bestand, geen zwarte beelden, −14,2 LUFS. Alleen de HEVC-upload geeft de verwachte codecwaarschuwing van de H.264-controle. FFprobe bevestigt HEVC met hvc1.
- Geen publicatie of verzending uitgevoerd. Na bevestiging de platformlinks registreren.

### 24-uursmeting (23 december 2026, 16.03 uur; Instagram-statistiekscherm rond 16.12 uur)

| | Views | Gem. kijktijd | Likes | Reacties | Gedeeld | Bewaard | Volgers |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Instagram | 9.593 (16.12: 9.612) | 29,3 s (53%) | 291 | 10 | 47 | 71 (16.12: 72) | 12 |
| YouTube | 1.863 | niet uitgelezen | 23 | 4 | | | |
| TikTok | 232 | niet beschikbaar | 16 | 0 | 0 | 1 | |

- Instagram: bereik 7.579, 99% niet-volgers. Volgers = volgers uit deze reel (statistiekscherm).
- Genghis Khan ter vergelijking, na 48 uur: 2.796 views, 22,7 s (41%), 13 keer gedeeld, 26 bewaard, 106 likes, 9 reacties.
- HISTORY-reacties op Instagram: minstens 2 zichtbaar (verborgen reacties niet geopend).

