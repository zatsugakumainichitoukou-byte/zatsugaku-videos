# 声づくり（Qwen3-TTS）。make_film.py voice が呼ぶ。6行ずつまとめて作る（1行ずつより速い）。続きから再開できる。引数: jobs.json
import torch,time,sys,json,os,gc,ctypes,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(2);torch.set_grad_enabled(False)
d=json.load(open(sys.argv[1]));lc=ctypes.CDLL('libc.so.6')
def todo():return sorted([j for j in d['jobs'] if not os.path.exists(j['out'])],key=lambda j:(j['v'],j.get('seed',1)+j.get('_r',0),len(j['text'])))
J=todo();tot=len(J);T0=time.time()
if J:
    import glob;LP=sorted(glob.glob(os.path.expanduser('~/.cache/huggingface/hub/models--Qwen--Qwen3-TTS-12Hz-1.7B-Base/snapshots/*/speech_tokenizer/configuration.json')))   # 手元にあればネットに問い合わせない（429よけ）
    m=Qwen3TTSModel.from_pretrained(os.path.dirname(os.path.dirname(LP[-1])) if LP else 'Qwen/Qwen3-TTS-12Hz-1.7B-Base',device_map='cpu',dtype=torch.bfloat16,attn_implementation='sdpa')
    P={k:m.create_voice_clone_prompt(ref_audio=v[0],ref_text=v[1]) for k,v in d['ref'].items() if any(j['v']==k for j in J)};gc.collect();lc.malloc_trim(0)
    while J:
        s=lambda j:(j['v'],j.get('seed',1)+j.get('_r',0));b=[j for j in J if s(j)==s(J[0])];n=1
        while n<min(6,len(b)) and len(b[n]['text'])*(n+1)<=int(os.environ.get('TTS_BATCH','150')):n+=1   # 長い文を多くまとめるとメモリが足りなくなる
        b=b[:n];t=time.time();torch.manual_seed(s(b[0])[1]);L=max(len(j['text']) for j in b);p=P[b[0]['v']]
        w,sr=m.generate_voice_clone(text=[j['text'] for j in b],language=[j.get('lang','Japanese') for j in b],voice_clone_prompt=p*len(b) if isinstance(p,list) else p,max_new_tokens=int(50+L*5))
        for j,x in zip(b,w):
            if len(x)/sr>len(j['text'])*.36+1.8 and j.get('_r',0)<3:j['_r']=j.get('_r',0)+1;continue   # 止まらずに伸びたものは作り直す
            sf.write(j['out']+'.t.wav',x,sr);os.rename(j['out']+'.t.wav',j['out'])
        J=todo();print(f"声 {tot-len(J)}/{tot} {sum(map(len,w))/sr:.0f}秒ぶんを{time.time()-t:.0f}秒で",flush=True);gc.collect();lc.malloc_trim(0)
        if J and time.time()-T0>float(os.environ.get('TTS_MAXSEC','1e9')):sys.exit(3)   # 長く動かすとメモリがふくらむので区切る
