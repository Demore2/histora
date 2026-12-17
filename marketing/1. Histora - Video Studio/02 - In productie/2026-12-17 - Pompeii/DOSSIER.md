# Pompeii: het brood bleef in de oven

Video 5 · gestart 17 december 2026 · fase: **Ingepland door Claude op drie kanalen** · beoogd 19 december 2026, 16.00 uur (Amsterdam). Kwaliteit gaat vóór de planning.

**Startstatus V1:** briefing door Claude (Dave), onderwerp goedgekeurd door Quinten op 17 december 2026. Codex mag starten: eerst feiten checken en drie hooks kiezen, dan script ter goedkeuring aan Quinten. Nog niets renderen vóór het script akkoord is.

## Definitieve oplevering · 17 december 2026

Quinten gaf akkoord op V2.1. [Overdracht aan Claude](CLAUDE-overdracht.md) · [Instagram](final.mp4) · [TikTok en YouTube](final-yt-tiktok.mp4) · [Omslag](omslag.png) · [Publicatieteksten](post.md). De oudere versienotities hieronder beschrijven eerdere fases.

| Controle | Instagram | TikTok en YouTube |
|---|---|---|
| Duur / frames | 60,00 s / 1.800 | 60,50 s / 1.815 |
| Stem | Dan V2, HISTORY | Dan V2 met gedeelde Dan-CTA vanaf 57,10 s |
| Mix | -14,2 LUFS, 1,8 LU, -1,9 dBTP | -14,3 LUFS, 1,9 LU, -1,9 dBTP |
| Playwright | 120/120 | 121/121 |

Beide H.264, 1080 × 1920, 30 fps en mono AAC. De definitieve bestanden zijn per SHA-256 gelijk aan hun gecontroleerde exports. Beide versies speelden in Chrome tot het einde zonder overgeslagen frames. [Controle slot TikTok/YouTube](Tests/Delivery/end.jpg) en [QA](Exports/QA/Pompeii-YT-TikTok-V2.1.mp4-130712833-1797502265575.386/index.html). Slotzin en overgang beluisterd. Omslag uit frame 62 met eigen titel, PNG 1080 × 1920. Geen fysieke telefoontest. Claude controleert live profielkoppelingen en HISTORY vóór publicatie. Niets extern verstuurd of ingepland.

## Start en overdracht
- **Actieve bewerker:** Claude. Codex hervat pas na afstemming.
- **Startset:** [histora-v41](../../tools/histora-v41/README.md) + de nieuwe [Master Shorts kit](../../01%20-%20Character%20Sheet%20en%20Branding/Master%20Shorts%20kit/) (AGENTS.md, punten 1-10 onder "Aanvullingen uit Master animated shorts"). Dit is de eerste video met de lichtkit: test die eerst op één still.
- **Zwak punt om te testen:** volgers per 1.000 views (nu ~0,3, doel ≥3, zie [ADVIES-funnel](../../ADVIES-funnel-2026-12-17.md)). Zet rond 60-70% een korte volg-belofte in beeld en caption.
- **Meetpunt vooraf:** nieuwe IG-volgers per 1.000 views en 3-secondenretentie na 24 uur en 7 dagen, vergeleken met Napoleon.

## Instagram V2.1 · beeldrevisie op feedback van Quinten en Claude

[Actuele video](Exports/Pompeii-Instagram-V2.1.mp4) · [Overzicht](Tests/Revision2/scenes.jpg) · [Asgolf 42–47 s](Tests/Revision2/ash.jpg) · [Cuts](Tests/Revision2/cuts.jpg) · [Shotlijst](Shotlijst-V2.md) · [QA](Exports/QA/Pompeii-Instagram-V2.1.mp4-129958079-1797500825265.42/index.html).

V1 en de tussenexport V2 blijven staan. V2.1 corrigeert aanvullend de voetpositie op het strand en laat de camera doorbewegen bij de geopende oven. Ter beoordeling door Quinten. Nog geen final.mp4, publicatie of overdracht.

