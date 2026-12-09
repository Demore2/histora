# 25 - "How to survive a trench" (toon-short, WOI) - SCRIPT v1, wacht op go van de eigenaar

Alleen script. Geen stem/SFX/muziek gegenereerd, geen code, geen render. Nummer 25 was vrij.
Situatie: **trench foot en de vreemde regels om je voeten te redden** (voetinspectie, droge sokken, walvisolie, voeten wrijven bij een maat). Eén situatie, geen frontverloop, niets over sterven. Payoff: de sokken die thuis gebreid worden. Leidt naar app-hoofdstuk 4 "The Trenches" (first-world-war).

## 1. Gesproken script (Engels, één zin per regel = tekst.txt voor eleven.py)

```
[shocked] You're in a trench in 1915, and the officer yells, "Boots off!"
[deadpan] It's not a joke. Every day, an officer checks every foot in the trench.
[serious] The trenches run about seven hundred kilometres, from the sea to Switzerland, and in winter they fill with cold water.
[worried] Stand in it for days, and your feet turn numb, swollen, and sick. They call it trench foot.
[deadpan] Wet socks, tight boots, nowhere to get warm. That's all it takes.
[serious] In the first winter, thousands of British soldiers are sent to hospital with it.
[excited] So the army invents some very strange rules.
[excited] Rule one: change your socks, at least twice a day!
[deadpan] You carry three pairs. All of them are wet.
[mischievously] Rule two: rub your feet with whale oil. [deadpan] It smells exactly like you imagine.
[excited] Rule three: find a friend. You rub his feet, and he rubs yours.
[deadpan] Yes, really.
[friendly] And slowly, it works.
[friendly] Back home, grandmothers and schoolchildren knit socks and post them to the front.
[serious] In a war of mud, a dry pair of socks is a letter from someone you'll never meet.
[friendly] Comment HISTORY, and I'll send you the full story.
```

**Woordental: 190** (per regel: 12, 14, 20, 18, 12, 14, 8, 10, 9, 14, 13, 2, 4, 13, 18, 9; tags niet meegeteld, geteld met script).

**Duur (rekenmodel Ships v2: 3,7 w/s inclusief pauzes, plus 1,2 s staart):** 3,8 w/s = ~51,2 s; 3,7 = ~52,6 s; 3,5 = ~55,5 s; 3,3 = ~58,8 s (te lang).

Past dus ruim bij het gebruikelijke tempo, maar bij 3,3 w/s niet. **Meetpunt na de stem:** zit de stem eind > 56,5 s, schrap eerst "So the army invents some very strange rules." (8 w) en daarna de zin over de geur van walvisolie (6 w). Stiltes (voor "Yes, really." en voor de slotregel) zijn in het model meegerekend. Een langere versie is niet nodig; ik zie geen winst boven 58 s.

## 2. Opener

Opener A blijft ("Boots off!"). Alternatieven B en C zijn door de eigenaar geschrapt: één video, geen A/B/C, geen omslag.

## 3. Shotlijst (tijden bij 3,7 w/s, +- 1 s; definitief na stem/timing-json)

Soldaat = poppetje met zachte platte pet (GEEN Brodie-helm, zie feiten). Elke ~2 s iets nieuws.

| Tijd | Zin | Beeld |
|---|---|---|
| 0,0-1,6 | 1 | Frame 1: jij (poppetje) zit op een plank in een natte loopgraaf, kijkt naar de camera, één laars staat al half uit. Officier (snor, borstelige wenkbrauwen) komt in beeld |
| 1,6-3,2 | 1 | Hij wijst met zijn stokje naar je voeten; tekstballon-pop "BOOTS OFF!" |
| 3,2-5,0 | 2 | Laars gaat uit, damp stijgt, de neus van je maat rimpelt; sok hangt aan een spijker |
| 5,0-7,0 | 2 | Zoom uit: officier loopt langs een rij laarsloze soldaten, kijkt bij elke voet met een vergrootglas |
| 7,0-9,5 | 3 | Kaartje: dunne grijze lijn van zee naar Zwitserland (alleen lijn, geen namen van slagvelden), klein poppetje loopt eroverheen |
| 9,5-12,2 | 3 | Terug in de loopgraaf: water stijgt langs de plank, drijvende ketel, een eend-pop niet nodig; het water bereikt de enkels |
| 12,2-14,5 | 4 | Jouw voeten in het water, tenen wiebelen, kleur wordt bleek-blauw |
| 14,5-17,0 | 4 | Voetje wordt opgeblazen als ballon (komisch, geen gore), thermometer-/koud-icoon |
| 17,0-20,0 | 5 | Drie pop-ups: natte sok, strakke laars, kil vuurtje dat uitgaat; afvinkvinkjes |
| 20,0-23,8 | 6 | Rij bedden/veldziekenhuis met witte lakens en kleine voet-iconen, verpleegster loopt langs |
| 23,8-25,9 | 7 | Een officier schrijft grote regels op een bord "RULES" |
| 25,9-28,6 | 8 | Rule one: sok eruit, nieuwe sok erin; teller springt 1x, 2x |
| 28,6-30,6 | 9 | Soldaat houdt drie paar sokken omhoog, trots, tot er water uitdruipt |
| 30,6-32,2 | 9 | Close-up: drie druipende sokken aan een waslijn, druppels, zijn gezicht kijkt naar de camera |
| 32,2-34,0 | 10 | Rule two: blik walvisolie op een kistje (blauwe walvis op etiket); iedereen kijkt wantrouwig |
| 34,0-35,9 | 10 | Smeren: groen stinkwolkje stijgt, de maat steekt een wasknijper op zijn neus |
| 35,9-38,0 | 11 | Rule three: twee soldaten tegenover elkaar op de plank, handen klaar |
| 38,0-39,5 | 11 | Ze wrijven elkaars voeten; de ene giechelt (kietelt) |
| 39,5-40,3 | 12 | STILTE: alle beweging bevriest, beide soldaten kijken stoïcijns in de camera (de punchline "Yes, really.") |
| 40,3-41,4 | 13 | Muziek wisselt: zon breekt door de wolken, voeten zijn roze en gezond |
| 41,4-43,2 | 14 | Thuis: oma's in een kamer met wol, breinaalden tikken |
| 43,2-44,9 | 14 | Kinderen op school breien mee; pakketje wordt dichtgebonden |
| 44,9-47,0 | 15 | Pakket reist: trein, kar, laatste stuk over de planken van de loopgraaf |
| 47,0-49,7 | 15 | Jij opent het pakket: één paar dikke wollen sokken, briefje; je trekt ze aan, tevreden |
| 49,7-52,2 | 16 | Eindbeeld: jouw voeten in droge sokken naast je maat, onderschrift van de app (loopgraafscène/portret first-world-war-4), woorden "Comment HISTORY" |
| 52,2-53,4 | - | Staart: stilte met nagalm van de muziek |

