# Histora Video Studio

Dit is de centrale handleiding voor nieuwe Codex-chats. De lokale projectmap is `G:\History App\marketing\1. Histora - Video Studio`. Werk relatief aan deze map, ook in de cloud. De app heet Histora. Communiceer met Quinten in het Nederlands. Schrijf scripts, captions en schermtekst in het Engels.

## Begin van een chat

Lees eerst STATUS.md en alleen het dossier dat bij de vraag hoort. Bekijk bij visueel werk de twee sheets onder Vast 3D-poppetje. Voor wereld, camera, tempo en script geldt vanaf video 3 de sectie "Richting vanaf video 3". Zoek op de dossiernaam in productie en gepost als de map is verplaatst. De oude chats zijn niet nodig. Houd de context klein. Geef bij afronding de versie, links, controles, open punten en volgende stap. Werk STATUS.md en het betreffende dossier bij. Bewaar nieuwe, herbruikbare lessen hier zodra ze bevestigd zijn.

## Automatische skillkeuze voor elke nieuwe projectchat

Quinten wil de skills niet telkens zelf hoeven noemen. Open bij Histora-productie, revisie, controle, overdracht en evaluatie altijd eerst `.agents/skills/histora-production/SKILL.md` na STATUS.md. Gebruik daarnaast automatisch de passende beschikbare skill op het moment dat je die stap uitvoert.

- `viral-hooks` voor de openingsvraag, het eerste beeld en de eerste drie seconden.
- `short-form-video` voor een nieuw script, shotplan, tempo, verticale montage en retentie.
- `thumbnail-design` voor de omslag en de combinatie van titel en beeld. Houd de Histora-omslag verticaal en gebruik het eigen beeldmateriaal.
- `video-tool:video-understanding` voor aangeleverde referentieclips als dat lokaal kan of de clip al gedeeld is. Gebruik lokale FFmpeg en Playwright voor eigen exports. Upload geen projectbestanden naar externe diensten zonder toestemming.

Gebruik de skillcatalogus van de actieve sessie. Als een aanvullende skill ontbreekt, volg de projectafspraken en ga door met wat lokaal kan. Voer alleen de gevraagde fase uit. Start bij een kleine revisie vanuit de laatst goedgekeurde versie. Bewaar expliciete keuzes van Quinten boven algemene tips van aanvullende skills.

## Taakverdeling en overdracht

Codex maakt de video's en de publicatieteksten. Claude analyseert virale kanalen en resultaten met het ophaalscript `jarvis/scout.mjs` in de hoofdrepo (het Jarvis-dashboard is sinds 15 december 2026 uit), stemt af met Quinten, plant en publiceert. Quinten kiest het onderwerp en levert referenties aan. Gebruik voor productie en evaluatie de projectskill `.agents/skills/histora-production/SKILL.md`. Werk nooit tegelijk met Claude in hetzelfde videodossier. Controleer vooraf wie eraan werkt. Hervat na overdracht pas zodra Claude klaar is.

Bewaar concepten onder versienamen. Alleen de door Quinten goedgekeurde versie krijgt de naam `final.mp4`. Zet in `post.md` de Engelse titel, caption, hashtags en eerste Instagram-reactie. Alleen Instagram krijgt een eerste reactie. Laat die bij YouTube en TikTok weg.

## Mappen en voortgang

1. `01 - Character Sheet en Branding` bevat de vaste stijl, vier houdingen en twee korte bewegingsproeven. Phoxy blijft de appmascotte.
2. `02 - In productie` bevat één map per video. Kopieer _Sjabloon naar `JJJJ-MM-DD - Onderwerp` met de startdatum in Amsterdam. Houd de datum stabiel. Bewaar per onderwerp script, bronnen, audio, code, tests en versies bij elkaar. Werk met één chat per video.
3. `03 - Gepost` is het archief. Noteer publicatiedatum en link per platform. Verplaats het hele dossier pas naar `03 - Gepost` zodra Quinten bevestigt dat de video live staat. Een ingeplande video blijft in `02 - In productie`. Bewaar bij gedeeltelijke publicatie de status per kanaal. Publiceer of verstuur nooit zonder expliciete opdracht.
4. `04 - Viral Research` verzamelt voorbeelden en testresultaten. Noteer wat zichtbaar is, wat je vermoedt en wat de cijfers later uitwijzen. Gebruik een apart gesprek voor onderzoek.

