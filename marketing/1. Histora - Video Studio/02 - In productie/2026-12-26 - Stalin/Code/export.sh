#!/bin/bash
# export.sh <versie> : frames + mix.wav -> IG-versie; YouTube-versie met het andere slot (QA/v1/yt vanaf 1620)
cd "$(dirname "$0")/.."; V=$1; Q=QA/$V; IG=Exports/Stalin-IG-$V.mp4; YT=Exports/Stalin-YT-$V.mp4
for o in "$IG" "$YT";do [ -e "$o" ] && { echo "$o bestaat al"; exit 1; };done
A=(-vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -af "loudnorm=I=-14:TP=-1.6:LRA=5" -ar 48000 -c:a aac -b:a 192k -c:v libx264 -preset veryfast -crf 17 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart -t 56.5)
ffmpeg -v error -y -framerate 30 -i $Q/frames/b%04d.jpg -i $Q/mix.wav -frames:v 1695 "${A[@]}" $Q/ig-$V.mp4 &
(python -c "for i in range(1695):print(f\"file '{'yt' if i>=1620 else 'frames'}/b{i:04d}.jpg'\\nduration 0.0333333333\")" > $Q/yt.txt
ffmpeg -v error -y -f concat -safe 0 -r 30 -i $Q/yt.txt -i $Q/mix.wav -frames:v 1695 -r 30 "${A[@]}" $Q/yt-$V.mp4) & wait
mv $Q/ig-$V.mp4 "$IG"; mv $Q/yt-$V.mp4 "$YT"
for o in "$IG" "$YT";do ffprobe -v error -count_packets -show_entries stream=codec_name,width,height,nb_read_packets,duration -of csv=p=0 "$o";done; ls -la Exports
