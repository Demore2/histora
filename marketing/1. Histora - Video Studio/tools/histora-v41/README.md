# Napoleon V4.1 als startniveau voor Histora

Goedgekeurd door Quinten op 16 december 2026. Bekijk vanuit de projectmap tools/histora-v41/voorbeelden.jpg, expressies.jpg, loopcyclus.jpg en test.jpg. De laatste afbeelding toont acht echte proefrenders uit een zelfstandige kopie. De referentiecode en Blender-data blijven beschikbaar als het videodossier verhuist. Ga voor de film zelf via STATUS.md naar 2026-12-16 - Napoleon/final.mp4.

## Start in het nieuwe dossier

Gebruik na akkoord op het script voor de eerste technische proef een bestaand nieuw dossier in productie. Werk vanuit de projectmap. Node, Chrome en de bestaande Playwright-installatie volstaan voor de meegeleverde data. De eerste opdracht weigert een bestaande werkmap te vervangen.

~~~powershell
$d = '02 - In productie/JJJJ-MM-DD - Onderwerp'
node tools/histora-v41/start.cjs init $d
node tools/histora-v41/start.cjs preview $d road 1 36
node tools/histora-v41/start.cjs preview $d coast 1 36
~~~

De lokale bronnen staan in Code/HistoraBase. Pas daar de wereld en de rol aan. De opdracht preview neemt na de dossiernaam een scène, het aantal frames en het eerste framenummer. Gebruik road, coast, deck, island, hall, city, run of faces. De uitkomst staat in Tests/HistoraBase per scène. Voor vijf seconden gebruik je 150 0 bij 30 fps. Bewaar varianten apart vóór een nieuwe proef met dezelfde naam. De meegeleverde voorbeelden zijn een technische basis. Kleding, vlaggen, architectuur, vegetatie, voorwerpen, personages en camera volgen de nieuwe periode.

## Hoogste risico eerst

Maak tussen de eerste vier sleutelbeelden ook het lastigste decor en de meest extreme houding. Laat dezelfde kwaliteit zien in opening, midden en slot. Controleer aan de hand van de referentie wat op telefoonformaat ontbreekt. Bekijk voor beweging de proef op snelheid en inspecteer details in opeenvolgende uitsneden op ware grootte.

- **Wereld en licht.** valley.js en world.js geven de 3D-bosweg, zichtbare lichtbundels, lagen in de verte, bermgras, stenen en karrensporen. Eén zon voor licht en schaduwen, zacht invullicht voor leesbare gezichten. Gebruik echte silhouetschaduwen met alphaTest en castShadow. Controleer de richting, het voetcontact en de schaduw van elk voertuig. Vermijd vlakke lichtvlekken en ronde schijven onder de voeten.
- **Zee en kust.** Kijk bij 4,8–12,8 en 47,2–49,2 s. ocean.js bevat de aangepaste Titanic V8-shader, spiegelcamera en golven. Verberg het water bij de spiegelpass, spiegel camera én kijkpunt en herstel de render target. Houd de shaderresolutie gelijk aan de uitvoer. Bemonster de hoogte van dezelfde golven bij romp, boeg, achtersteven en beide zijden. Laat passagiers, reling, vlaggen en tuigage met het schip bewegen. Controleer ook het kielzog en de reflecties.
- **Blender.** build.py maakt in de eigen kopie de geprofileerde romp, terrein, geometry.json, Coasts.blend en swell.bin. Meegeleverd zijn 250 golfbeelden van 144 × 144 float32, 30 fps, 38 m. Gebruik relatieve golftijd per shot. Voor langere ononderbroken opnamen verleng je de simulatie en de grens in een lokale kopie van de runner. Gebruik Blender 5.3 met fabrieksinstellingen op de lokale build.py als de vorm of golven veranderen. De bake vervangt de lokale data. Bewaar eerdere varianten. Raycast gebouwen en bomen op het reliëf. Onderscheid bestemmingen met landschap, bebouwing, kleur, wolken en licht.
- **Interieur en verkeer.** hall.js en city.js tonen een zaal met dieptelagen, stoffen, goud, kaarslicht en een rijdende koets. Controleer de hele route op gevels vóór de camera. Laat het volledige silhouet in het overzicht passen, ook op het eerste en laatste frame. Draai wielen over afgelegde afstand gedeeld door straal. Volg een gedragen voorwerp van oppakken tot neerzetten en laat handen weer los.
- **Personages.** drawing.js en actors.js leveren 28 uitdrukkingen, een korte voorbeeldtijdlijn en bewegingen. Bewaar kuif, sproeten en oogvorm. Geen sjaal bij een historisch kostuum. Laat blik, hoofd, mond en gebaren samen reageren. Verander niet alleen de mond. Geef bijfiguren eigen timing. Teken een nieuw historisch personage op basis van aangeleverd materiaal en plaats het volgens de verhaallijn. De basis bevat geen geanimeerde Napoleon.
- **Lopen.** Zie de laarzen bij 26,4–30,5 s. Beweeg het lichaam mee, spiegel linker- en rechterlaars en roteer rond de enkel. Een losse voet kantelt, de steunvoet raakt met een vlakke zool de grond. Laat het onderbeen niet door de hiel steken. Controleer grondcontact, armzwaai en knieën in een hele cyclus, ook van opzij.
- **Montage.** scene.js is een demonstratiecamera. Vervang die door een eigen shotplan op de nieuwe Dan-opname. Houd een stabiele willekeurige seed per decor. Test totaal, detail, tegenshot en beweging langs een voorgrondobject. Bewaar de export, bronframes en QA per versie. Controleer beelden apart van afspeelstatistieken. De bestaande Histora-afspraken voor goedkeuring, CTA en overdracht blijven gelden.