## Verhaal en funnel

Doel is één goede short per dag die kijkers naar het volledige verhaal in Histora brengt. Vertel echte geschiedenis. Controleer data, namen, aantallen en beweegredenen met betrouwbare bronnen, bij voorkeur primair onderzoek en een onafhankelijke specialist. Bewaar vindplaatsen en onzekerheden. Maak illustraties herkenbaar als vereenvoudiging. Verzin geen citaten of exacte aantallen. Check of het verhaal in de app staat.

Open in de eerste seconde met het raadsel in beeld. Stel een korte vraag met een onverwachte tegenstelling. Laat de kijker de situatie via de jonge tijdreiziger ervaren. Bouw van keuze naar gevolg, beantwoord de vraag en sluit af met één korte oproep. Richt op één minuut (circa 55–65 seconden) met natuurlijk spreektempo. Quinten verzorgt voorlopig de ElevenLabs-opname. Titanic duurt 44,5 seconden. Gebruik Dan van ElevenLabs met een eigen opname per script. Geen vervangende systeemstem. Geen wachtwoorden in de repo.

Instagram eerst. De bestaande automatisering reageert op HISTORY. Voorbeeldtekst “Want the full story? Comment HISTORY and I’ll send you the link to Histora.” Maak pas na goedkeuring de TikTok- en YouTube-versies met “Read the full story in Histora. Link in bio.” Controleer de profielkoppelingen. Houd oude posts beschikbaar tenzij anders gevraagd.

## Vaste serie: "What if you were...?" (Quinten, 21 december 2026)

**Dit is het thema van het account en gaat voor elke andere verhaalregel in dit bestand.** Losse verhalen in de stijl van andere kanalen leverden minder views op dan onze What-ifs.

- **Eén persoon, één heel leven:** van kind tot dood in 55-57 s, in 13 tot 15 korte momenten. Geen video die op één gebeurtenis blijft hangen. Volledig hoeft het niet te zijn.
- **De kijker is die persoon.** Jij-vorm. Het vaste 3D-poppetje draagt het kostuum en wordt zichtbaar ouder.
- **Ook mogelijk:** een gewoon mens in een grote gebeurtenis, zoals "What if you were a soldier in World War II?". Dan ook van begin tot eind.
- **Geen stem, wel Amour plastique**, met een teller bovenin (leeftijd, jaar of getal) en korte verhaaltekst onderin.
- **Omslag.png altijd gelijk:** wit "WHAT IF YOU WERE", oranje de naam. Die titel komt niet in de video zelf. De video begint in frame 0 direct met een bewegend beeld en de openingsvraag, nooit met een stilstaand titelbeeld (Quinten, 21 december).
- **Titel binnen het Instagram-raster:** het hoofdraster toont van 1080x1920 alleen y 240 tot 1680 (3:4). Zet de hele titel, inclusief rand, tussen y 320 en 1600 en controleer de omslag altijd op die uitsnede. Bij Genghis Khan stond de titel op y 205 en viel de bovenste regel weg (Quinten, 21 december).
- **Tekst in de video: strak wit, zwart en oranje** (Quinten, 21 december, vanaf Vlad V1.1). Montserrat 700/800 met rand #1C1A16, linksboven klein label, groot gegeven en oranje pil (#EE7A3E), onderin rechtop met één oranje woord. Geen EB Garamond, cursief of goud, en geen hoofdletterzinnen. Exacte maten in het Vlad-dossier, V1.1, punt 1. Gaat vóór de tekststijl in oudere dossiers.
- **De tekst verklapt nooit wat het beeld nog moet laten zien.**
- Elke scène een andere plek en sfeer. **De oproep staat helemaal aan het einde**, in de laatste 4 s, over een bewegend beeld dat aansluit op frame 0 (Quinten, 21 december). Het feit dat blijft hangen komt er direct vóór.
- Uitwerking: dossier 2026-12-21 - Genghis Khan.

## Personages en beeld

### Vast 3D-poppetje · V1.1 goedgekeurd door Quinten op 21 december 2026

