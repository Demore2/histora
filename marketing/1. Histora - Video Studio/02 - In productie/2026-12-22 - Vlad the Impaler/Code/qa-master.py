from pathlib import Path
import subprocess as sp,time,json
for file in ('final.mp4','final-yt-tiktok.mp4','Publicatie/ig-upload.mp4','Publicatie/yt-tiktok-upload.mp4'):
 p=Path(file)
 for i in range(500):
  if p.exists():break
  time.sleep(1)
 d=Path('QA/master')/p.stem
 sp.run(['node','tools/playwright/review.cjs',str(Path.cwd()/p),str(Path.cwd()/d)],cwd='../..',check=True)
 print(file,p.stat().st_size,flush=True)