- Scènevolgorde eerste helft en dorp behouden. Berg met geribbelde flanken en krater, gelaagde rook uit procedurele 3D-dichtheidsvelden, nachtelijke gloed en bliksem, grotere volgtekst. Puimsteen blijft hetzelfde poreuze model bij het oppakken.
- Asgolf beweegt de helling af en de straat in. Gloed verbeeldt hitte. Stof gaat kort over in vallend gruis. Beweging langs Plinius, draaiende grendel en ovendeur. Verkoling in twee passages, de eerste loopt door van de opening tot op de korst. Jongen aan de kust bij “You left” en HISTORY.
- Code/Revision2 bevat de losse revisiecode en verwijst naar de V1-basis en lokale kits. Tests/Revision2/frames-V2.1.txt is de definitieve framelijst met de deelrenders pickup en sand. Export via export21.py. De AAC-pakketten van V1 en V2.1 zijn met SHA-256 vergeleken en identiek.
- 60,00 s, 1080 × 1920, H.264, 30 fps en mono AAC. -14,2 LUFS, LRA 1,8 LU, -1,9 dBTP. Playwright 120/120 geladen, geen waarschuwingen. Volledige afspeeltest Chrome 1.800/1.800, nul frames overgeslagen. Geen dubbele opeenvolgende controlebeelden. Beide kanten van de cuts, de beweging van de asgolf en de passage van de deur voor de lichtbron geïnspecteerd. Geen fysieke telefoontest.

## Instagram V1 · volledige montage · 17 december 2026

Quinten keurde de richting van beelden V2 en proef V5 goed. [Bekijk de volledige Instagram V1](Exports/Pompeii-Instagram-V1.mp4) · [Shotlijst](Shotlijst-V1.md) · [Alle cuts](Tests/Cuts-V1.jpg) · [Playwright](Exports/QA/Pompeii-Instagram-V1.mp4-131140176-1797496785281.3381/index.html).

33 shots. Script V2 met de eigen Dan-opname. Audio/words.json is de lokale Whisper-transcriptie, Stabiae handmatig gespeld en zinsgrenzen op de gemeten pauzes gezet. Geen versnelling. 60,00 s beeld met 59,80 s audio en 0,20 s extra beeld. Nieuwe muziek en effecten uit Code/mix.py. Geen synthetisch rengeluid. De 150 openingsframes komen uit de goedgekeurde V5. Code/HistoraBase bevat film.js, env.js, cast.js, filmKit.js en runfilm.cjs. De lokale kit wordt bij de render ingelezen. Tests/frames.txt bepaalt per frame de bron, inclusief correcties uit Patch1. Code/export.py maakt de export. Gebruik bij revisie een nieuwe versie en cache. De bestaande export blijft staan.

| Controle | Resultaat |
|---|---|
| Hook | Geslaagd, 81 broden en Pompeii in de eerste vraag |
| Tegenslag en drie voorwerpen | Geslaagd, rond 25 s één steen, nog één en het dak |
| Draai 50–70% | Geslaagd, reddingsvaart vanaf 32,26 s en nacht vanaf 37,28 s |
| Antwoord | Geslaagd, de jongen laat het brood achter, de vondst volgt in dezelfde oven |
| Beeld bij de tekst | Gecontroleerd per shot. De ovenuitsnede toont een deel van de lading. Het aantal komt uit de bron. Reddingsdoel via de vloot, opgraving via deur en lamp. De leerling en de precieze beweging van Plinius zijn gedramatiseerd |
| Geluid | Geslaagd, -14,2 LUFS, LRA 1,8 LU, -1,9 dBTP. Bed -30,8 LUFS, stem -14,2 LUFS. Mono AAC. Slot beluisterd, geen fysieke telefoontest |
| Beeld | H.264, 1080 × 1920, 30 fps. Alle 1.800 frames gedecodeerd, geen identieke opeenvolgende verkleinde grijsbeelden. 120 van 120 Playwright-beelden geladen. Geen zwarte samples of waarschuwingen. Beide kanten van 32 cuts bekeken |
| Afspeeltest | Chrome speelde tot 60,00 s. 5 van 1.800 frames overgeslagen bij afspelen. De MP4 bevat alle frames. De eerste browserproef via een lokale route liep vast, de directe bestandscontrole met speed.cjs werkte |