**Gebruik voor alle nieuwe Histora-video’s hetzelfde Three.js-poppetje. Alleen het kostuum wisselt.** Dit vervangt de eerdere 2,5D-regel en gaat voor oudere personage-instructies in skills, startsets en dossiers.

- Bekijk de [basis](01%20-%20Character%20Sheet%20en%20Branding/ThreeJS-Basis/Character-sheet-3D-basis.png) en de [kostuums](01%20-%20Character%20Sheet%20en%20Branding/ThreeJS-Basis/Character-sheet-3D-personen.png). Hergebruik de [vaste code](01%20-%20Character%20Sheet%20en%20Branding/ThreeJS-Basis/Code/README.md) uit ThreeJS-Basis/Code met rig.js, motion.js en props.js. Behoud het skelet, de handen, twaalf gezichten en bewegingen.
- Behoud hoofdvorm, verhoudingen, lichte huid, grote witte ogen met kleine pupillen, wenkbrauwen, sproeten, donkere contouren en slanke ledematen. De bruine lok blijft op het voorhoofd. De kruin is rond en glad, zonder de twee uitstekende punten van V1.
- Het poppetje speelt zelf de historische hoofdpersoon. Gebruik een bestaand kostuum of maak één los kostuumbestand voor kleding, schoenen, hoofddeksel, eventuele snor of baard en attributen. De oranje sjaal hoort uitsluitend bij de basisoutfit. Controleer het kostuum tijdens het lopen en de acties van het verhaal.
- Varieer blik, uitdrukking, houding en gebaren per scène. Geef omstanders een eigen silhouet, gezicht, kleding en beweging.

Gebruik de codegestuurde V8-aanpak met Three.js, Canvas en waar nuttig Blender. V8 gebruikt FFmpeg en Puppeteer. Remotion is optioneel. Geen gegenereerde stilstaande beelden als animatievervanger. Wissel totaal, reactie, detail en perspectief af. Controleer alle aanzichten tijdens een cameradraai. Controleer bij extreme poses zowel de tekenruimte als de camerakaders. Voeten op het dek, reling ervoor, passagiers op banken binnen de romp. Laat water en objecten dezelfde golfbeweging volgen. Controleer reflecties, doorkijk en vaarrichting. Laat beeld en camera het script ondersteunen.

## Richting vanaf video 3 (Quinten, 15 en 16 december 2026)

**Beeld.** Plaats het vaste 3D-poppetje in een ruimtelijk Three.js-decor met detail, diepte en realistische belichting. Gebruik dynamische cameradraaien, POV-shots en vloeiende bewegingen door de omgeving. Maak lichaam en gezicht natuurlijker. De volledig geometrische proef in ThreeJS-180 vond Quinten te 3D. Squire Explains en Ricks Clips zijn de maatstaf voor beeld, montage en verhaal. Neem principes over, geen beelden of zinnen.

**Verhaal vanaf video 4: de hele reis, niet één klein moment** (Quinten, 16 december 2026).
- Kies een bekende gebeurtenis of persoon. Het vaste poppetje wordt via het kostuum de historische persoon.
- Vertel begin, ontsporing en afloop in ongeveer een minuut, met 5 of 6 wendingen. Blijf niet hangen op één plek.
- Houd er één rode draad in: één doel of één vraag van de eerste tot de laatste zin. Elke wending maakt het moeilijker. Een opsomming van feiten is geen verhaal.
- Laat de jongen bij elke wending iets kiezen, doen of verliezen. Spreek de kijker aan: wat zou jij doen?
- Noem het bekende onderwerp binnen 3 seconden, in de stem of groot in beeld.

**Script: elke zin verandert iets.**
- Verbind zinnen met "so", "but" of "then". Schrap een zin waarin niemand iets doet.
- Open met een vreemde handeling. Geef jaartal en plaats pas als de kijker al wil weten waarom, in één korte zin.
- Plaats binnen 10 seconden een droge grap en rond het midden een tegenslag. Bewaar de grootste verrassing voor het eind.
- Schrijf een slot dat iemand wil doorsturen: een oneerlijke, bizarre of onverwachte afloop.
- Schrijf circa 3 woorden per seconde. Houd de oproep onder 4 seconden.

