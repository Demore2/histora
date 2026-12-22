#!/bin/bash
# dichtbij.sh <kladmap> <beelden> <onderdeel@camx,y,z,doelx,y,z,hoek...>: film.js met eigen camera (z telt mee met het onderdeel), 3 tegelijk
W=$1; F=$2; shift 2; N=$(date +%s); export W F N
printf '%s\n' "$@" | xargs -P 3 -I{} bash -c 'A="{}"; node render.cjs film.js "$W/d_${A%%@*}_$N" "$F," 0 1 "$A" 2>&1 | grep -v -i "warn\|TABEL\|INSLAG" | head -5; python vel.py "$W/d_${A%%@*}_$N" "$W/d_${A%%@*}.jpg" 2 800 || true'
