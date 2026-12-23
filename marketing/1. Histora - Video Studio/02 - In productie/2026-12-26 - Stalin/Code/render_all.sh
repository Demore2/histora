# volledige render in drie delen + het YouTube-slot
cd "$(dirname "$0")"
node render.cjs film.js ../QA/v1/frames 0 570 & node render.cjs film.js ../QA/v1/frames 570 1140 & node render.cjs film.js ../QA/v1/frames 1140 1695 & wait
node render.cjs film.js ../QA/v1/yt 1620 1695 1 yt
node render.cjs film.js ../QA/v1/cover 9999 10000 && cp ../QA/v1/cover/b9999.png ../omslag.png
echo KLAAR
