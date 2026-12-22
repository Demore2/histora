#!/bin/bash
# qa.sh <uitmap> <vel.jpg> <kolommen> <breedte> <naam:view,...> [w h]  -> drie browsers tegelijk, verdeeld per onderdeel
cd "$(dirname "$0")"; IFS=, read -ra L <<< "$5"; mkdir -p "$1"; declare -A V; B=("" "" ""); i=0
for q in "${L[@]}"; do n=${q%%:*}; [ -z "${V[$n]}" ] && { V[$n]=$((i%3+1)); i=$((i+1)); }; k=$((${V[$n]}-1)); B[$k]+="$q,"; done
for b in "${B[@]}"; do [ -n "$b" ] && timeout 170 node qa.cjs "$1" "${b%,}" ${6:-1000} ${7:-1000} & done; wait
F=(); for q in "${L[@]}"; do F+=("$1/${q/:/-}.jpg"); done; python vel.py "$1/$2" $3 $4 "${F[@]}"
