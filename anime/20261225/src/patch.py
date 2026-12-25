import json,wave,subprocess,numpy as np
from vbuild import rd
Q='/home/claude/ext/qwen/d/';SR=48000
def gaps(a,mn=.16):
    e=np.array([np.abs(a[i:i+480]).max() for i in range(0,len(a)-480,480)]);q=e<.02;o=[];i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]:j+=1
            if (j-i)*.01>=mn and i>5:o.append(((i+j)//2*480,(j-i)*.01))
            i=j
        i+=1
    return o
def sv(f,a):
    w=wave.open(f,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(a/np.abs(a).max()*.9,-1,1)*32767).astype(np.int16).tobytes());w.close()
lv=lambda a:a/np.sqrt((a[np.abs(a)>.02]**2).mean())
A,B,C,D=[rd(Q+k+'.wav') for k in('bot2','b2_2','c12_2','c12')]
for n,x in(('bot2',A),('b2_2',B),('c12_2',C),('c12',D)):print(n,round(len(x)/SR,2),[(round(p/SR,2),round(g,2)) for p,g in gaps(x)])
s=lambda t:int(t*SR)
sv(Q+'b2.wav',np.concatenate([lv(A)[:s(3.18)],lv(B)[s(3.64):]]));sv(Q+'c12.wav',np.concatenate([lv(C)[:s(6.88)],lv(D)[s(6.43):]]))
import shutil
for k in('b7','sperm1','c3','had1','avg2'):shutil.copy(Q+k+'_2.wav',Q+k+'.wav')
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',Q+'bot1.wav','-af','atempo=0.84',Q+'bot1_s.wav'],check=True);shutil.move(Q+'bot1_s.wav',Q+'bot1.wav')
V=json.load(open('vt.json'))
for n,d in V.items():
    for i,l in enumerate(d['lines']):
        nx=d['lines'][i+1]['cut'] if i+1<len(d['lines']) else d['end']-.2;a=rd(l['wav']);k=len(a)/SR/(nx-l['t']-.04)
        if k>1.005:
            f=f"nv/{l['id']}.wav";sv('nv/t.wav',a);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','nv/t.wav','-af',f'atempo={k:.4f}',f],check=True);l['wav']=os.path.abspath(f) if 0 else __import__('os').path.abspath(f);print(l['id'],'速さ',round(k,3))
json.dump(V,open('vt.json','w'),ensure_ascii=False)
