import subprocess as sp,numpy as np,json
from pathlib import Path
from scipy.io.wavfile import read
D=Path('QA/v21')
def check(p):
 meta=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',p]))
 video,audio=meta['streams']
 assert video['width']==1080 and video['height']==1920 and video['r_frame_rate']=='30/1'
 assert video['nb_frames']=='1665' and video['codec_name']=='h264' and audio['codec_name']=='aac'
 pts=np.sort(np.fromstring(sp.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','packet=pts_time','-of','csv=p=0',p]),sep='\n'))
 assert len(pts)==1665 and max(abs(pts-np.arange(1665)/30))<.000001
 x=np.frombuffer(sp.check_output(['ffmpeg','-loglevel','error','-i',p,'-vn','-ar','48000','-ac','1','-f','f32le','-']),'<f4')[:2664000]
 target='fx' if 'TikTok' in p.name else 'music'
 correlation=np.corrcoef(x,read(D/(target+'.wav'))[1])[0,1]
 print(p.name,len(pts),video['duration'],audio['duration'],target,round(correlation,5))
 assert correlation>.97
 return sp.check_output(['ffprobe','-v','error','-select_streams','v','-show_packets','-show_entries','packet=pts_time,data_hash','-show_data_hash','sha256','-of','csv=p=0',p]).splitlines()
ig,yt,tt=[check(next(Path('Exports').glob('Genghis-Khan-'+key+'-v2.1*.mp4'))) for key in ['IG','YT','TikTok']]
assert yt==tt
t=[float(a.split(b',')[0]) for a,b in zip(ig,yt) if a!=b]
print('IG vs YT changed video packets',len(t),min(t),max(t),'YT and TikTok video identical')
assert min(t)>=40 and max(t)<44

