$ErrorActionPreference='Stop'
foreach($name in 'ig','yt'){
 $opts=@('-framerate','30','-i','Frames-V5-ready/%04d.jpg')
 $vf='[0:v]scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p[v]'
 $audio='1:a'
 if($name -eq 'yt'){
 $opts+=@('-framerate','30','-start_number','1614','-i','Frames-V5-ready/yt%04d.jpg')
 $vf='[0:v]trim=end_frame=1614,setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=1:a=0,scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p[v]'
 $audio='2:a'
 }
 ffmpeg -y -loglevel error @opts -i Tests/V5/$name.m4a -filter_complex $vf -map '[v]' -map $audio -r 30 -c:v libx264 -preset veryfast -crf 17 -colorspace bt709 -c:a copy -movflags +faststart Tests/V5/delivery/$name.tmp.mp4
 if($LASTEXITCODE){throw 'encode'}
}


