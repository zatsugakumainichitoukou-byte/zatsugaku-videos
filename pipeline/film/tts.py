# 声づくり（Qwen3-TTS）。make_film.py voice が呼ぶ。引数: jobs.json
import torch,time,sys,json,os,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(2)
d=json.load(open(sys.argv[1]));J=[j for j in d['jobs'] if not os.path.exists(j['out'])]
if J:
    m=Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-Base',device_map='cpu',dtype=torch.bfloat16,attn_implementation='sdpa')
    P={k:m.create_voice_clone_prompt(ref_audio=v[0],ref_text=v[1]) for k,v in d['ref'].items() if any(j['v']==k for j in J)}
    for i,j in enumerate(J):
        t=time.time();n=len(j['text'])
        for s in range(j.get('seed',1),j.get('seed',1)+4):
            torch.manual_seed(s);w,sr=m.generate_voice_clone(text=j['text'],language='Japanese',voice_clone_prompt=P[j['v']],max_new_tokens=int(60+n*6))
            if len(w[0])/sr<n*.36+1.6:break   # 止まらずに伸びたものは作り直す
        sf.write(j['out']+'.tmp.wav',w[0],sr);os.rename(j['out']+'.tmp.wav',j['out']);print(f"{i+1}/{len(J)} {j['id']} {len(w[0])/sr:.1f}秒 作るのに{time.time()-t:.0f}秒",flush=True)