Open voor Quinten: beoordeling Instagram V1. Nog geen final.mp4, omslag, andere platformversies, overdracht of publicatie. Volgbelofte staat in beeld en hoort ook in de latere caption.

## 17 december · beelden V2 en openingsproef V5 · goedgekeurde richting

[Overzicht](Tests/Pompeii-beelden-V2.jpg) · [MP4](Exports/Pompeii-proef-V5.mp4) · [Afspeelcontrole](Tests/V5/play.jpg) · [Hand 54–56](Tests/V5/hand.jpg).

De lokale runner in Code/HistoraBase laadt de oorspronkelijke lightkit.tsx en nature.ts plus het olijfprofiel uit Lab.tsx. bridge.js zet de JSX-groepen en rendercallback om naar zelfstandig Three.js. Lokale licentie respecteren. Geen kitbestanden delen. quality.js gebruikt LitCard, setCardLights, LightPost met reflecties, probe voor metaal, scherptediepte, gloed en kleurcorrectie, de hemel, volumetrische wolken, terrein, olijven en gras. Baai gebruikt ocean.js en één moment uit swell.bin. Het schip, de straat en de opgraving zijn alleen stilstaande proeven. De vulkanische pluim bestaat uit vervormde 3D-volumes. Het brood gebruikt dezelfde ingesneden geometrie in beide ovens.

Herbouw vanuit Code/HistoraBase met node runner.cjs 155 200 300 en node runner.cjs film, daarna node grade.cjs. Bewaar bestaande caches onder eigen versies bij wijziging. V4 is de ongecorrigeerde tussenversie. V5 tilt donkere halftonen gericht op. Gemeten 8-bit medianen op frames 0, 55, 93, 94 en 149 zijn 82, 84, 88, 89 en 91. Straat 119, baai 118, slot 85.

V4 en V5 Playwright 10/10 geladen, geen zwarte samples. Alleen duurmelding wegens proef. V5 H.264 en AAC mono, 1080 × 1920, 30 fps, 150 frames, 5 s, -14,3 LUFS, -2,1 dBTP. playback.cjs op normale snelheid 150 frames, 0 gedropt. Beeldreeks en hand bekeken. Cut op frame 94 in de pauze van Dan. Nog geen muziek of effecten. Geen handmatige luistercontrole van de mix op telefoon. Alleen na opdracht verder met de film. Controleer dan eerst beweging van schip en rennende jongen, waterlijn, effecten en synchronisatie op de hele opname.

## 17 december · eerdere beeldproef V1

Script V2 akkoord. Audio/Dan-V2.mp3 (59,794 s) beluisterd en vergeleken met Script-V2-Instagram.txt, inclusief CTA, geen ontbrekende woorden gehoord. Eerste vraag eindigt 3,11 s, hervatting 3,53 s, pauze 4,83–5,04 s. Geen tempoaanpassing.

[Vier beelden V1](Tests/Pompeii-V1.jpg) en [opening V3](Exports/Pompeii-proef-V3.mp4). Lokale basis in Code/HistoraBase, baker.js, pom.js en render.cjs. Eigen Three.js-vertaling van de licht- en natuurprincipes, nog geen volledige kitintegratie. Straat, baai en slot zijn compositieproeven. Water, tuigage, aspluim, kledinglicht en verkoling verder detailleren. V1 en V2 vervangen wegens timing en niveau. V3 150 frames, 5 s, -14,3 LUFS, Playwright alleen duurmelding. Frames rond cut bekeken. Afspelen op snelheid met geluid, effecten, muziek en volledige woordtiming staan open. Geen volledige render zonder opdracht.

## Script V2 · 17 december 2026 · goedgekeurd

[Inspreektekst Instagram](Script-V2-Instagram.txt). Circa 55 s zonder extra pauzes. Dan bepaalt de timing. Geen render. Na akkoord vier sleutelbeelden en vijf seconden proef.

