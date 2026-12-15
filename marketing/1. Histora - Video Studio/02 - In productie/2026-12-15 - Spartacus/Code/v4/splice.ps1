param([string]$version='V4.1')
foreach($v in 'IG','YT-TikTok'){
 $tail=if($v -eq 'IG'){'ig4'}else{'yt4'}
 @("file 'splice-0.mp4'","duration 28.900000","file 'descent.tmp.mp4'","duration 4.633333","file 'splice-2.mp4'","duration 12.600000","file '$tail.tmp.mp4'") | Set-Content Tests/cuts4.txt -Encoding ascii
 $name="Spartacus-$v-$version"
 ffmpeg -v error -n -f concat -safe 0 -i Tests/cuts4.txt -i "Audio/Mix4-$v.m4a" -c copy -movflags +faststart "Tests/$name.tmp.mp4"
 if($LASTEXITCODE){throw 'Export'}
 Move-Item -LiteralPath "Tests/$name.tmp.mp4" -Destination "Exports/$name.mp4"
}




