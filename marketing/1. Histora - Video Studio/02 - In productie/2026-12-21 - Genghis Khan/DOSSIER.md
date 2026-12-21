# What if you were Genghis Khan?

Video 7 · 21 december 2026 · fase: **V2.1 goedgekeurd en klaar voor Claude** · beoogd **vandaag, 21 december 2026, 16.00 uur (Amsterdam)** op Instagram, YouTube en TikTok. Overdracht aan Claude uiterlijk 15.00 uur.

## Overdracht aan Claude · V2.1 goedgekeurd door Quinten

**Actieve bewerker** Claude. Codex is klaar. Doeltijd maandag 21 december 2026 om 16.00 uur Amsterdam voor alle drie de kanalen. Planning nog te bevestigen.

| Kanaal | Upload | Actie |
|---|---|---|
| Instagram | [final.mp4](final.mp4) | Muziek zit erin. Gebruik de HISTORY-caption en controleer de automatische reactie. |
| YouTube Shorts | [final-yt.mp4](final-yt.mp4) | Muziek zit erin. Gebruik de YouTube Shorts description en controleer de profielkoppeling. |
| TikTok | [final-tiktok-zonder-lied.mp4](final-tiktok-zonder-lied.mp4) | Alleen effecten. Voeg Amour plastique in TikTok zelf toe vanaf 31,01 s in het nummer. Behoud de effecten en controleer de beat en profielkoppeling. |

[Omslag](omslag.png) · [Titel, captions, hashtags en reacties](post.md). Gebruik de volledige YouTube Shorts description zonder de eerdere losse notitie opnieuw toe te voegen. Volgens dit dossier krijgen Instagram en YouTube de aangegeven reactie, TikTok geen. Noteer de planning en na live de links per kanaal. Laat het dossier tot bevestiging van Quinten in productie.

**Planning 21 december 2026, 16.00 uur (Claude)**
- Instagram: gepland in de wachtrij, id 42a38d4a-cc2e-4a1c-9775-7d871e7428b6, eerste reactie wordt automatisch geplaatst.
- YouTube Shorts: gepland, https://youtube.com/shorts/MM-ls919swo. Reactie plaatsen en vastzetten na live.
- TikTok: gebruikt op verzoek van Quinten de YouTube-versie met ingebakken lied, dus niet de versie zonder lied. Door Quinten zelf ingepland.

**Live, gecontroleerd 21 december 2026, 16.16-16.20 uur:** Instagram https://www.instagram.com/reel/DhNwA4fhbYM/ (reactie vastgezet), YouTube https://youtube.com/shorts/MM-ls919swo en TikTok (openbaar, omslag goed).

De drie definitieve bestanden zijn via SHA-256 vergeleken met de goedgekeurde exports en zijn byte voor byte gelijk. Ook de omslag is gelijk aan V2.

## V2.1 · technische controle · 21 december 2026

[Instagram](Exports/Genghis-Khan-IG-v2.1.mp4) · [YouTube](Exports/Genghis-Khan-YT-v2.1.mp4) · [TikTok zonder lied](Exports/Genghis-Khan-TikTok-v2.1-zonder-lied.mp4) · [Ongewijzigde omslag](omslag.png) · [Post](post.md)

