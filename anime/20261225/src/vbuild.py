import json,subprocess,numpy as np,os
from vscript import S
Q='/home/claude/ext/qwen/';M=json.load(open(Q+'vmap.json'));SR=48000
def rd(f):
    a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ar','48000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32);i=np.where(np.abs(a)>.012)[0];return a[max(0,i[0]-1200):i[-1]+3000]
if __name__=='__main__':
    O={}
    for n,s in S.items():
        t=.12;L=[]
        for k,(id,w,say,cap,gap,at,rate,c0,c1) in enumerate(s['lines']):
            f=Q+M[id];ok=os.path.exists(f);d=len(rd(f))/SR if ok else len(say)*.135
            L.append(dict(id=id,who=w,t=round(t,3),dur=round(d,3),cut=0 if k==0 else round(t-.1,3),cap=cap,at=at,rate=rate,cam0=c0,cam1=c1,wav=f));t+=d+gap+.1
        end=round(t+.25,2);e=np.zeros(int(end*30)+40)
        for l in L:
            if l['who']!='T' or not os.path.exists(l['wav']):continue
            a=rd(l['wav']);v=[float(np.sqrt((a[i*1600:(i+1)*1600]**2).mean())) for i in range(len(a)//1600)];m=max(v)
            for i,q in enumerate(v):e[int(l['t']*30)+i]=min(1,q/m*1.15)
        O[n]=dict(title=s['title'],lines=L,end=end,env=[round(float(q),2) for q in e]);print(n,end)
    json.dump(O,open('vt.json','w'),ensure_ascii=False)
