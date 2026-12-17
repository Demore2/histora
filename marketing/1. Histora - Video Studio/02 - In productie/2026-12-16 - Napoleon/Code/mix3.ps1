$ErrorActionPreference='Stop'
node Code/sound3.cjs
$mix='[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,highpass=f=65,volume=1.65[voice];[voice][1:a]amix=inputs=2:duration=longest:normalize=0'
$log=ffmpeg -hide_banner -i Audio/Dan-V2.mp3 -f f32le -ar 48000 -ac 2 -i Audio/Atmosphere-V3.f32 -filter_complex "$mix,loudnorm=I=-14:TP=-1.8:LRA=7:print_format=json" -f null - 2>&1 | Out-String
$data=$log.Substring($log.LastIndexOf('{'),$log.LastIndexOf('}')-$log.LastIndexOf('{')+1) | ConvertFrom-Json
$data
$norm="loudnorm=I=-14:TP=-1.8:LRA=7:measured_I=$($data.input_i):measured_LRA=$($data.input_lra):measured_TP=$($data.input_tp):measured_thresh=$($data.input_thresh):offset=$($data.target_offset):linear=true"
ffmpeg -y -loglevel error -i Audio/Dan-V2.mp3 -f f32le -ar 48000 -ac 2 -i Audio/Atmosphere-V3.f32 -filter_complex "$mix,$norm,aresample=48000" -c:a pcm_s24le Audio/IG-Mix-V3.wav

