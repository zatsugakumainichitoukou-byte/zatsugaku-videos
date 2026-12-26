# できた声を文字に戻して台本と照らす。似ていない行を表示する
import json,sys,os,difflib,re
from faster_whisper import WhisperModel
import pykakasi
kk=pykakasi.kakasi();kana=lambda s:''.join(w['hira'] for w in kk.convert(re.sub(r'[、。？！\s「」（）・…,.?!]','',s)))
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));p=json.load(open(D+'/work/jobs.json'))
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=2);ids=set(sys.argv[1:])
for j in p['jobs']:
    if ids and j['id'] not in ids:continue
    if not os.path.exists(j['out']):print('なし',j['id']);continue
    import subprocess,numpy as np;a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',j['out'],'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32);seg,_=m.transcribe(a,language='ja',beam_size=3,initial_prompt=j['text'][:0] or None);h=''.join(s.text for s in seg)
    r=difflib.SequenceMatcher(None,kana(j['text']),kana(h)).ratio()
    print(f"{r:.2f} {j['id']} | {j['text']} | {h}",flush=True)
