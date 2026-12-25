import json,numpy as np,subprocess,wave,os
from vbuild import rd
Q='/home/claude/ext/qwen/d/';SR=48000;tl=json.load(open('tl.json'));L=tl['lines'];os.makedirs('nv',exist_ok=True);env=json.load(open('tl_web.json'))['env'];env=[0]*len(env);win=[]
for i,l in enumerate(L):
    a=rd(Q+l['id']+'.wav');room=(L[i+1]['t'] if i+1<len(L) else tl['end']-1.5)-l['t']-.12;d=len(a)/SR;f=f"nv/{l['id']}.wav";k=d/room
    w=wave.open(f+'.t.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(a/np.abs(a).max()*.9,-1,1)*32767).astype(np.int16).tobytes());w.close()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f+'.t.wav',*(['-af',f'atempo={k:.4f}'] if k>1 else []),f],check=True);os.remove(f+'.t.wav');a=rd(f);n=len(a)/SR
    if k>1 or abs(n-l['dur'])>1.2:print(l['id'],'枠',round(room,2),'元',l['dur'],'新',round(d,2),'速さ',round(max(1,k),2))
    l['wav']=f
    if l['who']=='T':
        v=[float(np.sqrt((a[j*1600:(j+1)*1600]**2).mean())) for j in range(len(a)//1600)];m=max(v);s=int(l['t']*30)
        for j,x in enumerate(v):env[s+j]=round(min(1,x/m*1.15),2)
        win.append([max(0,s-3),int((l['t']+max(l['dur'],n))*30)+8])
json.dump(tl,open('tl_new.json','w'),ensure_ascii=False);w=json.load(open('tl_web.json'));w['env']=env;json.dump(w,open('tl_web2.json','w'),ensure_ascii=False);json.dump(win,open('win.json','w'));print(sum(b-a for a,b in win),'枚',len(win))
