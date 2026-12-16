Set-Location "$PSScriptRoot/.."
$ErrorActionPreference='Stop'
$PSNativeCommandUseErrorActionPreference=$true
node Code/delivery.cjs film
Set-Location Tests/delivery
$src='../../Exports/Tsjernobyl-IG-V4.mp4'
foreach($start in @(0,1614)){
 $count=if($start -eq 0){90}else{102}
 ffmpeg -y -loglevel error -framerate 30 -start_number $start -i ../../Frames-delivery/%04d.jpg -frames:v $count -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -vf scale=in_range=full:out_range=tv:out_color_matrix=bt709 -colorspace bt709 "$start.mp4"
}
ffmpeg -y -loglevel error -ss 3 -i $src -an -c:v copy body.mp4
ffmpeg -y -loglevel error -ss 3 -i $src -an -frames:v 1524 -c:v copy middle.mp4
@('file 0.mp4','file body.mp4') | Set-Content ig.txt -Encoding ascii
@('file 0.mp4','file middle.mp4','file 1614.mp4') | Set-Content yt.txt -Encoding ascii
ffmpeg -y -loglevel error -f concat -safe 0 -i ig.txt -i $src -map 0:v -map 1:a -c copy -movflags +faststart ig.tmp.mp4
ffmpeg -y -loglevel error -i ../../Dan-V2.mp3 -i ../../Dan-CTA-YT-TikTok.mp3 -f s16le -ar 48000 -ac 1 -i ../fx-v4.raw -filter_complex "[0:a]atrim=end=53.8,afade=t=out:st=53.69:d=0.1,asetpts=PTS-STARTPTS[a];[1:a]afade=t=in:st=0:d=0.004,asetpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=0:a=1,highpass=f=65,acompressor=threshold=0.105:ratio=2.7:attack=6:release=125,volume=12.4dB,apad=whole_dur=57.2[v];[2:a]highpass=f=46,lowpass=f=5800[fx];[v][fx]amix=inputs=2:normalize=0,alimiter=limit=0.74:level=false:latency=true" -ar 48000 -c:a aac -b:a 192k yt.m4a
ffmpeg -y -loglevel error -f concat -safe 0 -i yt.txt -i yt.m4a -map 0:v -map 1:a -c copy -movflags +faststart yt.tmp.mp4
foreach($name in @('ig','yt')){ffprobe -v error -show_entries stream=codec_name,duration,start_time,nb_frames,r_frame_rate "$name.tmp.mp4"}