- De opening beweegt direct. De titel staat alleen op de losse omslag. De vraag staat vanaf frame 0 volledig in beeld, daarna volgt de teksttabel met de splitsingen op 22 en 26 s. Chrome bevestigt lokaal EB Garamond, Medium en Italic. Bij de beker is de camera iets ruimer voor het watermerk. Vuur, marmot, 1206 en sterfscène aangepast.
- Muziek vanaf 31,01 s. Alle 30 cuts op de maat, geschat faseverschil 2 ms. Elk bestand bevat 1665 frames met correcte tijdstempels in 55,5 s, 1080 × 1920, H.264 en AAC mono. 111 meetbeelden per versie, nergens zwart. Bij de afspeeltest sloeg Chrome één beeld over, in het bestand ontbreekt geen frame.
- Instagram en YouTube −14,2 LUFS, piek −1,6 dBTP. Alleen de 120 beelden van 40–44 s verschillen. TikTok heeft exact het YouTube-beeld met alleen de zachte effecten op −47 LUFS. Dat verklaart de enige automatische waarschuwing. Voeg het lied in TikTok toe vanaf 31,01 s.
- Jaartallen volgens de gevraagde tabel. 1201 volgt de kroniek §§141–143, 1218 verwijst naar de aanleiding in Otrar, 1219–1221 naar de hoofdfase van de invasie. Zie [Iranica over Otrar](https://www.iranicaonline.org/articles/otrar/) en [bronnen V2](Bronnen-v2.md). De titel in 1206 en Jebe als “the Arrow” zijn verkorte lezingen volgens de tabel.
- Code/rev21.js herstelt bij ongewijzigde shots alleen twee tekststroken boven de oorspronkelijke V2-cache. Code/hud21.cjs, assemble21.py, mix21.py en mux21.py verzorgen tekst, compositie, audio en kanaalversies. Technische metingen in QA/v21 en Exports/QA. Watcher gestopt.
- Quinten heeft V2.1 goedgekeurd. Zie de overdracht hierboven.

## Instagram V2 · archief

[Video](Exports/Genghis-Khan-IG-v2.mp4) · [Omslag](omslag-v2.png) · [Post](post.md) · [Feiten](Bronnen-v2.md) · [Shotplan](Shotplan-v2.md) · [Playwright](Exports/QA/Genghis-Khan-IG-v2.mp4-178256087-1797853373612.0776/index.html)

- Alle 15 kaarten, 32 shots, geen stem. Muziek loopt door vanaf 30,01 s. De omslag is frame 0. De vaste titel maakt op 2 s plaats voor de eerste teller. Bij de beker staat AGE 9 linksboven om het gezicht vrij te houden.
- Feitelijke aanpassingen zijn het bevestigen van de titel in 1206, één gedode gezant, geen onbewezen dodental en bijna 800 jaar. De ontsnapping met het blok is de lezing van Weatherford. Zie Bronnen-v2.md voor onderscheid tussen bron en reconstructie.
- Alle 31 cuts op het 120 BPM-raster, gemeten pulsverschil circa 2 ms. Langste shot 2 s. Tweede haak op 17 s, Jebe op 25 s, heerschappij op 29 s, HISTORY op 41 s, slot over het onbekende graf. Ook zonder kaarten op 10 fps gecontroleerd. De muziek is gemeten, niet beluisterd op een fysieke telefoon.
- 56,5 s, 1080 × 1920, H.264, 30 fps en AAC mono. −14,2 LUFS, piek −1,6 dBTP en LRA 1,2 LU. De muziekversie heeft een kleiner dynamisch bereik dan de stemrichtlijn. Playwright 113 meetbeelden zonder waarschuwingen. Chrome liet bij afspelen één frame vallen. FFprobe bevestigt 1695 frames zonder gat of afwijkende tijdstempel. Zie QA/v2/pts.txt, audit.txt en play.txt. Watcher gestopt.
- V2-code in Code/life.js en Code/mix2.py. V1.1 en oudere bestanden behouden. Volgende stap is feedback van Quinten. Nog geen final, kanaalvarianten, publicatie of overdracht.

## V2.1 · laatste correcties (Quinten en Claude, 21 december, 13.05 uur)
Verhaal, volgorde en decors van V2 blijven staan. Verander alleen dit. Lever `Exports/Genghis-Khan-IG-v2.1.mp4` uiterlijk **14.30 uur**.

### 1. Opening: weg met het stilstaande titelbeeld
- Knip de eerste 2,0 s weg. De video begint bij het shot dat nu op 2,0 s start. Maak dat shot 2,5 s lang, zodat de vraag te lezen is.
- Alles daarna schuift 1,0 s naar voren. Totaal 55,5 s. Start het liedje 1,0 s later in het nummer (31,01 s), dan blijven alle cuts op de beat.
- **Vanaf frame 0 beweging:** camera duwt rustig in, de jongen rukt aan het halsblok, het silhouet galoppeert achter hem langs. De vraag staat in frame 0 al volledig in beeld.
- De grote titel "WHAT IF YOU WERE / GENGHIS KHAN?" komt alleen op het losse omslag.png, niet meer in de video.

### 2. Tekst: terug naar de stijl van onze oude What-ifs
Alle dikke hoofdletters met zwarte rand gaan eruit, boven en onder. Exacte waarden uit `G:\History App\marketing\remotion\src\watals\Hud.tsx` (1080 × 1920):
- **Lettertype:** EB Garamond (Google Fonts), gewicht 400 en 500. Laad het lokaal en controleer dat het echt gebruikt wordt.
- **Schaduw** in plaats van rand: `0 2px 14px rgba(0,0,0,.45), 0 1px 2px rgba(0,0,0,.5)`.
- **Linksboven, links uitgelijnd** op x 74, y 210: label 24 px, hoofdletters, letterafstand 4 px, wit 85%. Daaronder de waarde, 104 px, wit, niet in hoofdletters. Daaronder een oranje pil (#EE7A3E, tekst #2A1607, 24 px, volledig rond). Lange waarde: maximaal 640 px breed, dan kleiner.
- **Rechtsboven:** "@gethistora", 24 px, wit 80%, 160 px van rechts, y 214.
- **Onderschrift:** cursief, 64 px, regelhoogte 1,18, wit, gecentreerd, links 80 en rechts 150 px vrij, rond y 1340, twee regels. Kleine letters aan het begin, behalve bij de openingsvraag en namen. Eén woord in goud #F4B860. Woorden verschijnen snel na elkaar (3 frames per woord), behalve in de opening.
- Op lichte beelden (sneeuw, grijze lucht) de schaduw iets sterker als de tekst anders wegvalt.

| Nieuwe tijd | Label | Waarde | Pil | Onderschrift |
| --- | --- | --- | --- | --- |
| 0-2,5 | future emperor | a prisoner | the steppe, 1100s | What if you were **Genghis Khan**? |
| 2,5-6 | age | 9 | Mongolia | your father is **poisoned** |
| 6-9,5 | age | 9 | no father, no clan | your own clan **abandons** you |
| 9,5-13 | food | roots & fish | winter | you dig for food to stay **alive** |
| 13-16 | teenager | captured | by a rival clan | they lock you in a wooden **collar** |
| 16-20 | guards | 1 | Secret History | you hit the guard with it and **run** |
| 20-22 | your wife | kidnapped | Börte | they take your **wife** |
| 22-24 | your wife | kidnapped | Börte | so you come back with an **army** |
| 24-26 | battle | 1201 | Köyiten | an archer shoots your **horse** |
| 26-28 | the archer | Jebe | "the Arrow" | you make him a **general** |
| 28-32 | year | 1206 | ruler of the steppe | they name you **Genghis Khan** |
| 32-36 | year | 1215 | Zhongdu | you take the city now called **Beijing** |
| 36-40 | the shah | kills your envoy | Khwarazm, 1218 | big **mistake** |
| 40-44 | what happens | next? | *(geen pil)* | Comment **HISTORY** and I'll send you his full story |
| 44-48 | his empire | gone | 1219-1221 | cities fall. **countless** people die |
| 48-51,5 | age | ~65 | 1227 | you die. nobody knows exactly **how** |
| 51,5-55,5 | your grave | still missing | nearly 800 years | and they're still **looking** |

De twee splitsingen (20-24 en 24-28 s) zijn nieuw: nu verklapt de tekst de afloop al terwijl zijn vrouw nog wordt meegenomen en hij nog valt. Controleer de jaartallen op de pillen; bij twijfel weglaten.

### 3. Beeld
1. **Vuur** (nu 3,5-5,5 s en 49-52 s): de vlammen lijken op eieren. Maak ze puntig, kleiner en flakkerend, met gloed.
2. **Sterfscène:** de oude Khan glimlacht als hij sterft. Neutrale mond, langzaam sluitende ogen.
3. **1206:** hij kijkt op het grote moment bezorgd (nu 31-33 s). Maak hem trots en vastberaden tot het einde van de scène.
4. **Als er tijd is:** de marmot lijkt op een beer. Kleinere oren, plattere kop, zichtbare tanden.

### 4. Controle
Kijk op telefoonformaat of geen tekst over een gezicht valt, vooral bij 6-9,5 s, 16-20 s en 28-32 s. Meet de cuts opnieuw op de beat. Maak daarna meteen ook `Genghis-Khan-YT-v2.1.mp4` (zelfde video, oproep "His full story is in Histora. Link in bio") en `Genghis-Khan-TikTok-v2.1-zonder-lied.mp4` (oproep als YouTube, alleen effecten), zodat er na akkoord geen tijd verloren gaat.

## Feedback van Quinten op V1.1
V1.1 bleef een hele video hangen op één schot en één grasveld. Dat is grappig, maar niet ons format. **We gaan terug naar "What if you were...": zijn hele leven, van kind tot dood, in één minuut.** De kijker is Genghis. Niet elk onderdeel hoeft erin; kies de sterkste momenten.

**Hergebruik uit V1.1:** steppe en gras, galop, het leger, het tweede gezicht van Jebe, de scène waarin beiden te paard zitten, de belichting en het knippen op de beat. **Weg:** de hook, de omslag, de rij gevangenen en het verhoor.

## Vaste vorm
- **Duur 55-57 s**, nooit langer dan 58 s. Geen stem. Amour plastique loopt door, zelfde lokale bestand als in V1.1.
- **Elke scène een andere plek, leeftijd en lichtsfeer**, circa 4 s per kaart en minstens twee camerastandpunten per kaart.
- **Teller bovenin**, zoals bij onze grootste hits (Atatürk, Baldwin): klein label met daaronder een groot getal of woord, bijvoorbeeld "AGE / 9". Zo ziet de kijker het leven voorbijgaan.
- **Verhaaltekst onderin:** jij-vorm, hooguit 10 woorden, één woord oranje (#EE7A3E), wit met donkere rand. Teller en tekst mogen gezichten nooit bedekken.
- **Hij wordt ouder.** Zelfde poppetje en gezicht. Als kind kleiner, zonder baard, met simpele deel. Als tiener groter. Als jongvolwassene een dunne snor. Vanaf 1206 bontmuts, harnas, snor en sik. Aan het eind grijs haar en een gebogen rug.

## Verhaal in 15 kaarten
| Tijd | Teller | Tekst | Beeld |
| --- | --- | --- | --- |
| 0-3,5 | FUTURE EMPEROR / A PRISONER | **What if you were Genghis Khan?** | Frame 0: de tiener met een zwaar houten halsblok, dicht op de camera, bange blik. Achter hem op een heuvel het reusachtige silhouet van de latere Khan te paard. |
| 3,5-7 | AGE / 9 | your father is **poisoned** | Binnen in de ger bij vuurlicht. Een beker valt en rolt naar de voeten van het kind. |
| 7-10,5 | AGE / 9 | your own clan **abandons** you | Grijze ochtend. De karren rijden weg, een klein jongetje rent erachteraan en stopt. |
| 10,5-14 | FOOD / ROOTS & FISH | you dig for food to stay **alive** | Winter, sneeuw. Grapje: een marmot kijkt hem recht aan, hij kijkt terug, de marmot verdwijnt. |
| 14-17 | TEENAGER / CAPTURED | rivals lock you in a **wooden collar** | Nacht, fakkels. Het blok klapt dicht. |
| **17-21** | GUARDS / 1 | **you hit the guard with it and run** | **Tweede haak.** Een draai, bonk, en hij rent met het blok om naar de rivier. Verstopt in het water, alleen zijn ogen erboven. |
| 21-25 | YOUR WIFE / KIDNAPPED | so you come back with an **army** | Börte wordt meegenomen. Snelle overgang: dezelfde heuvel, nu vol ruiters en maanlicht. |
| 25-29 | AN ARCHER / SHOOTS YOUR HORSE | you make him a **general** | Korte versie van V1.1: de val, de pijl, en Jebe te paard naast hem. |
| 29-33 | 1206 / RULER OF THE STEPPE | they name you **Genghis Khan** | Zonsopkomst, witte vaandels, duizenden mensen. Hij zet de bontmuts op en kijkt op: de volwassen Khan. Muziek opent. |
| 33-37 | 1215 / ZHONGDU | you take the city that is now **Beijing** | Enorme stadsmuur en poort, ruiters ervoor, rook in de verte. |
| 37-41 | THE SHAH / KILLS YOUR ENVOYS | big **mistake** | Een zaal met tapijten. Het bericht valt op de vloer. Genghis kijkt langzaam op naar de camera. |
| **41-45** | WHAT HAPPENS NEXT? | **Comment HISTORY and I'll send you his full story** | De oproep vóór de ontknoping. Hij stijgt op, achter hem staat het leger tot aan de horizon. |
| 45-49 | HIS EMPIRE / GONE | cities fall. **millions** die | Woestijnstad bij avondrood, stof en lege straten. Serieus, geen slachtoffers in beeld. |
| 49-52,5 | 1227 / AGE ~65 | you die. nobody knows exactly **how** | Oude Khan alleen in de ger. Het vuur gaat uit. |
| 52,5-56,5 | YOUR GRAVE / STILL MISSING | 800 years later, they're still **looking** | Lege steppe, wind wist hoefsporen uit. Slot: hetzelfde heuvelsilhouet als in frame 0, zodat de video rondloopt. |

- **Doorstuurmoment:** 17-21 s (ontsnappen met het blok) en 25-29 s (vijand wordt generaal).
- **Omslag en frame 0:** regel 1 wit "WHAT IF YOU WERE", regel 2 oranje "GENGHIS KHAN?". Dit wordt de vaste omslag voor de hele serie. Alleen de naam verandert. (V2.1: alleen nog op omslag.png, niet meer in de video.)

## Feiten (Codex controleert, vult Bronnen-v2.md)
Hoofdbron: *The Secret History of the Mongols*, vertaling De Rachewiltz. Eerder feitenwerk staat in `G:\History App\marketing\1.videos\2.gepost\17-genghis\2.short\feiten.md` en in Bronnen-v1.md.
- Vader Yesügei vergiftigd toen hij ongeveer 9 was, daarna verlaten door de clan (rond §67-75).
- Gevangen door de Tayichi'ud, halsblok, bewaker geslagen, verstopt in de rivier (rond §79-85). Leeftijd onbekend, dus alleen "teenager".
- Börte ontvoerd door de Merkit; teruggehaald met hulp van Toghrul en Jamukha (rond §98-110).
- Jebe: zie Bronnen-v1.md. Uitroeping in 1206. Zhongdu viel in 1215.
- Khwarazm: eerst werden zijn kooplieden in Otrar gedood, daarna een gezant. Controleer of "envoys" klopt, anders "envoy".
- "Millions": schattingen lopen sterk uiteen. Zet de nuance in de YouTube-beschrijving.
- Dood in augustus 1227 bij de veldtocht tegen de Tangut. Oorzaak en graf onbekend. Geboortejaar onzeker, dus "~65".
- Klopt een kaart niet, pas de tekst dan zo klein mogelijk aan en meld het.

## Werkvolgorde bij tijdnood
1. Eerst frame 0, kaart 6 (ontsnapping), kaart 9 (1206) en het slot op topniveau.
2. Bouw één terrein en maak er met licht, seizoen, weer en losse stukken (ger, rivier, muur, zaal) aparte plekken van.
3. Schrap liever kaart 4 of 10 dan dat je kwaliteit inlevert.
4. Kijk de film één keer zonder tekst: is te volgen dat hetzelfde jongetje keizer wordt?

## Oplevering
Eerst de Instagram-versie ter beoordeling, met omslag en post.md. Na akkoord:
- `final.mp4`: Instagram.
- `final-yt.mp4`: oproepkaart wordt "His full story is in Histora. Link in bio".
- `final-tiktok-zonder-lied.mp4`: zelfde kaart als YouTube, alleen effecten.
- `omslag.png` en `post.md` (Engels, oproep in regel 1 of 2). Reactie voor Instagram en YouTube: "Hero or monster? And who should you be next?" TikTok krijgt geen reactie.

## Meetpunt
Na 24 uur op Instagram: meer dan 2.800 views, minstens 10 keer gedeeld, kijktijd boven 20 s. De oude Genghis What-if van 2 december haalde circa 1.700 views en 12 s, zelfde liedje, blokkerige stijl en hook over honden.

## Publicaties
| Platform | Status | Datum | URL | CTA |
| --- | --- | --- | --- | --- |
| Instagram | Klaar voor Claude | 21-12-2026 16:00 | | HISTORY (40-44 s) |
| TikTok | Klaar voor Claude | 21-12-2026 16:00 | | Link in bio |
| YouTube Shorts | Klaar voor Claude | 21-12-2026 16:00 | | Link in bio |

## Evaluatie per platform
| Meetmoment | Views | Bleef kijken | Gem. kijktijd | Uitgekeken | Shares | HISTORY | Klikken | Installaties |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 24 uur | | | | | | | | |
| 7 dagen | | | | | | | | |

## Archief · V1.1 "Who shot my horse?" (afgekeurd op het verhaal, 21 december)

[Film](Exports/Genghis-Khan-IG-v1.1.mp4) · [Omslag V1](omslag-v1.png) · [Post](post-v1.md) · [Bronnen en dramatisering](Bronnen-v1.md) · [Shotplan](Shotplan-v1.md) · [Playwright](Exports/QA/Genghis-Khan-IG-v1.1.mp4-96860734-1797851761158.693/index.html)

V1.1 zet de kaart in de galop boven de ruiters en verschuift het begin van de muziek 20 ms. Het openingsbeeld en de omslag zijn identiek aan V1. De code staat in Code/film.js, de extra bewegingen in de lokale Code/motion.js. Geen aanpassing aan het gedeelde model. V1 blijft bewaard.

- Geslaagd voor dit muziekformat. 46,000 s, 1080 × 1920, H.264, 30 fps, 1380 frames, AAC mono, −14,1 LUFS, piek −1,6 dBTP en LRA 0,9 LU. De standaardduurmelding geldt voor stemvideo’s. Geen stem. De muziek is al sterk gecomprimeerd.
- 92 meetbeelden geladen, geen zwarte samples. Chrome rapporteerde bij V1.1 nul uitgevallen frames. FFmpeg controleerde alle beelden. Alle 27 cuts liggen op hele tellen, langste shot 3 s, gemeten faseverschil baspuls circa 2 ms. Zie QA/audit11.txt en QA/play11.txt. Watcher gestopt.
- Hook, tweede haak op 15 s, keuze, antwoord en doorstuurmoment aanwezig. Drietal in beeld via veren, boog, zwaard. De gratie komt volgens briefing na de oproep, op 35 s. Korte CTA voor twee regels. De eindpijl verwijst terug naar de opening, geen beeldidentieke lus. Het grote leger is gestileerd met 540 achtergrondruiters. Geen afzonderlijk zeedecor. Visuele controle op verkleinde telefoonweergave en stille scènevolgorde, geen luistertest op een fysieke telefoon.
- Open voor tijdcodes van Quinten. Geen goedkeuring, definitieve namen, kanaalvarianten, publicatie of overdracht.