## 4. Geluidslijst en muziek

Hergebruik uit `marketing/remotion/public/toon/eleven/` (bestandsnamen zonder extensie) en `toon/sfx-*.wav` (t) en `watals-sfx/*.wav` (w). Bij elke zichtbare beweging een geluid; geen gesynthetiseerde ruis/wind.

| Moment | Geluid | Bron |
|---|---|---|
| Laars eruit | klodder (zuigend) | hergebruik `klodder` |
| Officier verschijnt, bevel | `os` (grom) of `snuif` | hergebruik |
| Ballon-voetje | `poef` + `popop` | hergebruik |
| Water stijgt/druppel | `plons` per druppel | hergebruik |
| Vergrootglas/kaartlijn | `krabbel`, w `tik` | hergebruik |
| Teller/vinkjes | t `plop` | hergebruik |
| Regelbord schrijven | `krabbel`, `kaart` | hergebruik |
| Sok erin/eruit, hemd | `zeil` (stof), w `whoosh` | hergebruik |
| Stinkwolk | `uitglij`/`poef` | hergebruik |
| Giechel, kietel | `grinnik` | hergebruik |
| Punchline "Yes, really." | 0,3 s stilte, dan één zachte `plop` | hergebruik |
| Breinaalden | w `tik` snel herhaald | hergebruik |
| Trein/wagen | `houtrol`, `hoeven` | hergebruik |
| Verpleegster, voetstappen | w `tik` zacht | hergebruik |
| NIEUW: blikje open/walvisolie | blikje opendraaien (1 take) | nieuw, ElevenLabs SFX |
| NIEUW: papier/touw pakket | papier ritselen, touw knopen (1 take) | nieuw |
| NIEUW: giechel kort | het mini-lachje van de soldaat | optioneel, anders `grinnik` |

Muziek per stemming (korte cues, geen getimede secties in één prompt):
- 0-7 s: **droog-komisch**, pizzicato en klarinet, lichte mars (hergebruik `muziek-mars`).
- 7-23,8 s (water, ziekte): **gedempt, bezorgd**, laag cello (`muziek-treur` stuk, 0,26 volume).
- 23,8-39,5 s (regels): **speels, aanzwellend**, kazoo/vilten piano, zoals "schepen" in Ships v2 (`muziek-schepen`).
- 39,5-40,3: **stilte** vóór "Yes, really." en weer even na.
- 40,3-52,2: **warm, teder**: muziekdoos en zachte strijkers (NIEUWE cue, 25 s) voor de breiende oma's en de slotzin. Dit is de payoff-stemming; niets scherps.

## 5. Feitencheck per bewering

Ik had geen websearch. Onderstaand: wat ik zeker uit documentatie ken, en wat uit geheugen komt.

