#!/bin/bash
# export.sh <versie, bv. v1>   frames in QA/<v>/frames + QA/v1/mix.wav -> Exports/Kerstbestand-IG-<v>.mp4
cd "$(dirname "$0")/.."; V=$1; O="Exports/Kerstbestand-IG-$V.mp4"; [ -e "$O" ] && { echo "$O bestaat al"; exit 1; }
ffmpeg -v error -y -framerate 30 -i QA/$V/frames/b%04d.jpg -i QA/$V/mix.wav -frames:v 1695 -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -af "loudnorm=I=-14:TP=-1.6:LRA=5" -ar 48000 -c:a aac -b:a 192k -c:v libx264 -preset veryfast -crf 17 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart -t 56.5 QA/$V/tmp.mp4 && mv QA/$V/tmp.mp4 "$O" && ffprobe -v error -count_packets -show_entries stream=codec_name,width,height,nb_read_packets,duration -of csv=p=0 "$O" && ls -la "$O"