1. **Would you stay in Pompeii for eighty-one loaves of bread?** Kortste. Eerste beeld vanuit de oven langs ronde broden naar de jongen met zijn broodschep. Achter hem stijgt de pluim op. Herhaal dit perspectief bij de vondst.
2. Pompeii is running for its life. Why are you checking the oven?
3. Would you run back into a bakery while stones rain down on Pompeii?

Rond 60–70% tijdens de overtocht, vóór het sterfbericht, kort in beeld “Follow for a minute of history every day.” Ook meenemen bij de latere caption. De gesproken oproep blijft HISTORY.

### Feitencheck V2 · vervangt de inschattingen uit de briefing

- [Journal of Roman Archaeology, noot 4](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/3DFB7584C1DC81A0A4741EE2F513D427/S1047759423000429a.pdf) bevestigt 81 verkoolde broden uit de bakkerij van Modestus, MANN 84595 als voorbeeld. [Vindplaats en oude beschrijvingen](https://www.pompeiiinpictures.org/R7/7%2001%2036.htm) bevestigen de afgesloten oven. 1862 niet zelfstandig bevestigd, houd het bij bijna achttien eeuwen.
- [Plinius de Jongere 6.16](https://dcc.dickinson.edu/pliny-letters/6-16) beschrijft de denvorm, lichte puimsteen, reddingsvaart, nacht in Stabiae en dood aan de kust. De admiraal bereikt Stabiae. Geen algemeen landingsverbod suggereren. De overtocht loopt parallel aan de vlucht.
- [Scientific Reports](https://www.nature.com/articles/s41598-021-84456-7) onderbouwt dakinstortingen en hete gas- en asstromen. [Doronzo e.a.](https://pure.hw.ac.uk/ws/portalfiles/portal/55127399/1_s2.0_S0012825222001568_main_1_.pdf) voor de opeenvolgende stromen. Toon geen lava door de straat.
- De leerling, zijn keuze, de rokende oven en het doorbuigen van precies dit dak zijn dramatisering. Zijn verdere lot blijft open. Geen verzonnen citaat. Dag, exacte valsnelheid, pluimhoogte, eerdere beving en aannames over wat alle inwoners wisten blijven buiten V2.
- App gecontroleerd in src/content/verhalen/oudheid/gebeurtenissen.ts, pompeii-disaster, The Destruction of Pompeii. De app vertelt vanuit Plinius de Jongere.

## Oorspronkelijke briefing V1

## Het idee
De jongen is hulpje in een bakkerij in Pompeii. Er zitten 81 broden in de oven als de berg ontploft. Hij moet kiezen: blijven voor het brood, of vluchten.

- **Rode draad:** het brood in de oven. Eerste en laatste beeld: dezelfde oven, eerst met vers brood, aan het eind met verkoold brood dat 1.800 jaar later wordt opgegraven.
- **Vraag voor de kijker:** zou jij blijven voor het brood?
- **Beroemde persoon apart:** Plinius de Oudere, admiraal van de vloot, die mét zijn oorlogsschepen naar de vulkaan toe vaart terwijl iedereen wegvlucht. Hij komt niet terug.
- **Waarom delen:** echt brood van 79 na Chr. dat nog in de oven lag. Bizar, concreet, en het klopt.
- **App:** `pompeii-disaster` ("The Destruction of Pompeii"), hoofdstukken "A Warning Nobody Read", "A Cloud Like a Pine Tree", "Fortune Favours the Brave", "The Surge". Houd feiten gelijk aan de app.

## De reis in 6 wendingen
1. **Gewone dag.** Bakkerij, 81 broden in de oven, Vesuvius vol wijngaarden achter de daken. Niemand weet dat het een vulkaan is.
2. **Oude waarschuwing.** 17 jaar eerder (62 na Chr.) een aardbeving; de stad is nog aan het herbouwen. Verse kalk in de bakkerij.
3. **De pluim.** Rond 13.00 uur een wolk als een parasoldennen, ~30 km hoog. *Verkeerde kant op (25-50%):* het zijn maar lichte steentjes, puimsteen. "Finish the bread."
4. **Het wordt erger.** Puimsteen stapelt ~15 cm per uur, daken kraken. De keuze: blijven of rennen. Hij rent naar zee.
5. **De draai (50-70%), rustige tijdsaanduiding "That night…".** Plinius vaart met oorlogsschepen naar de vulkaan; de kust is geblokkeerd, schepen kunnen niet aanleggen. Wie binnen bleef wacht tot het stopt.
6. **Afloop.** In de ochtend raast een gloeiende aswolk de berg af, sneller dan iemand kan rennen. Pompeii verdwijnt. Bijna 1.800 jaar later openen gravers de oven: de broden liggen er nog, verkoold.

**Rijtje van drie (voorwerpen):** één steentje, nog één, het hele dak.

## Scriptvoorstel V1 (Engels, Instagram)
> You're a baker's boy in Pompeii. Eighty-one loaves are in the oven. And the mountain just exploded.
> You see, nobody here knows Vesuvius is a volcano. It's covered in vineyards.
> Seventeen years ago, an earthquake knocked the town down. So everyone rebuilt. Your bakery still smells of fresh plaster.
> Then, one afternoon, a cloud shaped like a pine tree climbs into the sky.
> Stones start falling. Light ones. Your boss says: finish the bread.
> But the stones keep coming. One. Then another. Then the whole roof.
> Would you stay for the bread?
> You run. Toward the sea.
> Across the bay, an admiral named Pliny launches his warships. Toward the volcano.
> But the shore is choked with ash. The ships can't land. He never comes back.
> That night, the people who stayed inside are still waiting for it to stop.
> At dawn, a cloud of burning ash pours down the mountain. Faster than anyone can run.
> Pompeii disappears.
> Eighteen centuries later, diggers open your oven. The loaves are still inside. Burnt to charcoal.
> You left. The bread stayed.
> Want the full story? Comment HISTORY and I'll send you the link to Histora.

~190 woorden: te lang voor 55-65 s bij ~3 woorden per seconde. Codex kort in tot ~170 woorden en meet op de echte Dan-opname. YouTube en TikTok: zelfde script met de bestaande slotzin "Read the full story in Histora. Link in bio." Volg-belofte rond 60-70% (zie Start en overdracht) inpassen zonder de draai te breken.

### Drie openingen om uit te kiezen
1. "You're a baker's boy in Pompeii. Eighty-one loaves are in the oven. And the mountain just exploded." **Voorkeur:** naam binnen 3 s, vreemd specifiek getal, gevaar.
2. "Your boss wants you to finish the bread. Pompeii is being buried alive." (vreemde handeling + inzet)
3. "Pompeii sat under a volcano. Nobody in Pompeii knew it was a volcano." (platte tegenspraak)

## Feiten om te checken (Codex, met bronnen in dit dossier)
| Claim | Zekerheid | Te checken |
| --- | --- | --- |
| 81 verkoolde broden in de oven van de bakkerij van Modestus, opgegraven in 1862 | Vrij zeker, bekend museumstuk | Aantal, bakkerij, jaar van opgraving (Napels, Archeologisch Museum) |
| "Eighteen centuries later" (79 → 1862 ≈ 1.783 jaar) | Zeker als 1862 klopt | Geen "2.000 jaar" zeggen |
| Aardbeving 62 na Chr., stad nog in herbouw in 79 | Zeker (Seneca, archeologie) | Staat in de app |
| Romeinen zagen Vesuvius niet als vulkaan | Zeker (Strabo: verbrande rotsen, geen herinnering) | Staat in de app |
| Wolk als parasoldennen, ~13.00 uur, ~30 km hoog | Zeker (Plinius de Jongere, Brief 6.16) | "Climbs into the sky" zonder getal mag ook |
| Puimsteen ~15 cm per uur, daken bezweken | Zeker (vulkanologie) | Staat in de app |
| De meeste inwoners vluchtten en overleefden | Waarschijnlijk, schatting | Niet als exact getal brengen |
| Plinius voer met oorlogsschepen naar de vulkaan, kon niet landen bij de kust, stierf bij Stabiae | Zeker (Brief 6.16) | Hij stierf bij Stabiae, níet in Pompeii. Formulering "never comes back" klopt |
| Gloeiende aswolk (pyroclastische stroom) bereikte Pompeii de ochtend van dag 2 | Zeker | Staat in de app |
| Datum 24 augustus of oktober 79 | **Omstreden** | Geen datum noemen in het script, of "79 AD" zonder dag |
| De bakker zegt "finish the bread" | **Verzonnen** voor het drama | Als vereenvoudiging laten zien; vermelden in de eerlijkheidsnoot |

## Beeld en decors (lichtkit en natuurkit)
- **Kleurverloop:** warm ochtendlicht in de bakkerij (ovenvuur als zichtbare lichtbron) → grijsbruin middaglicht onder de aswolk → nacht met bliksem in de pluim en oranje gloed → ochtend met gloeiende aswolk.
- **Eén zichtbare lichtbron per shot:** ovenvuur, olielamp, bliksem, de gloed van de berg, fakkels in de straat.
- **Natuurkit:** Vesuvius met wijngaarden in shot 1 (zomerse/Middellandse-Zeepreset), later bedekt met grijze as.
- **Moeilijkste decor in de eerste vier beelden:** de straat met vallende puimsteen en de baai met schepen.
- **Kostuum:** korte Romeinse tuniek, schort met meel. Geen oranje sjaal (historisch kostuum).
- **In-world borden:** geschilderde winkelpuien, een bord bij de bakkerij, graffiti op muren (bestond echt in Pompeii).
- **Toon het einde van elke val:** steen op het dak, dak dat bezwijkt, brood dat blijft liggen.
- **Ernst:** de dood van inwoners niet expliciet in beeld; de aswolk en de lege straat vertellen het.

## Oplevering
- Instagram met HISTORY, TikTok en YouTube met de gedeelde Dan-CTA.
- Per versie het QA-rapport, duur, frames, LUFS, piek en open punten.
- Na akkoord final.mp4, final-yt-tiktok.mp4, omslag.png en post.md. Eerste reactie alleen op Instagram.
- Overdracht aan Claude voor planning.

## Publicaties
| Platform | Status | Datum | URL | CTA |
| --- | --- | --- | --- | --- |
| Instagram | Ingepland (V2.1, wachtrij 7e36c723-ce7a-442e-8fde-be224e403845) | 19-12-2026 16:00 | volgt na live | HISTORY |
| TikTok | V2.1 ingepland in TikTok Studio | 19-12-2026 16:00 | volgt na live | Link in bio |
| YouTube Shorts | V2.1 ingepland in YouTube Studio | 19-12-2026 16:00 | https://youtube.com/shorts/bn4ED_azHU0 | Link in bio |

## Ingepland door Claude · 17 december 2026

Instagram, YouTube en TikTok staan op 19 december 2026, 16.00 uur (Amsterdam), met omslag en de teksten uit post.md. Alleen Instagram krijgt de eerste reactie.

- De finals zijn ongewijzigd. Geüpload zijn kleinere versies uit Publicatie: `ig-upload-v2.1b.mp4` (36 MB, H.264, SSIM 0,98) en `yt-tiktok-upload-v2.1.mp4` (9,8 MB, HEVC 2-pass, SSIM 0,96). `ig-upload-v2.1.mp4` (77 MB) is te groot voor de bucket en niet gebruikt.
- TikTok: alle vijf hashtags uit de lijst gekozen. De inhoudscontrole (Content check lite) gaf na ~20 min "Something went wrong"; daarna ingepland. Geplande lijst gecontroleerd: één Pompeii-post op 19 dec 16:00.
- Na live: alle drie controleren, Instagram-reactie vastzetten, links invullen, reel toevoegen aan jarvis/reels.json (60,0 s). De map blijft tot dan in productie.

## Evaluatie per platform
| Meetmoment | Views | Retentie 3 s | Gem. kijktijd | Uitgekeken | Shares | HISTORY | Nieuwe volgers | Volgers per 1.000 views |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 24 uur | | | | | | | | |
| 7 dagen | | | | | | | | |