| Bewering | Zeker? | Steun |
|---|---|---|
| Trench foot door langdurig koude, natte, krappe voeten (strakke laarzen/puttees, geen warmte) | Zeker | Medisch gedocumenteerd; Imperial War Museum, National Army Museum |
| Gevoelloosheid en zwelling van de voeten | Zeker | idem |
| Elke dag voetinspectie door een officier | Zeker (Brits) | IWM en memoires: "foot inspection" was dagelijkse routine. Zinnetje "every foot in the trench" is overdrijving als grap |
| Loopgraven ongeveer 700 km van zee tot Zwitserland | Zeker | app-tekst hoofdstuk 4 ("about 700 kilometres") |
| In het eerste winter (1914-15) duizenden Britse soldaten naar het ziekenhuis | Zeker, aantal niet genoemd | Bekende cijfer ongeveer 20.000 Britse gevallen, uit geheugen; ik zeg alleen "thousands" |
| Sokken minstens 2x per dag wisselen, drie paar bij je | Vrij zeker | Britse bevelen 1915; veelgenoemd (IWM, History.com). Exact aantal per dag wisselde per eenheid |
| Droge sokken in je hemd / tegen je lichaam gedroogd | Vrij zeker (uit memoires) | veelgenoemd, niet als officiële regel; ik zeg dat zij daar bewaard worden, niet dat het bevel was |
| Walvisolie op de voeten | Zeker | Britse leger gaf walvisolie uit; breed gedocumenteerd. Geurgrap is mijn mening |
| Voeten bij een maat wrijven (buddy system) | Vrij zeker | gedocumenteerd (o.a. Wikipedia "Trench foot", IWM); het script zegt nu alleen "Yes, really." en beweert dus niet dat het een order was |
| "It slowly works" (meldingen nemen af) | Vrij zeker | Britse cijfers daalden na 1915 door drainage, droge sokken, walvisolie; exacte cijfers niet paraat, daarom geen getal |
| Oma's en schoolkinderen breien sokken en sturen ze naar het front | Zeker | Rode Kruis, Queen Mary's Needlework Guild, VS "Knit Your Bit" 1917; breed bekend |
| "A letter from someone you'll never meet" | Beeldspraak | liefdadigheidsbreiwerk ging naar onbekende soldaten |
| Soldaat zonder Brodie-helm in 1915 | Zeker | Brodie-helm pas vanaf eind 1915/begin 1916 (breed uitgegeven 1916). Voor 1915: zachte pet. Wil de eigenaar de Brodie-hoed uit het recept: verander regel 1 naar "1916" en regel "In the first winter" blijft kloppen. Duits: Pickelhaube tot 1916 |

Wat ik niet zeker weet (laat Wouter/eigenaar bevestigen of verzacht):
1. Exact aantal keer sokken wisselen per dag (de hoorbare claim is "at least twice a day").
2. Of het wrijven bij een maat in alle Britse eenheden gebruikelijk was (de regel is niet als bevel beweerd).
3. Dat de Britse commandanten soms straf voor trench foot gaven (zelf toegebracht letsel): niet in het script, bewust weggelaten.
4. Beperking: alles hier is Brits. Frans en Duits verschilden (Duitsers hadden betere drainage op hun hogere positie; Fransen hadden eigen sokkenzorg). Het script zegt "British soldiers" bij het getal, en "the army" elders, zonder te beweren dat anderen het hetzelfde deden.

## 6. Slagingskans

**Ongeveer 30% om boven de IG-trial-normaal (rond 3-6K) te komen, ~10% voor een uitschieter (>30K).**
Werkt: situatie is vreemd en waar (laarzen uit op bevel), vraag opent in zin 1 en wordt pas in zin 4 beantwoord (les 7), humor zonder over sterven (droge walvisolie-grap, "Yes, really."), eindigt warm met een universeel beeld (oma's en sokken), en er is een duidelijke "ik leer iets" structuur (3 regels). Hook is 12 woorden, je-vorm, geen biografie.
Flopt waarschijnlijk: geen beroemde, omstreden naam (les 13: bekend + omstreden wint); onderwerp is "voeten" en dus niet iedereen's smaak; woorden-tempo hoog; IG-publiek komt uit Turkije/India, WOI-lokaal is minder sterk. Hook B ("You can lose your toes without a single enemy shot") is waarschijnlijk de sterkste voor een koude start; A is de zachtste maar houdt de camerabeweging het best vast.

## 7. Geschatte credits (ElevenLabs, 37.752 over op 8 dec)

| Onderdeel | Credits |
|---|---|
| Stem Dan, eleven_v4, ~1.100 tekens + 1 herhaling | ~1.200 (of ~600 als de eerste take goed is) |
| 4 nieuwe SFX (blik, stempel, papier/touw, giechel) | ~200-400 |
| 1 nieuwe muziekcue (warm, 25 s) | ~300-500 |
| Totaal | **ongeveer 1.300-2.000** (verwacht ~1.600); binnen de 1.200-1.700 per video van het recept bij weinig herhalingen |

Zonder nieuwe muziek (hergebruik `muziek-treur`/`schepen` voor de slot) bespaar je ~400, maar verlies je het eigen warme slot. Render ~19 min lokaal, geen credits.

## Besluiten eigenaar (8 dec)
Pet in plaats van Brodie; "You carry three pairs. All of them are wet." (drie paar: spartacus-educational; het hemd-detail is geschrapt, geen bron); "Yes, really."; opener A; één mp4, geen omslag, geen B/C. Droge-sokken-in-je-hemd is uit de feitenlijst gehaald.
