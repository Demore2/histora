import sys
from faster_whisper import WhisperModel
m=WhisperModel('small.en',device='cpu',compute_type='int8')
for f in sys.argv[1:]:
    s,_=m.transcribe(f,word_timestamps=True); s=list(s); n=sum(len(x.words) for x in s)
    print('##',f[-6:],n,'words')
    for x in s: print(f'{x.start:.1f}-{x.end:.1f}',x.text.strip())
