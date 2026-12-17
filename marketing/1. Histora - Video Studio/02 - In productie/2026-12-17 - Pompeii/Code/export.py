from pathlib import Path
import subprocess as sp
from PIL import Image
import numpy as np
frames=[Path('Tests/Film1/p%d.jpg'%i) for i in range(1800)]
for f in Path('Tests/Patch1').glob('p[0-9]*.jpg'):frames[int(f.stem[1:])]=f
missing=[i for i,f in enumerate(frames) if not f.exists()]
assert not missing,missing
Path('Tests/frames.txt').write_text('\n'.join(f.as_posix() for f in frames))
args='ffmpeg -loglevel error -y -f image2pipe -framerate 30 -vcodec mjpeg -i pipe:0 -i Audio/mix-V1.m4a -map 0:v -map 1:a -c:v libx264 -preset fast -crf 16 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -vf scale=in_range=full:out_range=tv:out_color_matrix=bt709 -r 30 -c:a copy -movflags +faststart Tests/Instagram-V1.tmp.mp4'
p=sp.Popen(args.split(),stdin=sp.PIPE)
for f in frames:p.stdin.write(f.read_bytes())
p.stdin.close()
assert p.wait()==0
dest=Path('Exports/Pompeii-Instagram-V1.mp4')
assert not dest.exists()
Path('Tests/Instagram-V1.tmp.mp4').rename(dest)

