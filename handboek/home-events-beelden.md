# Home/reiskaart, events, beelden

> Uit de root-CLAUDE.md gehaald op 2026-12-02 (regels 1076-1192), tekst ongewijzigd.

### Home: de reis van Rome tot vandaag (`reis-kaart.tsx`, `getTijdlijn`/`bepaalReis` in `queries.ts`, 1.4.2)

Bovenaan Home staat één kaart met één actie (wens van de eigenaar, 2026-10-26). Hij vervangt de
redactionele hero ("Featured", `getUitgelichtVerhaal`), `RecommendedStoryCard` en de vaste rij
"Continue reading".

- **Alle verhalen vormen één tijdlijn** (`getTijdlijn()`): op tijdperk (`Tijdperk.nummer`), dan op
  **`Verhaal.beginJaar`**, dan op id. Het eerste verhaal is `rome-rise` (753 v.Chr.).
- **`beginJaar` is verplicht** (geboortejaar of begin van de gebeurtenis, negatief = v.Chr.) — een
  nieuw verhaal zonder valt dus niet stilletjes buiten de volgorde maar is een compileerfout, en
  `validate:content` keurt een `beginJaar` na `jaar` af. `jaar` blijft het eindpunt.
- **`bepaalReis(progress, completedStories)`** is zuiver en sinds 1.4.4 **strikt chronologisch**: de
  kaart toont altijd het eerste niet-uitgelezen verhaal op de tijdlijn — `begin`, `volgende`, of
  `verder` ("Chapter n of 8") als juist dát verhaal half gelezen is — en `klaar` als alles uit is.
  Tot 1.4.3 ging elk half open verhaal vóór; dat haalde de reis uit volgorde (wens van de eigenaar).
  `bepaalRoute` volgt dezelfde regel voor de volgende halte.
- **"Pick up where you left off" (`OppakKaart`, `bepaalOppakken`)** staat direct onder de reiskaart:
  het half gelezen verhaal dat níét op de reiskaart staat, het laatst gelezen eerst. Dat moment is
  `StoryProgress.laatstGelezenOp` (gezet in `completeChapter`), **alleen lokaal** — `updated_at` op
  de server is onbruikbaar, want elke push schrijft alle verhalen met dezelfde tijd. Zonder moment
  (oude voortgang, ander toestel) beslist de tijdlijn. De rij "Continue reading" is daarmee weg.
- **De kaart wacht op de hydratie** van `story-progress-store` en `voortgang-store`, en tikken gaat
  naar het hoofdstukkenoverzicht (`/verhaal/[id]`), niet de reader in: daar staan de poorten.
- **Volgorde op Home:** reiskaart → oppak-tegel → nieuw-kaart(en) → advertentie → één
  **`TijdperkTegel`** per tijdperk, onder elkaar (scène + waas in de tijdperkkleur + "x/y read"
  geen pijltje: de hele tegel is aan te tikken). Sinds 1.4.3 zónder Phoxy-kop (wens van de eigenaar: scène plus vos maakte Home te druk). De carrousels per tijdperk (`TijdperkRij`) zijn weg.
- **"New hot topics" is weg (1.4.3).** Die rij toonde wekenlang dezelfde zes verhalen. In de plaats:
  **`NieuwVerhaalKaart`** ("New story: …") voor elk verhaal dat in de laatste **`NIEUW_DAGEN` (7)** dagen
  is toegevoegd (`isNieuw`/`getNieuweVerhalen` in `queries.ts`, op `Verhaal.toegevoegdOp`), plus een
  labeltje "New" op de `TijdperkTegel` en op de halte in de routekaart. Alles verdwijnt na een week vanzelf;
  er is niets op te ruimen. Hooguit twee kaarten (de nieuwste), anders wordt Home een lijst bij een release van meerdere
  verhalen tegelijk. De kaart blijft weg voor een uitgelezen verhaal en als de reiskaart al hetzelfde
  verhaal noemt. `vandaag` komt uit **`useVandaag()`** (lokale datumsleutel, opnieuw gemeten bij elke
  terugkeer naar de voorgrond), niet uit een `new Date()` tijdens het renderen. **Zet bij een nieuw verhaal
  `toegevoegdOp` op de dag dat het live gaat**, niet de dag dat je het schrijft — anders is de week al
  half om voordat iemand het ziet. `validate:content` weigert een datum in de toekomst.
  `getNieuwToegevoegd()` bestaat nog als sortering eronder.
- **`tijdperk/[id]` is een routekaart** (`bepaalRoute()`): de haltes zigzaggen van boven naar
  beneden, verbonden door een SVG-pad (`react-native-svg`), doorgetrokken na een uitgelezen
  verhaal en gestippeld daarna. De volgende halte pulseert en daar staat Phoxy (`ROUTE_VOS`, op weg met kaart en
  tas, uit `scripts/prepare-route-fox.mjs`). **Elke halte is vrij aan te klikken** — de route is een volgorde, geen
  slot. Bovenaan "Start at the beginning" / "Continue the route".
- **Het pad is `components/route-pad.tsx` (`RoutePad`)**, gedeeld met `verhaal/[id]/chapters` (1.4.3):
  ook de hoofdstukken van een verhaal zijn een routekaart in plaats van een raster van tegels. Daar is
  een halte **wél** een slot — een `RouteHalte` zonder `onPress` is gedimd en niet aan te tikken — en
  een vergrendeld hoofdstuk toont een slot in plaats van zijn scène. Wijzig het pad op één plek.

### Events (`soort: 'gebeurtenis'`, `events-sectie.tsx`, `isEvent`/`bepaalEvents` in `queries.ts`, 2026-10-28)