**Montage: elke zin een nieuw beeld.**
- Reken op gemiddeld 2 seconden per shot en nooit langer dan 3,5 seconden. Toon geen kader twee keer.
- Wissel steeds van soort: handen, voorwerp, gezicht, iemand die op de camera af rent, POV, groot totaal.
- Laat in elk shot iets gebeuren: pakken, vallen, breken, schrikken, rennen. Alleen staan en praten telt niet.
- Film het hoogtepunt van dichtbij, met gezichten en geluid per actie. Laat één korte stilte vallen vóór de klap.
- Snelheid mag de uitleg niet onleesbaar maken. Bij twijfel wint begrip.

Elke video verbetert één gemeten zwak punt van de vorige. Onderbouwing staat in `04 - Viral Research/2026-12-16 - Titanic, Spartacus en Squire.md`.

## Aanvullingen uit "Master animated shorts" (Quinten, 17 december 2026)

Overgenomen uit een externe skill. Alleen deze principes gelden. De Histora-regels hierboven (echte geschiedenis, de tijdreiziger, HISTORY-oproep, ~3 woorden per seconde) gaan altijd voor. Neem niets over van de "Rick look" uit die skill.

1. **Drie hooks, kies de kortste.** Schrijf er drie, elk onder 20 woorden en klaar binnen 6 seconden, met één vreemd specifiek detail (getal, materiaal, lichaamsdeel) en zonder vakterm of antwoord. Formules: A) vreemde handeling + wat er op het spel staat; B) platte tegenspraak ("X is verboden in Y, toch is het overal"); C) scheve verhouding ("had bijna niets, eiste het duurste"). Zin 2 zet de kijker neer, vaak met "You see," of "Imagine".
2. **Opbouw met tijden.** Gebruik als leidraad bij 60 s: hook 0-5 s, situatie en eerste poging tot ~20 s, tegenslag, draai, afloop, slot in de laatste 3-5 s. Soort A "uitgelachen genie" (hij, verleden tijd) of soort B "binnen in het systeem" (jij, tegenwoordige tijd) passen bij de hele-reis-aanpak.
3. **Vaste plek voor de wendingen.** Tussen 25 en 50% gaat iets de verkeerde kant op (vals alarm, verloren race, schijnbare redding). De draai valt tussen 50 en 70%, ingeleid met een rustige tijdsaanduiding ("That winter…", "On Sunday…").
4. **Een rijtje van drie in voorwerpen.** Bijvoorbeeld munt, papier, dicht. Eén bal, nog één, alle acht.
5. **Elke uitgesproken bewering staat op dat moment in beeld.** Zegt de verteller "red dot", dan is er een rode stip te zien. Uitleg blijft in de wereld: doorsnede, röntgenblik, borden, kranten, krijtborden. Geen infographic-overlays.
6. **Stem woord voor woord nakijken.** Schrijf de opname uit en vergelijk elk woord met het script; controleer een gat apart. Knip eerst stiltes, versnel alleen zo veel als nodig. Camera, ondertitels en geluid volgen de woordtijden van de definitieve opname, niet vaste tijden.
7. **Geluidsmix.** Muziek en effecten samen 15-19 LU onder de stem, loudness range 1,8-3,5 LU (stevig comprimeren), true peak onder -1 dBTP, effectief mono. Effecten voel je meer dan dat je ze hoort.
8. **Helderheid.** Gezichten zijn het helderste grote vlak, achtergrond hooguit half zo licht. Interieur mediaan ~80-95 (0-255), dag buiten ~115-140. Lichtbronnen gloeien, hoofden niet. Eén sterk complementair kleurschema per video, met een kleurverschuiving over het verhaal (dag, zonsondergang, nacht).
9. **Shotlijst en eindcontrole.** Shotlijst met kolommen: Tijd | Tekst | Camera begin → eind | Overgang | Personage en uitdrukking | Grap of bord in beeld | Ondertitelrisico | Geluid. Sluit af met een eindcontrole met geslaagd/gezakt per punt (hook, tegenslag, draai op 50-70%, rijtje van drie, antwoord gegeven, beeld bij elke bewering, mix gemeten) en herstel wat zakt vóór oplevering.
10. **Master Shorts kit** (`01 - Character Sheet en Branding/Master Shorts kit/`, buiten git, licentie: niet delen of publiceren). Gebruik bij elk nieuw decor de lichtkit (`light-kit/LIGHT.md` + `lightkit.tsx`: één zichtbare lichtbron per shot, personages vangen het licht met rand, violette schaduwen, gloed behoudt kleur, vloerreflecties) en de natuurkit (`nature/NATURE.md` + `code/nature.ts`: gras, lucht, wolken, bomen per seizoen en licht). Loop `templates/realistic-environments-template.md` na als checklist voor decor en effecten. Gebruik `acting/` en de gezichtenkit alleen als methode (vaste waarden per uitdrukking); de personages blijven die van de character sheet, nooit hun tekenstijl.

