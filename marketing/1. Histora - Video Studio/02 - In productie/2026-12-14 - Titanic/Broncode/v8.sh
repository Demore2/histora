set -eo pipefail
cd "$(dirname "$0")"
mkdir -p /tmp/final8
test -s /tmp/swell.bin || blender -b -t 3 --python-exit-code 1 -P swell.py
node v8.mjs
python3 ambience.py
ffmpeg -y -v error -i Dan.mp3 -i /tmp/sea8.wav -filter_complex "[0:a]apad=whole_dur=44.5,pan=stereo|c0=c0|c1=c0[v];[v][1:a]amix=inputs=2:normalize=0,alimiter=limit=0.93:level=false:latency=true" -c:a aac -b:a 192k /tmp/mix8.m4a
ffmpeg -v error -y -framerate 30 -i /tmp/final8/%d.jpg -i /tmp/mix8.m4a -map 0:v -map 1:a -c:a copy -c:v libx264 -threads 3 -crf 17 -preset veryfast -pix_fmt yuv420p -movflags +faststart Titanic-Instagram-v8.mp4