Gebeurtenissen zijn sinds 2026-10-28 **losse events** (wens van de eigenaar, naar Historo/Paladin):
korter (4-5 hoofdstukken, ~5 min), **geen halte** op de routekaarten van Explore of op de reiskaart,
en **geen personage**. Zes stuks: `rome-rise` ("The Founding of Rome") en `pompeii-disaster` (beide
herschreven, zelfde id's), `fall-of-constantinople`, `black-death` (`middeleeuwen/gebeurtenissen.ts`),
`fall-of-the-berlin-wall`, `moon-landing` (`twintigste-eeuw/gebeurtenissen.ts`).

- **`getReisTijdlijn()` is de tijdlijn zonder events**; `bepaalReis`, `bepaalRoute` (dus ook
  `TijdperkTegel`) en `bepaalInstapVerhaal` (de intro) gebruiken hem — een event is dus nooit het
  eerste verhaal na de intro. `getTijdlijn()` houdt alles, onder meer voor de "New"-sortering.
- **Home: `EventsSectie`** onder de oppak-tegel: één uitgelicht event (het nieuwste dat je niet uit
  hebt, label "New event" binnen `NIEUW_DAGEN`) en een rij met de rest, gelezen met een vinkje.
  `bepaalOppakken` en de `NieuwVerhaalKaart` op Explore slaan events over, anders staan ze dubbel.
- **Reader**: de laatste knop is "Finish event" (`handleRondEventAf`): uitgelezen + de 40 Dukaten van
  het verhaal, geen `unlockCharacter`, geen venster. `personage.naam` blijft verplicht en draagt de titel.
- **Profiel**: de collectie telt en toont alleen verhalen over personen. Wie Rome of Pompeii vóór deze
  wijziging ontgrendelde houdt die rij in `character-unlock-store`, en **die blijven meetellen voor de
  mijlpalen** — de badges worden afgeleid, dus wegfilteren zou een behaalde badge terug op slot zetten.
- Events houden hun `tijdperkId` (kleur, en de trivia leest het tijdperk uit `story_catalog`).
- **Nieuw event = het recept "Adding a story"**, met `soort: 'gebeurtenis'`, 4-5 hoofdstukken en in
  `<era>/gebeurtenissen.ts`; 16:9-beelden (4 scènes + omslag, 7,5 credits). De oude quizrijen van
  Rome h5-8 en Pompeii h6-8 staan nog in `story_quizzes` (feitelijk juist, dus nuttig voor de trivia);
  hun h1-4/h1-5 zijn via `correctie` op dezelfde id's vervangen.

### Images (portretten + scènes — gebundeld, LAUNCH-PLAN.md B1/B2)

Two separate image sets, same pattern: an explicit `require()` map in `src/constants/`, files
named after the id, no remote URLs anywhere in `src/`.

**Portraits** — one per story, `assets/images/characters/<verhaal-id>.webp` →
`CHARACTER_IMAGES` (details below).

**Scenes** — one per chapter, `assets/images/scenes/<verhaal-id>-<chapter-id>.webp` →
`SCENE_IMAGES` in `src/constants/scene-images.ts`. Each scene is used **twice**: as the chapter's
opening `{ type: 'afbeelding' }` block (16:9 `expo-image` with caption) and as
`Chapter.afbeelding`, which `hoofdstuk-tegel.tsx` draws behind the Roman numeral under a 45%
scrim. The tile only shows it when the chapter is **unlocked** — a locked tile stays flat grey, so
unlocking the next chapter literally reveals a picture. **All 20 stories (160 chapters) have a
scene** — Ashoka's eight closed the last gap — the Oudheid landed in B2, the other 15 in B2b. A chapter without one would just render
text, so nothing breaks if a future story arrives before its images. Generation:
`npm run generate:images:scenes` (`scripts/generate-scene-images.mjs` — same download/`--only`/
`--force` approach as the portrait script, `aspect_ratio: '16:9'`, one shared style suffix, and it
survives a single failed prompt instead of aborting the batch).

All 20 portraits are **local bundled assets** (20 files, 20 `require()` entries, no gaps). `assets/images/characters/<verhaal-id>.webp` — the
filename is always exactly the `Verhaal.id` slug — is `require()`d by
`src/constants/character-images.ts`, and every story sets
`afbeelding: CHARACTER_IMAGES['<its-id>']`. `Verhaal.afbeelding` is typed `ImageSourcePropType`,
not `string`. There are no remote image URLs left in `src/`.

Consumers (`verhaal-kaart.tsx`, `verhaal-carousel-kaart.tsx`, `character-grid.tsx`,
`character-unlock-modal.tsx`) render with **`expo-image`** (`contentFit`/`transition`, not RN
`Image`/`resizeMode`), falling back to a `portretKleur` block or `Illustratie` when `afbeelding`
is absent.

`src/constants/generated-images.ts` is now a re-export shim for `CHARACTER_IMAGES` (the 4
expiring `replicate.delivery` URLs are gone); import `CHARACTER_IMAGES` in new code.

Adding a portrait: drop `assets/images/characters/<verhaal-id>.webp`, add the `require()` line to
`CHARACTER_IMAGES` (the map is deliberately explicit, not `require.context`, so a missing file is
a build error rather than a blank card), then point the story's `afbeelding` at it. Generation:
`npm run generate:images:r9` (`scripts/generate-portrait-images.mjs` — downloads the bytes into
`assets/`, supports `--list` / `--only <ids>` / `--force`) and `orchestration-controller.mjs`.

**Node scripts that load the content need `scripts/asset-require-shim.mjs`** — `require()` does
not exist in Node's ESM scope and a `.webp` isn't importable there, so the shim stubs `require` to
return the path. `validate-content.mjs` and `recalculate-read-times.mjs` already import it; any new
content-loading script must too.

### Pilot "boek": events voorop (2026-12-07, lokaal gebouwd, nog niet live)

Eén event, `french-revolution` (8 hoofdstukken + 3 zijhoofdstukken), als proef voor de overstap van
personen naar een geschiedenisboek. Staat in `vroegmoderne-tijd/gebeurtenissen.ts`; nl in
`vertalingen/nl/french-revolution.ts`; quiz in `scripts/seed/quizvragen/french-revolution.json`; SQL in
`supabase/french-revolution-seed.sql` (door de eigenaar te draaien, niet uitgevoerd).

- **`Verhaal.zijhoofdstukken?`** (`Zijhoofdstuk`, id >= 100, `na` = na welk hoofdstuk): staan NIET in
  `chapters` en niet in `story-progress-store` (daar telt `completedChapters.length` op ~10 plekken als
  "gelezen"). Gelezen-status: lokale `zijhoofdstuk-store` (nog geen server-sync; in `wisLokaleGebruikersgegevens`).
  Reader: `chapterId >= 100` = zijhoofdstuk (geen quiz, "Mark Complete" zet alleen de lokale vlag, link naar het volledige persoonsverhaal).
- **Eventpagina**: `chapters.tsx` toont `GebeurtenisOverzicht` zodra `zijhoofdstukken` bestaat (poorten/vensters blijven daar).
- **Home** (`home-boek.tsx`): `DoorgaanKaart` (`bepaalDoorgaan`: laatst gelezen half verhaal, events tellen mee, anders
  het pilot-event), `OppakKaart` blijft, `WeekEventKaart` (`bepaalEventVanDeWeek`, roteert per week), `TriviaKaart`,
  `GroteEventsRaster`, `OntmoetPersonen` (ontgrendeld persoonsverhaal of gelezen zijhoofdstuk). `ReisKaart` en
  `EventsSectie` zijn orphaned op Home (de chronologische reis van Rome af staat er dus niet meer).
- **Tijdperkpagina**: `bepaalRoute(..., true)` neemt events mee als halte. Een tijdperk in `EVENTS_ALLEEN_TIJDPERKEN`
  (`queries.ts`, nu `oudheid` en `middeleeuwen`) toont **uitsluitend events** (op `beginJaar`), ook op de `TijdperkTegel`, zodat aantal en
  percentage kloppen; tijdperk 2 t/m 5 volgen: zet hun id in die lijst. Personen uit zo'n tijdperk blijven bestaan en openen via
  link, doorgaan-kaart, persoonskaart en zijhoofdstuk. `isPersoonInEventsTijdperk` houdt ze uit `NieuwVerhaalKaart` (Explore).
  Wat nog op de volledige tijdlijn leunt en dus onveranderd is: `bepaalInstapVerhaal` (intro kiest nog een persoon uit het
  gekozen tijdperk), `getVolgendVerhaal` (nergens meer aangeroepen), de mijlpalen (`prestaties.ts`: tellen hoofdstukken, uitgelezen verhalen en personages,
  niet de tijdlijn; een gelezen zijhoofdstuk telt in geen van de drie), de gratis leeslimiet (per verhaal-id).
- **Bastille niet op Home**: `NIET_OP_HOME` + `getHomeEvents()` (`queries.ts`) voor Great events, event van de week en het
  startvoorstel; blijft in Explore, en wie erin bezig is houdt de doorgaan-kaart (`bepaalDoorgaan` kijkt daar naar de hele tijdlijn).
- **Persoonskaart**: tikken op iemand in "People you have met" opent `persoon-kaart.tsx` (de enige `Modal` op Home; sluit eerst,
  navigeert pas daarna, op iOS na 800 ms). Inhoud: `Zijhoofdstuk.persoon.kaart` (`Persoonskaart` in types.ts: `rol`, `tekst` 2-4
  zinnen, optioneel `citaat`, inline `{ en, nl }`); zonder kaart `ondertitel` + `teaser` van het persoonsverhaal. Een citaat
  alleen met een herleidbare bron (geen "let them eat cake"; Marie Antoinette en Napoleon hebben daarom er geen).
- **Zijhoofdstuk-keuze** (reader): staat er na het gelezen hoofdstuk een nog ongelezen zijhoofdstuk (`na === chapterId`), dan
  toont de footer een keuze (zijhoofdstuk lezen of doorgaan met titel; na het laatste hoofdstuk: "Skip and finish the event").
  Lezen = `router.replace` naar de reader met `door=1`; "Mark Complete" van het zijhoofdstuk gaat dan door naar hoofdstuk
  `na + 1`, of terug naar het laatste hoofdstuk (daar staat "Finish event"). Zonder `door=1` (vanuit de eventpagina) blijft het terug naar het overzicht.
  Geen modal: dus geen conflict met quiz, ontgrendel- of mijlpaalvensters.
- **Beelden stijl C** ("Luxury illustrated history book plate ..."): alleen ids met prefix `french-revolution`/`robespierre`
  in `generate-scene-images.mjs` (`STIJL_C_PREFIXEN`); resize na generatie naar 1024 px WebP q72 (Python PIL, `python -c`
  zonder `-I`). 9 beelden = $0,36. Omslag = `store/stijltest-bastille/C_boek.png` verkleind.
- **Web-voorbeeld**: `metro.config.js` geeft op web een lege module voor `react-native-google-mobile-ads` (de webbundel
  faalde anders op die native import; Android/iOS onaangetast).

### Oudheid als events (blok B, 2026-12-07, lokaal, nog niet live)

`oudheid` toont alleen events (zie hierboven), in volgorde van `beginJaar`: The Pyramids (`the-pyramids`, 8 hfst, Tutankhamun +
Cleopatra) → The Rise of Rome (`rome-rise`, uitgebreid van 4 naar 8, Hannibal + Spartacus + Caesar) → The Rise of Greece
(`rise-of-greece`, 8, Socrates + Alexander) → The Kalinga War (`kalinga-war`, 5, Ashoka) → The Great Wall of China
(`great-wall-of-china`, 5, Qin Shi Huang) → Pompeii (1 zijhoofdstuk, Nero). Alle 10 Oudheid-personen zijn zo bereikbaar.
- Bron en bouw: dataformaat `[en, nl]`-paren; de bouwscripts staan niet in de repo (scratchpad). De TS komt in
  `oudheid/gebeurtenissen.ts`, nl in `vertalingen/nl/<id>.ts` (hash-sleutels), quiz in `scripts/seed/quizvragen/<id>.json`
  (rome 5-8: `rome-rise-hoofdstuk-5-8.json`; het oude `rome-rise.json` is ongemoeid), SQL in `supabase/oudheid-events-seed.sql`
  (door de eigenaar te draaien, niet uitgevoerd). Alleen en + nl; fr/de vallen terug op Engels.
- Beelden: stijl C, scène-id's `rome-rise-9..12` (5-8 bestonden al van het oude verhaal), `the-pyramids-1..8`,
  `rise-of-greece-1..8`, `kalinga-war-1..5`, `great-wall-of-china-1..5`; omslag = kopie van een hoofdstukbeeld
  (`characters/<id>.webp`). De bestaande rome-rise-1..4 zijn nog olieverf (andere stijl dan 5-8).
- **rome-rise 4 -> 8 hoofdstukken**: wie 4/4 uit had, houdt `completedStories` (dus "uitgelezen" op Home/Explore/routes), geen
  tweede Dukaten- of ontgrendeling (events hebben geen personage). Hoofdstuk 5-8 staan open (4 is gelezen). Bijwerking: de
  leeslimiet-poort (`controleerLeesToegang`) beschouwt het verhaal niet meer als uitgelezen (4 < 8 hoofdstukken) en telt het
  voor gratis lezers weer als geopend verhaal van de dag; `completedChapters.length` (4) telt in sommige tellers mee als 4/8.

- Zijhoofdstukken: 150-200 woorden Engels, nl inline (`{ en, nl }`) in het blok zelf; geen zin "full story has its own place in Histora" (de knop zegt dat al). De twee seed-SQL-bestanden (oudheid-events, french-revolution) zijn NIET te draaien: quiz via `scripts/seed/quizvragen-events.mjs`, catalogus via `npm run sync:verhaalcatalogus`.

### Middeleeuwen als events (blok C, 2026-12-07, live op Android 1.5.3)

`middeleeuwen` staat nu in `EVENTS_ALLEEN_TIJDPERKEN` (`queries.ts`): alleen events, op `beginJaar`. Volgorde: Charlemagne's Empire (`charlemagnes-empire`, 5 hfst + 1 zijhoofdstuk, Charlemagne) -> Battle of Hastings (`battle-of-hastings`, 5 + 1, William) -> The Crusades (`the-crusades`, 5 + 2, Saladin + Richard) -> The Mongol Empire (`the-mongol-empire`, 5 + 2, Genghis + Marco Polo) -> Mali's Golden Age (`malis-golden-age`, 5 + 1, Mansa Musa) -> Black Death (bestond, 4 hfst, geen zijhoofdstuk) -> The Hundred Years' War (`hundred-years-war`, 5 + 1, Joan) -> The Printing Press (`the-printing-press`, 4 + 1, Gutenberg) -> Fall of Constantinople (bestond, 4 hfst + zijhoofdstuk Vlad na hoofdstuk 4). Geen bestaand hoofdstuknummer is veranderd; Vlad is een zijhoofdstuk (id 101), dus lezers die het event uit hebben merken niets. Alle 10 persoonsverhalen en hun id's blijven bestaan.
- De zeven nieuwe events staan in `middeleeuwen/gebeurtenissen-nieuw.ts` (niet in `gebeurtenissen.ts`); nl in `vertalingen/nl/<id>.ts` (hash-sleutels, zijhoofdstukken inline `{ en, nl }`); quiz in `scripts/seed/quizvragen/<id>.json` (1 vraag per hoofdstuk) en toegevoegd aan `SETS` in `quizvragen-events.mjs` (gedraaid 2026-12-07; op de nieuwe id's staan geen oude vragen in de database, black-death en fall-of-constantinople houden hun 4 vragen).
- **Volgorde-truc**: `hundred-years-war` heeft `beginJaar: 1346` (Crécy), niet 1337, zodat hij na Black Death (1346, id sorteert eerst) komt, zoals de eigenaar wilde. `periodeLabel` zegt wel 1337 - 1453.
- Beelden: stijl C (prefixen in `STIJL_C_PREFIXEN`), 34 scènes + 7 omslagen (kopie van een hoofdstukbeeld), 1024 px WebP q72, ca. 3,8 MB. Het model tekent middeleeuwse scènes steeds te laat (plaatharnas, stenen kastelen, drie-mast-schepen, 19e-eeuwse kanonnen): zet in de prompt de eeuw-eigen uitrusting en wat er NIET in mag ("no plate armour", "no stone walls", "single-masted").
- Bevestigde twijfelgevallen als legende of omstreden in de tekst gezet: pijl in Harolds oog, Marco Polo's reis, Mansa Musa's goudprijs en gevolg, doden bij Merv, het graf van Genghis, Charlemagnes geboortejaar, Vlads aantal gespietsten.

### Vroegmoderne tijd als events (blok D, 2026-12-07, live op Android 1.5.3)

`vroegmoderne-tijd` staat in `EVENTS_ALLEEN_TIJDPERKEN`. Volgorde op `beginJaar`: The Renaissance (`the-renaissance`, 1400, Leonardo) -> Columbus Reaches the Americas (`columbus-americas`, 1492, Columbus) -> The Reformation (`the-reformation`, 1517, Luther) -> Fall of the Aztec Empire (`fall-of-the-aztec-empire`, 1519, Cortés) -> The Ottoman Golden Age (`ottoman-golden-age`, 1520, Suleiman) -> England Breaks with Rome (`england-breaks-with-rome`, 1527, Henry VIII) -> The Scientific Revolution (`scientific-revolution`, 1543, Galileo) -> The Spanish Armada (`spanish-armada`, 1588, Elizabeth I) -> Versailles and the Sun King (`versailles-sun-king`, 1661, Louis XIV) -> The Rise of Russia (`rise-of-russia`, 1682, Catherine; hoofdstukken vanaf Peter) -> French Revolution (bestond) -> Storming of the Bastille (alleen Explore). Elk nieuw event: 5 hoofdstukken + 1 zijhoofdstuk (150-200 woorden) met personenkaart; alle 10 persoonsverhalen en id's blijven bestaan. `french-revolution` en de Bastille zijn niet gewijzigd.
- Bron: `vroegmoderne-tijd/gebeurtenissen-nieuw.ts` (export `vroegmoderneTijdEvents`), nl in `vertalingen/nl/<id>.ts`, quiz in `scripts/seed/quizvragen/<id>.json` en in `SETS` van `quizvragen-events.mjs` (NIET met `--apply` gedraaid; op de nieuwe id's staan geen oude vragen). Beelden: 50 scènes + 10 omslagen (kopie van een hoofdstukbeeld), stijl C, ca. 4,2 MB scènes + 0,85 MB omslagen. `getVolgendVerhaal` wordt nergens gebruikt; Home toont events op `toegevoegdOp` (alle gelijk: 2026-12-07) en dan tijdlijn, dus de eerste vier "Great events" blijven Oudheid.
- Beeld-valkuilen: een naakt beeld (David) geeft "NSFW content detected" bij Replicate (prompt omgezet naar het Sixtijnse plafond); het model tekent anachronismen (microfoon op een kansel, torenkraan, straatlantaarn, platte pet, Colombiaanse vlag, Nederlandse vlag, Viking-schip voor een Spaans schip, afgebouwde koepel van Sint-Pieter): zet "no ..." in de prompt. Zwarte balken boven/onder worden bij de verkleining automatisch weggesneden.

### Industriële revolutie als events (blok E, 2026-12-08, live op Android 1.5.3)

`industriele-revolutie` staat in `EVENTS_ALLEEN_TIJDPERKEN`. Volgorde op `beginJaar`: The Age of Steam (`age-of-steam`, 1769, Watt) -> The Napoleonic Wars (`napoleonic-wars`, 1803; zijhoofdstuk over Nelson zonder verhaalId, Napoleon zelf staat al in `french-revolution`) -> Darwin and the Theory of Evolution (`theory-of-evolution`, 1831) -> The Victorian Age (`victorian-age`, 1837, Victoria) -> California Gold Rush (bestond, 1848, ongewijzigd) -> The Underground Railroad (`underground-railroad`, 1849, Tubman) -> The Crimean War (`crimean-war`, 1853, Nightingale) -> The American Civil War (`american-civil-war`, 1861, Lincoln) -> German Unification (`german-unification`, 1864, Bismarck) -> The War of the Currents (`war-of-the-currents`, 1879, Edison + Tesla). Elk nieuw event: 5 hoofdstukken + 1 zijhoofdstuk (2 bij de stroomoorlog); alle 10 persoonsverhalen en id's blijven bestaan.
- Bron: `industriele-revolutie/gebeurtenissen-nieuw.ts` (export `industrieleRevolutieEvents`), nl in `vertalingen/nl/<id>.ts`, quiz in `scripts/seed/quizvragen/<id>.json` (5 vragen) en in `SETS` van `quizvragen-events.mjs` (gedraaid 2026-12-08). Beelden: 45 scenes + 9 omslagen (kopie van een hoofdstukbeeld) + portret `characters/horatio-nelson.webp` (voor het Nelson-zijhoofdstuk), stijl C, 1024 px WebP q72, ca. 3,4 MB. Replicate-kosten $2,12 (45 + 7 overgedaan + Nelson).
- Zwakke beelden: `age-of-steam-4` (geen echte Rocket, 1850s-locomotief met afgedekte wagen), `crimean-war-3` (bell tents zien eruit als tipi's), `underground-railroad-5` (geen zwarte soldaten in beeld), het Nelson-portret (jong, beide armen), `napoleonic-wars-3` en de Duitse beelden (hoge hoeden naast helmen).
- Overlap-regel (eigenaar, 2026-12-08): geen hoofdstuk dat een bestaand event overdoet, en een zijhoofdstuk herhaalt niet wat de hoofdstukken van hetzelfde event al vertellen. `napoleonic-wars` begint in 1803; Napoleon is bereikbaar via zijhoofdstuk 101 van `french-revolution`.
- Als mythe of omstreden in de tekst gezet: ketteldeksel van Watt, Watt en de uitvinding van de stoommachine (Newcomen), Napoleons lengte, dodental Rusland (schatting), Darwins vinken (Gould, naam later) en Wallace, Oxford-debat 1860, quiltcodes, Tubman 13 tochten en circa 70 mensen, Emancipatieproclamatie alleen in opstandige staten, doden Burgeroorlog 620.000-750.000, Emser Depesche (ingekort, niet vervalst), Tesla's 50.000 dollar en het verscheurde contract, Topsy (1903, na de stroomoorlog).

### Twintigste eeuw als events (blok F, 2026-12-08, live op Android 1.5.3)

`twintigste-eeuw` staat in `EVENTS_ALLEEN_TIJDPERKEN`. Volgorde op `beginJaar`: Discovery of Radioactivity (`discovery-of-radioactivity`, 1896, Curie) -> Titanic (bestond) -> First World War (bestond) -> Russian Revolution (bestond, nieuw zijhoofdstuk 101 Stalin na hfst 5) -> The Rise of Nazi Germany (`rise-of-nazi-germany`, 1919-1939, Hitler) -> The Second World War (`second-world-war`, 1939, Churchill) -> The Atomic Bomb (`atomic-bomb`, 1942, hoofdstukken vanaf 1938, Einstein) -> D-Day (bestond) -> India's Independence (`indias-independence`, 1947, Gandhi) -> The Chinese Revolution (`chinese-revolution`, 1949, tot 1976, Mao) -> The Civil Rights Movement (`civil-rights-movement`, 1955, King) -> Fall of the Berlin Wall (bestond) -> The Cuban Missile Crisis (`cuban-missile-crisis`, 1962, Kennedy) -> Moon Landing (bestond, nieuw zijhoofdstuk 101 Armstrong na hfst 4) -> Chernobyl (bestond). Elk nieuw event: 5 hoofdstukken + 1 zijhoofdstuk (id 101, `na` 5) met personenkaart en verhaalId; bestaande hoofdstukken ongewijzigd, alle 10 persoonsverhalen blijven bestaan.
- Bron: `twintigste-eeuw/gebeurtenissen-nieuw.ts` (export `twintigsteEeuwEvents`); de zijhoofdstukken Stalin en Armstrong staan inline in `gebeurtenissen.ts`. nl in `vertalingen/nl/<id>.ts`, quiz in `scripts/seed/quizvragen/<id>.json` (5 vragen, elk over het eigen hoofdstuk) en in `SETS` van `quizvragen-events.mjs` (gedraaid 2026-12-08). Beelden: 40 scenes + 8 omslagen (kopie van een hoofdstukbeeld), stijl C, 1024 px WebP q72, ca. 2,8 MB; Replicate $2,04 (40 + 11 overgedaan). Portretten van de tien personen bestonden al.
- Overlap-keuzes: D-Day en de atoombommen staan in `second-world-war` in een zin; Hiroshima/Nagasaki alleen in `atomic-bomb`; Hitlers opkomst alleen in `rise-of-nazi-germany`; de Muur niet in `cuban-missile-crisis`; de landing niet in het Armstrong-zijhoofdstuk; Hitler, Stalin en Mao hebben geen citaat op hun kaart en staan niet heldhaftig beschreven.
- Gevoelig: de Holocaust is hoofdstuk 4 van `second-world-war` (lege spoorlijn als beeld, geen slachtoffers, geen weetje); Hiroshima-beeld zonder lichamen; geen hakenkruizen of SS-tekens in welk beeld dan ook (het model tekende ze toch op de Rijksdag en op een politiekraag: zet "no insignia/emblems/runes" in de prompt, en controleer elk Duits beeld); het model tekent vlaggen en ster-emblemen bij Chinese en Indiase scenes steeds opnieuw (nog een klein rood vlagje in `chinese-revolution-3`, een portretje boven de poort in `chinese-revolution-5`, Amerikaanse vlag en tekst in `civil-rights-movement-1`).
- King (burgerrechten): toespraken en brieven zijn auteursrechtelijk beschermd; in de tekst alleen samengevat, alleen de titel "I Have a Dream", geen citaat op zijn kaart.
- Als mythe, omstreden of geschat in de tekst gezet: Becquerels bewolkte dagen, Rijksdagbrand (Van der Lubbe), nazi's nooit een meerderheid (37,3% juli 1932) en Hitler benoemd, Poolse cavalerie tegen tanks, Sovjet-doden circa 27 miljoen, doden WO II 70-85 miljoen, Hiroshima/Nagasaki (140.000 resp. 40.000-80.000), Einstein werkte niet aan het Manhattanproject, Partition (200.000-2 miljoen, 12-15 miljoen vluchtelingen), Bengaalse hongersnood 2-3 miljoen, Grote Sprong 15-45 miljoen (meeste schattingen rond 30), Luding-brug, Rosa Parks als activist en Claudette Colvin eerder, Archipov op B-59 (details omstreden), de geheime Jupiter-afspraak, Armstrongs "(a) man".
- Zwakke beelden: `chinese-revolution-3` en `-5`, `civil-rights-movement-1` (zie boven), `civil-rights-movement-3` (onleesbare borden), `second-world-war-2` (koepel lijkt op het Capitool), `cuban-missile-crisis-5` (ster op het vliegtuig), `cuban-missile-crisis-1` (soldaten bijna modern).

### Hedendaags als events + twee extra twintigste-eeuwse events (blok G, 2026-12-08, live op Android 1.5.3)

`hedendaags` staat in `EVENTS_ALLEEN_TIJDPERKEN`: nu zijn alle zes tijdperken events-alleen. Gevolgen: `bepaalInstapVerhaal` (intro) kiest overal een event; de `nieuwVerhaal`-kaart op Explore is leeg (`?? null`, geen persoon valt er meer onder); opwarmvragen, trivia en het tijdperkscherm leunen niet op personen en hoefden niet aan. Volgorde op `beginJaar`: The Fight for the Planet (`fight-for-the-planet`, 1962, Maathai) -> The Hunt for Black Holes (`hunt-for-black-holes`, 1964, hoofdstukken vanaf 1915, Hawking) -> The Birth of the Internet (`birth-of-the-internet`, 1969, Berners-Lee) -> The Computer in Your Pocket (`computer-in-your-pocket`, 1971, Jobs) -> September 11 (bestond, ongewijzigd; staat voor Afghanistan op id) -> The War in Afghanistan (`war-in-afghanistan`, 2001, Malala) -> The 2008 Financial Crisis (`financial-crisis-2008`, 2007, Obama) -> The COVID-19 Pandemic (`covid-19-pandemic`, 2019, paus Franciscus). Twintigste eeuw erbij: The End of Apartheid (`end-of-apartheid`, 1948, Mandela; tussen India en de Chinese Revolutie) en The End of the British Empire (`end-of-the-british-empire`, 1952, Elizabeth II; tussen de Chinese Revolutie en Burgerrechten), plus zijhoofdstuk 101 Angela Merkel na hoofdstuk 4 in `fall-of-the-berlin-wall`.
- Bron: `hedendaags/gebeurtenissen-nieuw.ts` (export `hedendaagsEvents`); de twee nieuwe twintigste-eeuwse events staan in `twintigste-eeuw/gebeurtenissen-nieuw.ts`; Merkel inline in `twintigste-eeuw/gebeurtenissen.ts`. nl in `vertalingen/nl/<id>.ts`, quiz in `scripts/seed/quizvragen/<id>.json` (5 vragen, antwoorden verspreid) en in `SETS` van `quizvragen-events.mjs` (gedraaid 2026-12-08). Beelden: 45 scenes + 9 omslagen (kopie van een hoofdstukbeeld), stijl C, 1024 px WebP q72, ca. 2,9 MB; Replicate ca. $2,28 (45 + 12 overgedaan). Portretten van de tien personen bestonden al.
- Afwijking van de indeling: bij de financiële crisis staat het reddingsweekend (12-14 sept) in hoofdstuk 2 en Lehman/AIG/TARP in hoofdstuk 3, zodat het chronologisch klopt; `beginJaar` 2007 (subprime), `periodeLabel` 2007 - 2012. Hawking: `beginJaar` 1964 (Cygnus X-1) zoals `atomic-bomb`, `periodeLabel` 1915 - 2019. De weddenschap Hawking/Thorne staat in hoofdstuk 3, niet in het zijhoofdstuk.
- Overlap-keuzes: Bin Laden niet genoemd (alleen bij 9/11); Afghanistan begint op de val van Kabul, 9/11 hooguit als aanleiding in een zin; de Pakistaanse Taliban (TTP) worden bij Malala als aparte beweging uitgelegd; het web staat in `birth-of-the-internet` (Berners-Lee zijhoofdstuk verwijst ernaar), de iPhone-presentatie alleen in `computer-in-your-pocket` (Jobs-zijhoofdstuk gaat over 1985-1997); Mandela's vrijlating staat in hoofdstuk 5, zijn gevangenschap in het zijhoofdstuk; de val van de Muur niet herverteld bij Merkel.
- Gevoelig/als schatting of omstreden gezet: oorsprong van het virus (open), dodental covid (circa 7 miljoen gemeld, WHO-schatting oversterfte circa 15 miljoen 2020-2021), doden Mau Mau (11.000 officieel tot 90.000 KHRC), Afghanistan (>2.400 Amerikanen, ~1.000 bondgenoten, totaal ruim 100.000), Sharpeville (69 officieel), Soweto (~170 officieel, honderden geschat), de Britse Suez-samenzwering, Kyoto/Parijs zonder partijkeuze. Geen lange citaten: alleen "whatever it takes" (Draghi), "the wind of change", "We are the 99 per cent", "This is for everyone"; geen citaten op personenkaarten.
- Beeld-valkuilen: het model zet het woord uit de prompt als tekst in beeld ("Wall Street" werd een straatnaambord: noem het niet), tekent graag Chinese neonborden, kleine vlaggetjes (Amerikaans, Tadzjieks) en een Zwarte agent bij "policeman" (zeg "European policeman with fair skin"). Zwakke beelden: `fight-for-the-planet-5` (kleine vlaggetjes in de zaal), `hunt-for-black-holes-4` (twee muren, geen duidelijke L), `hunt-for-black-holes-1` (tweede soldaat met pistool), `computer-in-your-pocket-2` (vage neonletters, gezicht in close-up), `war-in-afghanistan-4` (patch op de borst, cactussen), `end-of-the-british-empire-5` (oude stoomboot, geen echt koninklijk jacht, vage neonletters).

### Vier Oudheid-events, de VOC en de slavenhandel (blok H, 2026-12-08, live op 1.5.3, Android en iOS)

Zes nieuwe events, elk 5 hoofdstukken + zijhoofdstuk 101 (na 5) met personenkaart, **zonder `verhaalId`** (deze personen hebben geen persoonsverhaal; precies zoals Nelson in `napoleonic-wars`) en met een eigen portret in `characters/`. Oudheid (nieuw bestand `oudheid/gebeurtenissen-nieuw.ts`, export `oudheidEvents`, aangesloten in `oudheid/index.ts`): Babylon (`babylon-hammurabi`, -1792, titel "Babylon and the Laws on Stone" omdat "First Laws" niet te verdedigen is: Ur-Nammu is ca. drie eeuwen ouder; zijhoofdstuk Hammurabi) -> Troje (`trojan-war`, -1250, label "c. 1250 BC - AD 1873", Schliemann) -> Rome (bestaand, -753) -> Perzië (`persian-empire`, -559, stopt vóór Marathon, Cyrus) -> Griekenland (-490) -> ... -> Pompeii (79) -> De val van Rome (`fall-of-rome`, 376, Attila). De piramides (-2650) blijven eerst. Vroegmoderne tijd (erbij in `vroegmoderne-tijd/gebeurtenissen-nieuw.ts`): De slavenhandel (`atlantic-slave-trade`, 1501, Equiano, geboorteplaats omstreden gezet) staat voor de Reformatie; de VOC (`dutch-east-india-company`, 1602, Coen niet heldhaftig) staat tussen de Armada en Versailles.
- nl in `vertalingen/nl/<id>.ts`, quiz in `scripts/seed/quizvragen/<id>.json` (5 vragen, antwoorden verspreid) en in `SETS` van `quizvragen-events.mjs` (gedraaid 2026-12-08). Portretten: `hammurabi`, `heinrich-schliemann`, `cyrus-the-great`, `attila`, `jan-pieterszoon-coen`, `olaudah-equiano` (alleen in `CHARACTER_IMAGES` en in `PORTRET_IDS` van het beeldscript). Beelden: 30 scenes + 6 portretten + 6 omslagen (kopie van een hoofdstukbeeld), stijl C, 1024 px WebP q72, ca. 2,3 MB scenes; Replicate $1,88 (36 + 11 overgedaan). Het scherpe punt: een beeld met een zwarte balk onderin wordt NIET automatisch weggesneden door `resize`; kijk elk beeld.
- Overlap-keuzes: Cyrus' verovering van Babylon staat alleen in `babylon-hammurabi` (de val 539, kort) en `persian-empire` (de cilinder); Alexander in Persepolis en Marathon blijven in `rise-of-greece`; de VOC-slavernij (Azië, Kaap) staat in de VOC, de Atlantische in de slavenhandel, met één zin over de VS (de Burgeroorlog en Tubman staan elders); de Constantinopel-val niet herverteld bij Rome.
- Als legende, omstreden of geschat in de tekst gezet: appel/Paris/paard (alles Troje-legende, apart van de Hettitische Wilusa-hypothese en de lagen Troje VI/VIIa), Homerus (één man of meer, blindheid), Hangende Tuinen, wetten in de praktijk, de Cyruscilinder als "mensenrechten" (moderne claim), Herodotus' verhalen (Croesus, kamelen, omgeleide Eufraat), Darius' Bardiya-verhaal (propaganda?), Leo en Attila, het graf van Alaric en Attila, het VOC-bedrag van ca. 8 biljoen dollar (omstreden omrekening), de Banda-aantallen (ca. 15.000 voor, ca. 1.000 na, grote marge), 18% dividend (gangbare schatting), de slavenhandel-cijfers (SlaveVoyages: ca. 12,5 miljoen ingescheept, ca. 10,7 miljoen aangekomen; per vlag afgerond).
- Zwakke beelden: `trojan-war-3` (kleine rode vlag linksboven), `persian-empire-5` (poort met leeuwen/pseudo-letters, geen stieren met mensenkop), `persian-empire-1..4` verder rustig, `babylon-hammurabi-5` (piepklein rood vlaggetje), `babylon-hammurabi-2` (één man met speer i.p.v. koning voorop), `fall-of-rome-2` en `-4` (kleine rode wimpels), `fall-of-rome-3` (Renaissance-achtige koepel), `dutch-east-india-company-2` (hoge hoeden, eerder 19e eeuw), `-4` (vlaggetje op het fort), `atlantic-slave-trade-3` (rood vlaggetje op het schip) en `-5` (onleesbare tekst op de petitie), `attila` (fantasie-uiterlijk, houten hal met schoorstenen), `trojan-war-2` (Griekse hoplietenhelm in plaats van everzwijnstanden).

### Magna Carta, de Arabische Lente en het menselijk genoom (blok I, 2026-12-10, lokaal, nog niet live)

Drie nieuwe events, elk 5 hoofdstukken, **zonder zijhoofdstuk**: Richard Leeuwenhart hoort bij Magna Carta, maar zijn losgeld staat al in `richard-the-lionheart` en de Derde Kruistocht, dus een kaart zou dubbel zijn; voor de andere twee bestaat geen passend persoonsverhaal. `magna-carta` (1215, middeleeuwen, volgorde 18, in `middeleeuwen/gebeurtenissen-nieuw.ts`), `arab-spring` (2010 - 2012, hedendaags, volgorde 58) en `human-genome` (1990 - 2003, hedendaags, volgorde 59), de laatste twee in `hedendaags/gebeurtenissen-nieuw.ts`. Gebouwd met een scratchpad-script uit [en, nl]-paren (sleutels via `vertaalSleutel`), hierna met de hand te onderhouden.
- nl in `vertalingen/nl/<id>.ts` (geregistreerd in `vertalingen/index.ts`), quiz in `scripts/seed/quizvragen/<id>.json` (5 vragen, vier van de vijf waarom/gevolg, antwoorden verspreid; **let op: het bestand heeft ook een lege `vertalingen: []` nodig, anders crasht `--controleer`**) en in `SETS` van `quizvragen-events.mjs`. **Nog niet naar de database geschreven** (geen `--apply`, geen `quizvragen-events.mjs`-run, geen `sync:verhaalcatalogus`): dat gaat pas bij livegang.
- Beelden: 15 scenes (stijl C, `STIJL_C_PREFIXEN` bijgewerkt) + 3 omslagen (kopie van `magna-carta-3`, `arab-spring-2`, `human-genome-1`; tellen niet mee voor de 1000-bestandsgrens). 22 Replicate-aanroepen, ca. 0,88 dollar (7 herdoen om zwarte balken, tekst op muren en vlaggen). De moderne events (Arabische Lente, genoom) komen fotorealistisch uit, net als covid-19.
- Zwakke beelden: `magna-carta-2` (wimpels en kruisjes op de wapenrokken), `magna-carta-5` (pseudo-schrift op het perkament), `arab-spring-3` (kleine vlag en vage winkelletters), `human-genome-3` en `-4` (losse pseudo-letters op de machines en het scherm). Het model zet bij "municipal", "plaque" of "sign" in de prompt juist tekst in het beeld: laat zulke woorden weg.
- Feiten om te weten: Magna Carta werd bezegeld, niet ondertekend; de naam kwam pas bij de uitgave van 1217; de 63 artikelen zijn een latere nummering; drie artikelen gelden nog in Engeland en Wales. Bouazizi's aanleiding (in beslag genomen kar en weegschaal) is zo opgeschreven, de klap van de agente niet (omstreden). Genoom: 14 april 2003, ca. 92 procent van het genoom, rond 20.000 genen; de eerste complete sequentie van begin tot eind kwam pas in 2022.
- Overlap-keuzes: geen hoofdstuk herhaalt Afghanistan, de financiële crisis of covid; de Syrische oorlog staat alleen als gevolg in de Arabische Lente (vluchtelingen 2015 staan ook in `hedendaags/personen.ts`); de rol van Richard blijft bij zijn eigen verhaal.
