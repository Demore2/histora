#!/bin/bash
# sh.sh <name> <cols> <width> <frames> [arg]: contact sheet, two browsers at once
W=${SHEETS:-../QA/v1/sheets}; mkdir -p $W; D=$W/t_$1_$RANDOM; IFS=, read -ra F <<< "$4"; n=${#F[@]}; h=$(((n+1)/2)); a=$(IFS=,; echo "${F[*]:0:h}"); b=$(IFS=,; echo "${F[*]:h}")
node render.cjs film.js $D "$a," 0 1 $5 & [ -n "$b" ] && node render.cjs film.js $D "$b," 0 1 $5 & wait
python strip.py $D $W/$1.jpg $2 $3 $4
