# 新しい声で本編と縦3本の音を作る
import json,subprocess,wave,re,numpy as np
src=open('mix.py').read()
h,t=src.split("v=np.zeros((N,2))\n",1);h=h.replace("tl.json","tl_new.json")
h=h.replace("fx=np.zeros((N,2));","fx=np.zeros((N,2),np.float32);").replace("return np.stack(o,1)","return np.stack(o,1).astype(np.float32)").replace("b=F(nz(END),30,150)","b=np.stack([F(rng.normal(size=int(END*SR)).astype(np.float32),30,150).astype(np.float32) for _ in(0,1)],1)").replace("fx+=rev(fx,2.6,150,3200)*.3","import gc;b=w=s=r=None;gc.collect();fx+=rev(fx,2.6,150,3200)*np.float32(.3)")
exec(h);b=w=None;gc.collect()
FX=fx;M=np.load('mus.npy')[:N].astype(np.float32);M*=.036/np.sqrt((M**2).mean())
from vbuild import rd
def out(v,m,f,name):
    v=v+rev(v,.8,250,4200)*np.float32(.045);e=np.sqrt(fftconvolve((v**2).mean(1),np.ones(9600)/9600,'same').clip(0));g=np.clip(e/.045,0,1);k=np.ones(int(.35*SR));g=fftconvolve(g,k/len(k),'same').clip(0,1).astype(np.float32);mm=m*1.6*(1-.62*g)[:,None];b=v+mm+f*(1-.25*g)[:,None];q=e>.03;print(name,'声と音楽の差',round(20*np.log10(np.sqrt((v[q]**2).mean())/np.sqrt((mm[q]**2).mean())),1));b=b/np.abs(b).max()*.95
    w=wave.open(name+'.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((b*32767).astype(np.int16).tobytes());w.close();ln='acompressor=threshold=-18dB:ratio=1.6:attack=18:release=260:makeup=1,loudnorm=I=-14.5:TP=-1.5:LRA=11';r=subprocess.run(['ffmpeg','-i',name+'.wav','-af',ln+':print_format=json','-f','null','-'],capture_output=True,text=True).stderr;j=json.loads(r[r.rindex('{'):]);subprocess.run(['ffmpeg','-y','-loglevel','error','-i',name+'.wav','-af',ln+f":measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}",'-ar','48000','-c:a','aac','-b:a','224k',name+'.m4a'],check=True)
def lay(v,l,p):
    a=F(rd(l['wav']),70);a=a/np.sqrt((a[np.abs(a)>.02]**2).mean())*.125;i=int(l['t']*SR);a=a[:len(v)-i];v[i:i+len(a),0]+=a*(1-p);v[i:i+len(a),1]+=a*(1+p)
v=np.zeros((N,2),np.float32)
for l in tl['lines']:lay(v,l,.06 if l['who']=='T' else 0)
out(v,M,FX,'long2')
VT=json.load(open('vt.json'))
MU={'short':[(T('ang5'),0,30),(T('end3'),30,99)],'short2':[(T('ti1',.8),0,30),(T('end3'),30,99)],'tiktok':[(T('d200',-1.6),0,24),(T('had1',-1.4),24,46),(T('end1',-.6),46,99)]}
A=lambda s:(lambda m:L[m[1]]['t']+(L[m[1]]['dur'] if m[2] else 0)+float(m[3] or 0))(re.match(r'^([a-z0-9]+)(\$?)([+-][\d.]+)?$',s))
for n,d in VT.items():
    K=int(d['end']*SR);v=np.zeros((K,2));m=np.zeros((K,2));f=np.zeros((K,2))
    for l in d['lines']:lay(v,l,.06 if l['who']=='T' else 0)
    for s,a,b in MU[n]:
        b=min(b,d['end']);a0=max(0,a-.5);k=int((b-a0)*SR);x=M[int(s*SR):int(s*SR)+k].copy();q=int(.5*SR);x[:q]*=np.linspace(0,1,q)[:,None] if a else 1;x[-q:]*=np.linspace(1,0,q)[:,None];i=int(a0*SR);x=x[:K-i];m[i:i+len(x)]+=x
    m*=.036/np.sqrt((m**2).mean());t0=np.arange(K)/SR;f+=F(rng.normal(size=(K,2)),30,150)*.004
    for i,l in enumerate(d['lines'][1:]):
        c=int(l['cut']*SR);x=dive(1.1)*.07;x=x[:K-c];f[c:c+len(x)]+=x
    out(v,m,f,'v_'+n)
