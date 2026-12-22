#!/bin/bash
# reeks.sh <kladmap> <kolommen> <breedte> <beelden a,b,c> <onderdeel...>: opeenvolgende beelden uit film.js, drie renders tegelijk, elke keer een nieuwe kladmap
W=$1; K=$2; B=$3; F=$4; shift 4; N=$(date +%s); export W K B F N
printf '%s\n' "$@" | xargs -P 3 -I{} bash -c 'node render.cjs film.js "$W/{}_r$N" "$F," 0 1 {} 2>&1 | grep -v -i "warn\|TABEL" | head -5; python vel.py "$W/{}_r$N" "$W/{}_reeks.jpg" $K $B || true'
