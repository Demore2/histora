Set-Location "$PSScriptRoot/.."
if(Test-Path Exports/Tsjernobyl-IG-V2.mp4){throw 'Version exists'}
node Code/v2.cjs film
if ($LASTEXITCODE -ne 0) {throw 'Render failed'}
node Code/fx-v2.cjs
ffmpeg -loglevel error -y -i Dan-V2.mp3 -f s16le -ar 48000 -ac 1 -i Tests/fx-v2.raw -filter_complex "[0:a]highpass=f=65,acompressor=threshold=0.105:ratio=2.7:attack=6:release=125,volume=12.4dB,apad=whole_dur=56.8[v];[1:a]highpass=f=46,lowpass=f=5800[fx];[v][fx]amix=inputs=2:normalize=0,alimiter=limit=0.74:level=false:latency=true" -ar 48000 -c:a aac -b:a 192k Tests/mix-v2.m4a
if ($LASTEXITCODE -ne 0) {throw 'Mix failed'}
ffmpeg -loglevel error -y -framerate 30 -i Frames-V2/%04d.jpg -i Tests/mix-v2.m4a -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -vf scale=in_range=full:out_range=tv:out_color_matrix=bt709 -colorspace bt709 -c:a copy -movflags +faststart Tests/IG-V2.tmp.mp4
if ($LASTEXITCODE -eq 0){Move-Item Tests/IG-V2.tmp.mp4 Exports/Tsjernobyl-IG-V2.mp4}
