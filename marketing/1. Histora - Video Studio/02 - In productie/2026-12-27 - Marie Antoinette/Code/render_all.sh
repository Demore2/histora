# volledige render in vier delen tegelijk + het YouTube-slot + omslag
cd "$(dirname "$0")"
node render.cjs film.js ../QA/v1/frames 0 424 & node render.cjs film.js ../QA/v1/frames 424 848 & node render.cjs film.js ../QA/v1/frames 848 1272 & node render.cjs film.js ../QA/v1/frames 1272 1695 & wait
node render.cjs film.js ../QA/v1/yt 1620 1695 1 yt
node render.cjs film.js ../QA/v1/cover 9999 10000 && cp ../QA/v1/cover/b9999.png ../omslag.png
echo KLAAR
