param([Parameter(Mandatory)][ValidatePattern("^V[0-9]+$")][string]$Version)
Set-Location "$PSScriptRoot/.."
if (Test-Path "Exports/Tsjernobyl-IG-$Version.mp4") {throw "Version exists"}
ffmpeg -y -loglevel error -i Dan-V2.mp3 -af "highpass=f=65,acompressor=threshold=0.105:ratio=2.7:attack=6:release=125,volume=11.9dB,alimiter=limit=0.75:level=false:latency=true,apad=whole_dur=56.8" -ar 48000 -c:a aac -b:a 192k Tests/dan.m4a
if ($LASTEXITCODE -ne 0) {throw 'Audio failed'}
node Code/film.cjs film
if ($LASTEXITCODE -ne 0) {throw 'Render failed'}
ffmpeg -loglevel error -y -framerate 30 -i Frames-IG/%04d.jpg -i Tests/dan.m4a -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -vf scale=in_range=full:out_range=tv:out_color_matrix=bt709 -colorspace bt709 -c:a copy -movflags +faststart Tests/IG.tmp.mp4
if ($LASTEXITCODE -eq 0){Move-Item Tests/IG.tmp.mp4 "Exports/Tsjernobyl-IG-$Version.mp4"}
