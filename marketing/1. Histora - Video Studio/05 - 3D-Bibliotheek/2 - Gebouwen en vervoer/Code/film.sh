#!/bin/bash
# bash film.sh <tijdelijke map> <uit.mp4>: drie delen tegelijk, daarna plakken met naam linksboven
cd "$(dirname "$0")"; W=$1; mkdir -p "$W"; I=$(node film.cjs info); T=$(node -p "($I).t")
A=$((T*36/100)); B=$((T*66/100))
node film.cjs "$W/d1.mp4" 0 $A & node film.cjs "$W/d2.mp4" $A $B & node film.cjs "$W/d3.mp4" $B $T & wait
printf "file 'd1.mp4'\nfile 'd2.mp4'\nfile 'd3.mp4'\n" > "$W/l.txt"
F=$(node -p "($I).n.map(([n,a,b])=>\`drawtext=fontfile='C\\\\:/Windows/Fonts/arialbd.ttf':text='\${n.replace(/:/g,' -')}':x=60:y=54:fontsize=52:fontcolor=white:borderw=6:bordercolor=0x1C1A16:enable='between(n,\${a},\${b-1})'\`).join(',')")
ffmpeg -y -loglevel error -f concat -safe 0 -i "$W/l.txt" -vf "$F" -an -c:v libx264 -crf 25 -preset medium -pix_fmt yuv420p -movflags +faststart "$2"