## Montage en efficiëntie

Render direct in 1080 × 1920 (verticaal 9:16), 30 fps, H.264 met AAC. Mix het geluid rond -14 LUFS en meet de geïntegreerde luidheid van de volledige export. Korte leesbare ondertitels met donkere rand. Gebruik oranje spaarzaam voor belangrijke woorden, cijfers en CTA. Houd ruimte voor platformknoppen. Laat zachte omgevingsgeluiden meebewegen met de scène. Controleer stem, laatste zin en eindstilte op telefoonvolume.

Controleer losse kaders en beweging zelf tijdens het bouwen; leg ze niet ter goedkeuring voor (zie "Werkwijze vanaf video 6"). Hergebruik goedgekeurde elementen. Render alleen gewijzigde shots als dat kan. Gebruik per productie een eigen framecache. De oude V8-scripts delen tijdelijke bestandsnamen. Isoleer die vóór hergebruik. Bewaar vorige goedgekeurde exports. Controleer de eindvideo rond elke overgang op afsnijding, dubbele figuren, glijdende voeten, haperingen en audio-sync. Controleer ook speelduur, resolutie en frames. Bekijk beweging daadwerkelijk voordat je die als beoordeeld beschrijft.

## Playwright-controle

Voer vanaf de projectmap voor iedere nieuwe 30fps-export `node tools/playwright/review.cjs "pad/naar/versie.mp4" "pad/naar/nieuwe-testmap"` uit met Node, Chrome, FFmpeg en FFprobe. Installeer bij een nieuwe checkout via `npm.cmd ci --prefix tools/playwright`. FFmpeg neemt elk vijftiende frame. Playwright controleert of de beelden laden, signaleert bijna zwarte beelden en maakt overview.jpg. Bekijk index.html en metrics.txt. Controleer beweging, overgangen en spraak apart.

