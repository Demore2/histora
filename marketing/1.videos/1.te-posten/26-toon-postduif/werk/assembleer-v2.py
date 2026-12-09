"""Plak oude goedgekeurde frames (ruw.mp4) en nieuw gerenderde stukken tot postduif-v2-ruw.mp4 (video) + gemixte audio."""
import subprocess,sys
S='G:/dev-temp/claude/s/822008119615/scratchpad/r/'
uit=sys.argv[1]
oud=lambda a,b:('0:v',a,b)
seg=[('n',S+'0-89.mp4'),('o',136,199),('n',S+'154-212.mp4'),('o',259,804),('n',S+'759-984.mp4'),('o',1217,1568),('n',S+'1337-1425.mp4'),('o',1569,1671)]
inp=['-i','ruw.mp4']; f=[]; lab=[]
for i,s in enumerate(seg):
    if s[0]=='n': inp+=['-i',s[1]]; k=len([x for x in seg[:i] if x[0]=='n'])+1; f.append(f'[{k}:v]setpts=PTS-STARTPTS,fps=30[v{i}]')
    else: f.append(f'[0:v]trim=start_frame={s[1]}:end_frame={s[2]+1},setpts=PTS-STARTPTS[v{i}]')
    lab.append(f'[v{i}]')
f.append(''.join(lab)+f'concat=n={len(seg)}:v=1:a=0[v]')
inp+=['-i',S+'audio.wav']
a=len([s for s in seg if s[0]=='n'])+1
cmd=['ffmpeg','-v','error','-y']+inp+['-filter_complex',';'.join(f),'-map','[v]','-map',f'{a}:a','-af','loudnorm=I=-14:TP=-1.5:LRA=7','-ar','48000','-c:v','libx264','-preset','slow','-crf','15','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',uit]
subprocess.run(cmd,check=True); print('klaar',uit)
