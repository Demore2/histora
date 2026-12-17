$ErrorActionPreference='Stop'
node Code/delivery41.cjs
node Code/social41.cjs film 35
if($LASTEXITCODE -ne 0){throw 'CTA frames'}
ffmpeg -loglevel error -y -i Audio/Dan-V2.mp3 -i Audio/CTA.mp3 -filter_complex "[0:a]atrim=end=56.9,afade=t=out:st=56.84:d=0.05,asetpts=PTS-STARTPTS[a];[1:a]volume=-0.4dB,asetpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=0:a=1,atrim=end=60.133333" -ar 48000 -ac 1 -c:a pcm_f32le Audio/Social-Dan.wav
if($LASTEXITCODE -ne 0){throw 'CTA audio'}
& ./Code/socialmix.ps1
if($LASTEXITCODE -ne 0){throw 'Mix'}
& ./Code/socialencode.ps1
if($LASTEXITCODE -eq 0){Start-Sleep -Seconds 4;node ../../tools/playwright/watch.cjs Exports --once}
