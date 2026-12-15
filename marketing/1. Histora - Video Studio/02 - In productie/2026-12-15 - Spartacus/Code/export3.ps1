param([string]$version='V3')
foreach($v in 'IG','YT-TikTok'){
 $tail=if($v -eq 'IG'){'ig3'}else{'yt3'}
 @("file 'main3.tmp.mp4'","duration 46.133333","file '$tail.tmp.mp4'") | Set-Content Tests/cuts.txt -Encoding ascii
 $name="Spartacus-$v-$version"
 ffmpeg -v error -n -f concat -safe 0 -i Tests/cuts.txt -i "Audio/Mix-$v.m4a" -c copy -movflags +faststart "Tests/$name.tmp.mp4"
 if($LASTEXITCODE){throw 'Export'}
 Move-Item -LiteralPath "Tests/$name.tmp.mp4" -Destination "Exports/$name.mp4"
}


