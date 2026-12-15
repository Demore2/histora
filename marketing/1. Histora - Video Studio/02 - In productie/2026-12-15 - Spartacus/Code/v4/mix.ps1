$ErrorActionPreference='Stop'
foreach($v in 'IG','YT-TikTok'){
 $dur=if($v -eq 'IG'){50.6}else{49.9}
 $fade=$dur-.55
 $mix="[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,acompressor=threshold=0.105:ratio=2.6:attack=6:release=100,apad[vo];[1:a]afade=t=in:d=0.1,afade=t=out:st=$fade`:d=0.55[fx];[2:a]volume=0.46,adelay=36000:all=1,apad[extra];[vo][fx][extra]amix=inputs=3:normalize=0:duration=shortest,atrim=duration=$dur,loudnorm=I=-14:TP=-1.6:LRA=8"
 ffmpeg -y -v error -i "Audio/Dan-$v-V1.wav" -i Audio/ambience.wav -i Tests/V4/effects.wav -filter_complex $mix -ar 48000 -c:a aac -b:a 192k "Audio/Mix4-$v.m4a"
 if($LASTEXITCODE){throw 'Mix'}
 ffmpeg -hide_banner -i "Audio/Mix4-$v.m4a" -af 'ebur128=peak=true:framelog=verbose' -f null - 2>&1 | Select-String 'I:|Peak:'
}


