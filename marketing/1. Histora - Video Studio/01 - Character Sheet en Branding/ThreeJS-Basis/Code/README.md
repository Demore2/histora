# Histora · 3D-basis V1

Vanuit ThreeJS-Basis werken. Open Code/index.html via een lokale webserver of gebruik de meegeleverde renderopdrachten met Node, tools/playwright, Chrome en FFmpeg. De lokale Three.js-module is r170 uit de Apollo-proef.

## Een rol toevoegen

Kopieer orange.js onder een nieuwe naam. Exporteer één object met hat (verbergt de kruin), sleeve en trim (kleuren), en dress. Plaats onderdelen onder head, body en cloth (bewegende zoom). De oorsprong van body ligt op de heup, die van head in het midden van het hoofd. Y wijst omhoog, Z naar voren. Houd de armruimte vrij. De studiolijst in studio.js is alleen voor de vier demonstraties.

Gebruik in een scène met een Three.js-groep scene en een eigen kostuummodule als volgt.

~~~js
import {rig} from './rig.js'
import {animate} from './motion.js'
import outfit from './khan.js'
const actor = rig(scene, outfit)
const pose = animate(actor)
pose('walk', 0.25, Math.PI/4, 9)
~~~

Argumenten zijn actie, tijd in cycli (0–1 voor een eenmalige actie), draaihoek in radialen, optionele gezichtsindex volgens names in rig.js en optioneel stilstaand beeld. Acties zijn idle, walk, run, turn, point, startle, sit, ride, draw, vest en letter. Voor een lopend shot verplaats je de bovenliggende groep 1,324 eenheden per loopcyclus of 0,78/0,348 per rencyclus in de kijkrichting. De demonstratie houdt de camera bij het model en verschuift de vloermarkeringen. De handen en knie- en elleboogpunten zijn procedureel aangestuurd. Geen externe models, audio of API nodig.

## Lokaal opnieuw renderen

Bewaar een beoordeelde versie apart voor je opnieuw rendert.

~~~powershell
node Code/build.cjs sheets
node Code/build.cjs 0 870
ffmpeg -framerate 30 -i QA/%04d.jpg -c:v libx264 -crf 15 -pix_fmt yuv420p -preset veryfast -movflags +faststart -an QA/Bewegingen-v1.tmp.mp4
~~~

Verplaats de voltooide MP4 naar de dossiermap. Gebruik daarna de projectcontrole met watch.cjs --once. Code/check.cjs speelt V1 lokaal af en meet frameverschillen.

## Kostuumbronnen en interpretatie

- [Genghis Khan, Yuan Taizu, National Palace Museum via CNA](https://focustaiwan.tw/culture/202607070011). Later portret voor hoofddeksel en gezichtsbeharing. De kleur van de deel, bontstructuur en lamellen zijn een interpretatie. [Met, lamellenhelm](https://www.metmuseum.org/art/collection/search/25112) toont de constructiewijze voor een helm, geen bewijs voor Khans eigen borstharnas.
- [David, Napoleon in zijn werkkamer, 1812](https://www.nga.gov/artworks/46114-emperor-napoleon-his-study-tuileries). Uniform en handhouding. De combinatie met steek en grijze overjas volgt de opdracht. Zie ook [Musée de l’Armée](https://www.musee-armee.fr/fileadmin/cru-1779893635/user_upload/Documents/Support-Visite-Livrets-Jeux/FR-livret-jeux-napo-plus-smartphone.pdf).
- [Adriaen Thomasz. Key, Willem van Oranje, ca. 1579](https://www.rijksmuseum.nl/en/collection/object/Portrait-of-William-I-Prince-of-Orange--54cee9179bc5ea9dec3484debdb6546f). Kalot, kraag, donker wambuis en baard. De brief is een rekwisiet.
- [Gentile Bellini, Sultan Mehmet II, 1480](https://www.nationalgallery.org.uk/paintings/gentile-bellini-the-sultan-mehmet-ii). Witte tulband, rode kleding, bont en baard. De muur is schematisch.

Alle rollen behouden de fictieve Histora-identiteit. De verhoudingen en accessoires zijn vereenvoudigd voor de bewegingsstudie.
