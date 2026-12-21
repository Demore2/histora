# Genghis Khan · V1

De scène gebruikt een lokale kopie van ThreeJS-Basis V1.1. De originele bibliotheek blijft intact. campaign in motion.js vult de bestaande poses aan. De galop, val, opstaan, oprapen, knielen, overhandigen en zwaardacties gebruiken hetzelfde skelet. De andere gezichtsvariant staat achter suit.other. Film.js bevat de scène, camera en kaarten.

Voer opdrachten vanuit het videodossier uit. Node 24, Chrome, Playwright uit tools, FFmpeg en Python met NumPy, Pillow en SciPy zijn lokaal gebruikt. De natuurmodule wordt uit de lokale kit gelezen en tijdelijk in QA gezet. Houd QA, het liedje en de muziekexport buiten git.

~~~powershell
python Code/beat.py
python Code/mix.py
node Code/run.cjs 0 1380
~~~

De tweede framegrens is exclusief. Geef als derde argument een positieve stap voor QA-beelden of een negatieve stap voor beelden zonder kaarten. Bij start op -1 wordt ook omslag-v1.png gemaakt. Kies voor revisies eerst een andere omslagnaam. De lokale buffer f0000.jpg t/m f1379.jpg mag bij revisies per shot worden vernieuwd. Start de watcher vanuit de studiomap en gebruik een nieuwe versienaam bij de verplaatsing.

~~~powershell
ffmpeg -framerate 30 -i QA/f%04d.jpg -i QA/mix.wav -af loudnorm=I=-14:TP=-1.6:LRA=3 -ar 48000 -c:a aac -b:a 192k -c:v libx264 -preset veryfast -crf 15 -pix_fmt yuv420p -movflags +faststart QA/ig.tmp.mp4
~~~

Code/silent.cjs doorloopt de animatie zonder kaarten per drie frames. Code/play.cjs speelt de V1-export lokaal af. Code/audit.py meet het ritme en maakt een contactblad rond iedere camerawissel.

## V2 · What if you were Genghis Khan?

De V1.1-scène blijft apart in film.js. De complete V2-scène staat in life.js inclusief de decorcode. De oude hulpscripts voor het samenstellen van de broncode zijn geen buildstap. Gebruik vanuit het dossier onderstaande opdrachten. QA/v2 is de lokale cache. Een negatief eerste frame schrijft ook omslag-v2.png. Een positieve stap als derde argument maakt inspectiebeelden. Geef bij een nieuwe revisie eerst een andere omslagnaam op.

~~~powershell
python Code/mix2.py
node Code/life.cjs -1 1695
ffmpeg -framerate 30 -i QA/v2/f%04d.jpg -i QA/v2/mix.wav -af loudnorm=I=-14:TP=-1.6:LRA=3 -ar 48000 -c:a aac -b:a 192k -c:v libx264 -preset veryfast -crf 15 -pix_fmt yuv420p -movflags +faststart QA/v2/ig.tmp.mp4
~~~

Verplaats de voltooide MP4 onder de nieuwe versienaam naar Exports. De projectwatcher start de review. Controleer het gemaakte rapport. Code/silent2.cjs speelt de 565 lokale tekstloze meetframes met 10 beelden per seconde af. Code/audit2.py en Code/play2.cjs controleren de V2-export. Pas bij een latere versie de bestandsnaam in deze twee scripts aan. De tijdgrenzen voor montage en kaarttekst staan in times en cards in life.js. De cuts staan ook in Shotplan-v2.md.
