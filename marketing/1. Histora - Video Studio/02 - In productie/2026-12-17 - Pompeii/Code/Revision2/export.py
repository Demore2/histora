from pathlib import Path
import subprocess as sp
from PIL import Image
import numpy as np
frames=[Path('Tests/Revision2/frames/p%d.jpg'%i) for i in range(1800)]
for i in range(594,679):frames[i]=Path('Tests/Revision2/pickup/p%d.jpg'%i)
import time
Path('Tests/Revision2/frames.txt').write_text('\n'.join(f.as_posix() for f in frames))
args='ffmpeg -loglevel error -y -f image2pipe -framerate 30 -vcodec mjpeg -i pipe:0 -i Audio/mix-V1.m4a -map 0:v -map 1:a -c:v libx264 -preset fast -crf 16 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -vf scale=in_range=full:out_range=tv:out_color_matrix=bt709 -r 30 -c:a copy -movflags +faststart Tests/Instagram-V2.tmp.mp4'
p=sp.Popen(args.split(),stdin=sp.PIPE)
for f in frames:
 for _ in range(500):
  if f.exists() and f.stat().st_size>10000:
   b=f.read_bytes()
   if b[-2:]==bytes([255,217]):break
  time.sleep(1)
 else: raise RuntimeError(f)
 p.stdin.write(b)
p.stdin.close()
assert p.wait()==0
dest=Path('Exports/Pompeii-Instagram-V2.mp4')
assert not dest.exists()
Path('Tests/Instagram-V2.tmp.mp4').rename(dest)

