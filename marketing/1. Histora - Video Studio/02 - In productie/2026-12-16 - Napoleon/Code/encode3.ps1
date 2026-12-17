$ErrorActionPreference='Stop'
if((Get-ChildItem Tests/Film/cache/f*.jpg).Count -ne 1804){throw 'Missing frames'}
$dest='Exports/Napoleon-IG-V3.mp4'
if(Test-Path $dest){throw 'Version exists'}
ffmpeg -hide_banner -loglevel error -y -framerate 30 -i Tests/Film/cache/f%d.jpg -i Audio/IG-Mix-V3.wav -vf "scale=1080:1920:in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p" -colorspace bt709 -color_trc bt709 -color_primaries bt709 -c:v libx264 -preset fast -crf 16 -g 60 -c:a aac -b:a 192k -ar 48000 -movflags +faststart Tests/Film/ig3.tmp.mp4
if($LASTEXITCODE -ne 0){throw 'Encode failed'}
Move-Item -LiteralPath Tests/Film/ig3.tmp.mp4 -Destination $dest
