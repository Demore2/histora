# Histora Video Studio

Dit is de centrale handleiding voor nieuwe Codex-chats. De lokale projectmap is `G:\History App\marketing\1. Histora - Video Studio`. Werk relatief aan deze map, ook in de cloud. De app heet Histora. Communiceer met Quinten in het Nederlands. Schrijf scripts, captions en schermtekst in het Engels.

## Begin van een chat

Lees eerst STATUS.md en alleen het dossier dat bij de vraag hoort. Bij visueel werk bekijk je de character sheet. Gebruik Titanic V8 als referentie voor beeld, montage en geluid. Zoek op de dossiernaam in productie en gepost als de map is verplaatst. De oude chats zijn niet nodig. Houd de context klein. Geef bij afronding de versie, links, controles, open punten en volgende stap. Werk STATUS.md en het betreffende dossier bij. Bewaar nieuwe, herbruikbare lessen hier zodra ze bevestigd zijn.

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

## Personages en beeld

De jonge tijdreiziger ervaart steeds een andere periode. Behoud zijn bruine kuif, sproeten, grote ogen en oranje accent. Wissel rol, uniform, jas en accessoires per periode. Gebruik getekende, beweegbare stickmanfiguren in een ruimtelijke wereld. Geef de figuren meer beweging en wissel gezichtsuitdrukkingen bij belangrijke verhaalwendingen. Laat blik, wenkbrauwen en mond samen reageren. Animeer het hele figuur als één geheel met gebogen knieën, voetcontact, tegengestelde armzwaai, oogreacties en meebewegende kleding. Geen los gezicht op een cilindervormig lijf. Geef omstanders verschillende silhouetten, gezichten, kleding en bewegingen. Alleen de hoofdpersoon draagt zijn kenmerkende sjaal.

Gebruik de codegestuurde V8-aanpak met Three.js, Canvas en waar nuttig Blender. V8 gebruikt FFmpeg en Puppeteer. Remotion is optioneel. Geen gegenereerde stilstaande beelden als animatievervanger. Wissel totaal, reactie, detail en perspectief af. Teken voor- en achteraanzicht apart. Maak een profiel vóór een doorlopende cameradraai. Controleer bij extreme poses zowel de tekenruimte als de camerakaders. Voeten op het dek, reling ervoor, passagiers op banken binnen de romp. Laat water en objecten dezelfde golfbeweging volgen. Controleer reflecties, doorkijk en vaarrichting. Laat beeld en camera het script ondersteunen.

## Montage en efficiëntie

Render direct in 1080 × 1920 (verticaal 9:16), 30 fps, H.264 met AAC. Mix het geluid rond -14 LUFS en meet de geïntegreerde luidheid van de volledige export. Korte leesbare ondertitels met donkere rand. Gebruik oranje spaarzaam voor belangrijke woorden, cijfers en CTA. Houd ruimte voor platformknoppen. Laat zachte omgevingsgeluiden meebewegen met de scène. Controleer stem, laatste zin en eindstilte op telefoonvolume.

Controleer eerst losse kaders, dan een korte bewegingsproef voor nieuwe technieken. Hergebruik goedgekeurde elementen. Render alleen gewijzigde shots als dat kan. Gebruik per productie een eigen framecache. De oude V8-scripts delen tijdelijke bestandsnamen. Isoleer die vóór hergebruik. Bewaar vorige goedgekeurde exports. Controleer de eindvideo rond elke overgang op afsnijding, dubbele figuren, glijdende voeten, haperingen en audio-sync. Controleer ook speelduur, resolutie en frames. Bekijk beweging daadwerkelijk voordat je die als beoordeeld beschrijft.

## Playwright-controle

Voer vanaf de projectmap voor iedere nieuwe 30fps-export `node tools/playwright/review.cjs "pad/naar/versie.mp4" "pad/naar/nieuwe-testmap"` uit met Node, Chrome, FFmpeg en FFprobe. Installeer bij een nieuwe checkout via `npm.cmd ci --prefix tools/playwright`. FFmpeg neemt elk vijftiende frame. Playwright controleert of de beelden laden, signaleert bijna zwarte beelden en maakt overview.jpg. Bekijk index.html en metrics.txt. Controleer beweging, overgangen en spraak apart.

Start bij productie `node tools/playwright/watch.cjs "pad/naar/Exports"` in een aparte terminal. Schrijf eerst naar .tmp.mp4 buiten Exports en verplaats alleen afgeronde versies naar Exports. Stop vóór overdracht met Ctrl+C. Voor een eenmalige controle gebruik je --once. De controle slaat final.mp4 over. Bekijk per versie QA/*/result.json, ook voor stille proeven. Duur en geluid zijn bij korte proeven indicatief. Bekijk elke overgang in beweging en controleer audio-sync handmatig.
