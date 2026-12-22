#!/bin/bash
# rij.sh <kladmap> <reeks> <aantal> <kolommen> <breedte> <onderdeel...>: drie renders tegelijk, per onderdeel een contactvel
W=$1; Q=$2; N=$3; K=$4; B=$5; shift 5; export W Q N K B
printf '%s\n' "$@" | xargs -P 3 -I{} bash -c 'node render.cjs lab.js "$W/{}_$Q" 0 $N 1 {}:$Q 2>&1 | grep -i -A3 "error\|PAGE" | head -5; python vel.py "$W/{}_$Q" "$W/{}_$Q.jpg" $K $B || true'
