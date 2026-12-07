import json,sys
from faster_whisper import WhisperModel
m=WhisperModel("small.en",device="cpu",compute_type="int8")
s,_=m.transcribe(sys.argv[1],word_timestamps=True)
w=[{"w":x.word.strip(),"a":round(x.start,2),"b":round(x.end,2)} for g in s for x in g.words]
json.dump(w,open(sys.argv[2],"w"),indent=0); print(w)
