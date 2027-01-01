import json,sys,os,difflib,wave
import subprocess as sp,numpy as np
from faster_whisper import WhisperModel
sys.path.insert(0,'.');from lines import L,X
m=WhisperModel('small',device='cpu',compute_type='int8');O={}
if os.path.exists('asr.json'):O=json.load(open('asr.json'))
for l in L+X:
    f=f'voice/{l[0]}.wav'
    if not os.path.exists(f) or l[0] in O and '-f' not in sys.argv:continue
    s,_=m.transcribe(np.frombuffer(sp.run(['ffmpeg','-loglevel','error','-i',f,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32),language='ja',beam_size=5);O[l[0]]=''.join(x.text for x in s);w=wave.open(f);print(l[0],round(w.getnframes()/w.getframerate(),1),'|',l[1],'|',O[l[0]],flush=True)
json.dump(O,open('asr.json','w'),ensure_ascii=False)
