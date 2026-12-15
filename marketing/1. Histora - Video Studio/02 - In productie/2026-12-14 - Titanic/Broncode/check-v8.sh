set -e
file=Titanic-Instagram-v8.mp4
ffprobe -v error -show_entries stream=codec_name,duration,width,height,nb_frames "$file"
ffmpeg -v error -y -i "$file" -vf "select='eq(n,0)+eq(n,105)+eq(n,175)+eq(n,320)+eq(n,469)+eq(n,530)+eq(n,1045)+eq(n,1173)+eq(n,1300)',scale=240:426,tile=3x3" -frames:v 1 Shots-v8.jpg
ffmpeg -v error -y -i "$file" -an -vf "scale=720:1280" -f framemd5 /tmp/check-v8.md5
awk '!/^#/{if(last==$NF)repeat++;last=$NF;frames++} END{print frames,repeat+0}' /tmp/check-v8.md5