Start bij productie `node tools/playwright/watch.cjs "pad/naar/Exports"` in een aparte terminal. Schrijf eerst naar .tmp.mp4 buiten Exports en verplaats alleen afgeronde versies naar Exports. Stop vóór overdracht met Ctrl+C. Voor een eenmalige controle gebruik je --once. De controle slaat final.mp4 over. Bekijk per versie QA/*/result.json, ook voor stille proeven. Duur en geluid zijn bij korte proeven indicatief. Bekijk elke overgang in beweging en controleer audio-sync handmatig.

## Feedback Quinten, 16 december 2026
Gebruik Tsjernobyl V4.1 (de definitieve export) vanaf video 4 als extra referentie voor continuïteit, sfeer en afwerking. Voor het personage geldt de vaste Three.js-basis V1.1. Geen vaste timer in de opening. Laat spanning en oorzaak en gevolg zoveel mogelijk uit de handeling blijken. Kwaliteit gaat vóór de dagplanning.

Bekijk zelf vóór een volledige render een overzicht van alle reacties naast elkaar, ook de laatste shots. Varieer blik, wenkbrauwen, mond, hoofdstand en gebaar per verhaalwending. Gebruik het synthetische rengeluid van de Tsjernobyl-proef nooit opnieuw. Quinten ervoer het als pijnlijk.

Quinten, 16 december 2026, feedback op Tsjernobyl V1. Vervang een storend effect gericht en behoud wind, sfeer en geluid per actie. Controleer doorlopende handelingen over de cuts heen. Houd dezelfde objectvorm en toon het einde van een val of worp. Een deur draait in de ruimte. Controleer vertrek en terugkeer vanuit dezelfde omgeving. De oranje sjaal mag per scène weg. Laat bij de CTA de verteller spreken en het personage stil reageren, zonder telefoon.

Controleer bij rennende figuren het laagste punt van gedragen voorwerpen inclusief armzwaai en lichaamsrotatie over de hele cyclus. Controleer bij flikkerende randen of ook afdekkende binnenwanden hetzelfde vlak raken. Bekijk opeenvolgende uitsneden uit de export op ware grootte.

## Feedback Napoleon V2 · Quinten, 16 december 2026
Laat de oranje sjaal weg bij een historisch kostuum. Kuif, sproeten en gezicht zijn voldoende herkenbaar. Varieer de blik ook binnen een shot, met een bewust focuspunt. Gebruik de vorm van de figuren voor de slagschaduw en dezelfde zonrichting als in het decor. Controleer hand en gedragen rekwisiet in opeenvolgende kaders op ware grootte.

## Feedback op Napoleon V3 · Quinten, 16 december 2026
Trek het detailniveau van de zonnige bosweg door naar alle locaties. Gebruik ook op zee en in interieurs een herkenbare lichtbron, slagschaduw en meerdere dieptelagen. Bekijk bij een bewegend voertuig of schip het hele silhouet aan het begin, midden en eind van het shot. Laat laarzen met onderbeen en stap meedraaien en controleer zool en hiel in de hele cyclus. Gebruik een detailshot bewust en geef de hoofdhandeling ruimte in het volgende totaal.

## Vanaf video 5 · goedgekeurd startniveau Napoleon V4.1
Quinten, 16 december 2026. Gebruik bij een nieuwe productie meteen de [geteste startset](tools/histora-v41/README.md) uit de Histora-productieskill. Bekijk de voorbeelden en gebruik de lokale kopie voor relevante technieken. Houd het niveau van de bosweg ook op zee, aan de kust en binnen vast. Neem het moeilijkste decor al mee in de eerste vier beelden. De set bevat Blender-golven, het Titanic-water met reflecties, 3D-landschappen, belichting, 28 reacties en de gecorrigeerde loopcyclus. De personages, locaties en aankleding volgen het nieuwe verhaal.

## Vanaf video 6 · Pompeii V2.1 als extra kwaliteitsreferentie

Quinten, 17 december 2026. Volg bij iedere nieuwe video de [Pompeii-kwaliteitsafspraken](.agents/skills/histora-production/references/pompeii-v21.md) naast de Napoleon V4.1-startset. Gebruik de volledige licht- en natuurkit vanaf de eerste beelden. Gebruik het vaste 3D-poppetje. Vergelijk ook het moeilijkste decor en het slot met de goedgekeurde voorbeelden. Controleer reliëf, materiaaldetail, zachte bewegende rook en stof waar relevant, voorwerpcontact en de gevolgen van het verhaal in de CTA. Geef de onthulling maximaal één betekenisvolle herhaling. Controleer de leesbaarheid van de volgbelofte op telefoonformaat.

## Werkwijze vanaf video 6 · meteen de hele video (Quinten, 18 december 2026)

Dit gaat voor elke andere regel over proeven, sleutelbeelden of stills in dit bestand en in de projectskill.

1. Codex schrijft het Engelse script volgens de vaste regels hieronder en controleert de feiten. Quinten neemt Dan op in ElevenLabs.
2. Zodra de Dan-opname er is, maakt Codex **meteen de hele video**: Instagram-versie, omslag en post.md. Geen losse stills, sleutelbeelden of proef van vijf seconden ter goedkeuring. Eigen controles (Playwright, frames bekijken, mix) doet Codex zelf.
3. Quinten bekijkt de hele video en zegt met tijdcodes wat goed en fout is. Codex herstelt precies dat en levert een nieuwe versie.
4. Na akkoord: final.mp4, final-yt-tiktok.mp4, omslag.png, post.md en overdracht aan Claude.
5. Na elke video komt wat beter moet als vaste regel in dit bestand, zodat de volgende video beter start.

## Vanaf video 6 · lessen uit Tsjernobyl en Spartacus (Quinten, 18 december 2026)

Tsjernobyl haalde in 23 uur 2.801 Instagram-views, twee keer zoveel als Spartacus (1.361 na 47 uur). De likes per view lagen ook twee keer zo hoog: 2,1% tegen 1,0%. Kijkers haken op Instagram gemiddeld af na 15–20 s, ongeveer een derde van de video. Deze regels gaan voor "Open in de eerste seconde met het raadsel in beeld" uit Verhaal en funnel.

1. **Frame 0 en omslag: een korte teaser van wat er gebeurt, in de stijl van Squire Explains** (Quinten, 18 december 2026). Twee tot vier woorden, grote letters in twee kleuren (wit + oranje), vaak als vraag of spanning. Voorbeelden van Squire: "A BURNING WING", "THREE DAYS TO LIVE", "ROME LOCKED HIM OUT", "BOILED IN SOUP?". Dus geen jaartal of datum als hoofdtekst. Voor ons bijvoorbeeld Napoleon: "ORDERED TO SHOOT?" en de maanlanding: "60 SECONDS LEFT?" of "GO OR ABORT?". De bekende naam (Apollo 11, Chernobyl) moet nog wel direct herkenbaar zijn, via het beeld, een klein label of de eerste gesproken zin. Dat was het voordeel van Tsjernobyl. Houd gezicht, ondertitels en platformknoppen vrij.
   **Vaste omslag- en teaserstijl, voor elke video gelijk (Quinten, 18 december 2026).** Tot nu toe verschilde elke omslag: licht oranje, donker oranje, oranje met zwart, en geel met een kleurverloop bij Napoleon. Vanaf video 6 is het één lijn, zoals Squire Explains die per video hetzelfde houdt:
   - **Twee kleuren, effen:** wit `#FFFFFF` en Histora-oranje `#EE7A3E` (Branding.md, "Video-accent op donker"). Geen geel, geen kleurverloop, geen tweede oranjetint.
   - **Rand:** donkere omlijning `#1C1A16`, overal even dik, met een zachte schaduw eronder. Geen zwarte vlakken achter de tekst.
   - **Opbouw:** altijd bovenin, twee regels. Regel 1 wit, regel 2 oranje en het grootst. Eventueel klein label erboven in wit, zoals "— NAPOLEON —".
   - **Letter:** de zware, ronde hoofdletter van de Tsjernobyl-omslag, altijd dezelfde. Zet de gebruikte letter en de waarden vast in `tools/` en hergebruik ze.
   - **Referentie:** de Tsjernobyl-omslag voor kleur en rand, Napoleon voor de opbouw met label. De tekst van frame 0 in de video gebruikt dezelfde stijl.
2. **De eerste gesproken zin bevat een concreet getal en gevaar**, zoals "Why give you a shovel and just forty seconds?" Geen raadsel dat de kijker eerst moet ontcijferen, zoals "Why are you cutting vines…".
3. **Een tweede haak tussen 15 en 18 s:** een wending ("but then…"), een nieuw gevaar of een vraag die nog openstaat. Benoem in shotplan en script waar die haak staat.
4. **Eén moment dat mensen willen doorsturen:** een verbluffend echt feit of een stelling waar je over kunt discussiëren. Tsjernobyl kreeg op Instagram 0 shares. Benoem dat moment in shotplan en script.

Kies bij het onderwerp bij voorkeur een bekende gebeurtenis met direct levensgevaar boven een slimme truc die weinig mensen kennen.

### Test vanaf de video van zondag 20 december 2026 · oproep met beloning rond 75% · GESTOPT

Quinten, 18 december 2026. Bij Tsjernobyl en Spartacus kwam 0 keer HISTORY binnen en daarna niet één nieuwe volger. De oproep kwam pas in de laatste 3 s, toen bijna niemand nog keek.

- **Vervallen op 21 december 2026 door Quinten:** geen oproep meer rond 75%. De oproep staat alleen nog aan het einde. De punten hieronder over de beloning en het meten blijven gelden.
- Beloof iets concreets met de naam van het verhaal. Instagram: "Comment HISTORY and I'll send you the full story of <onderwerp>." TikTok en YouTube: "The full story of <onderwerp> is in Histora. Link in bio."
- Zet de oproep ook in beeld als tekst, leesbaar op telefoonformaat, en als regel 1 of 2 van de caption in post.md.
- Houd de rest van het format gelijk, zodat het effect meetbaar blijft. Verander in dezelfde video niets anders aan de funnel.
- Meten na 24 uur en 7 dagen in de evaluatietabel: aantal HISTORY-reacties (nu 0, doel ≥5) en nieuwe volgers per 1.000 views (nu ~0, doel ≥3).
