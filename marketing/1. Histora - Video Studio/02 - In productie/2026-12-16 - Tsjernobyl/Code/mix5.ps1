ffmpeg -y -loglevel error -i Tests/V5/fx.wav -af "acompressor=threshold=0.024:ratio=4:attack=4:release=185,volume=11dB" Tests/V5/bed.wav
foreach($f in 'ig','yt'){
ffmpeg -y -loglevel error -i Tests/V5/$f.wav -i Tests/V5/bed.wav -filter_complex "[0:a][1:a]amix=inputs=2:normalize=0,alimiter=limit=0.72:level=false:latency=true,volume=0.73dB" -ar 48000 -c:a aac -b:a 192k Tests/V5/$f.m4a
}
foreach($f in 'ig.m4a','yt.m4a','bed.wav'){ffmpeg -hide_banner -i Tests/V5/$f -af ebur128=peak=true -f null NUL 2>&1 |Select-Object -Last 16 |Select-String 'I:|Peak:|LRA:'}

