# 音楽・環境音・効果音・声を合わせる。photo.py mix から呼ぶ（PHOTO_PROJ / PHOTO_CUT）
import sys,os,wave,subprocess,json,numpy as np
LIB=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[LIB+'/../film',LIB]
import sound as S
from comp import T,END,at,Q,D,CUT,LN
from scipy.signal import fftconvolve
SR=48000;N=int(END*SR);F=S.F;nm=S.nm;tt=S.tt;R=np.random.default_rng(12)
M=[(max(0,at(a)),m) for a,m in Q['music']];b=S.Band(END);c={}
for i,(a,m) in enumerate(M):
    z=M[i+1][0] if i+1<len(M) else END-(1.5 if CUT=='long' else .6);S.mood(b,m,max(0,a-(.6 if a else 0)),z,c.get(m,1));c[m]=c.get(m,1)+1
m=b.dry+S.rev(b.wet,3.4,180,4200)*.95;m=F(m,30)[:N].astype(np.float32);m*=.058/np.sqrt((m**2).mean())
fx=np.zeros((N,2),np.float32)
def put(a,t,g=1):
    i=int(t*SR);a=a[max(0,-i):];i=max(0,i);a=a[:max(0,N-i)];fx[i:i+len(a)]+=(a*g).astype(np.float32)
def fade(a,d=1.3):
    t=np.arange(len(a))/SR;D=len(a)/SR;return a*(np.clip(t/d,0,1)*np.clip((D-t)/d,0,1))[:,None]
nz=lambda d:R.normal(size=(int(d*SR),2))
def rain(d):
    a=nm(F(nz(d),900,9000))*.5+nm(F(nz(d),200,900))*.25;n=int(d*26)
    for i in range(n):
        q=tt(.03);k=int(R.random()*(len(a)-len(q)-1));f=R.uniform(900,3800);a[k:k+len(q),int(R.integers(2))]+=np.sin(2*np.pi*f*q)*np.exp(-q*R.uniform(120,300))*R.uniform(.05,.4)
    return nm(a)
def river(d):
    a=nm(F(nz(d),350,2600));t=tt(d);a*=(.8+.2*np.sin(2*np.pi*t*.37))[:,None]
    for i in range(int(d*38)):
        L=R.uniform(.03,.09);q=tt(L);k=int(R.random()*(len(a)-len(q)-1));f=R.uniform(350,1300);a[k:k+len(q),int(R.integers(2))]+=np.sin(2*np.pi*(f*q+f*R.uniform(1,4)*q*q))*np.sin(np.pi*q/L)**2*R.uniform(.05,.5)
    return nm(a)
def drip(f=900):
    q=tt(.22);a=np.sin(2*np.pi*(f*q+f*2.6*q*q))*np.exp(-q*26)*np.clip(q/.002,0,1);return np.stack([a,a],1)
def crack(d):
    a=np.zeros((int(d*SR),2))
    for i in range(int(d*9)):
        q=tt(.02);k=int(R.random()*(len(a)-len(q)-1));a[k:k+len(q),int(R.integers(2))]+=F(R.normal(size=len(q)),1800,9000)*np.exp(-q*R.uniform(250,700))*R.uniform(.15,1)
    return nm(a)
def static(d):   # テレビの砂嵐
    return nm(F(nz(d),500,7500))
def fire(d):   # おき火
    a=nm(F(nz(d),60,500))*.35
    for i in range(int(d*7)):
        q=tt(.03);k=int(R.random()*(len(a)-len(q)-1));a[k:k+len(q),int(R.integers(2))]+=F(R.normal(size=len(q)),900,7000)*np.exp(-q*R.uniform(200,600))*R.uniform(.2,1.4)
    return nm(a)
MY=dict(rain=rain,river=river,crack=crack,static=static,fire=fire);dr=[]
for n,a,z,g in Q.get('amb',[]):
    a,z=max(0,at(a)),min(END,at(z))
    if n=='drips':dr.append((a,z,g));continue
    if z-a>.5:put(fade((MY[n] if n in MY else (lambda d:S.amb(n,d)))(z-a),min(1.3,(z-a)/3)),a,g)
keep=fx.copy();fx[:]=0   # 洞くつの響きが付く音（しずく）
for a,z,g in dr:
    for t in np.arange(a,z,1.15):
        if R.random()<.62:put(drip(R.uniform(600,1700)),t+R.random()*.9,R.uniform(.02,.055)*g)
i=0
for a,n,g in Q.get('sfx',[]):
    if n=='drip':i+=1;put(drip(700+(i%6)*60),at(a),g)
fx=keep+fx+S.rev(fx,2.8,250,5200,7)*.8
def myfx(n):   # 実写版だけの音: squeak=鳴き砂 boom=砂丘のうなり thunder=近い雷 thunderfar=遠い雷
    st=lambda a:np.stack([a,a],1)
    if n=='squeak':q=tt(.26);f=620+170*np.sin(np.pi*q/.26);p=2*np.pi*np.cumsum(f)/SR;a=sum(np.sin(p*k)*g for k,g in((1,1),(2,.55),(3,.30),(4.02,.16)));a*=(.75+.25*np.sin(2*np.pi*62*q))*np.sin(np.pi*q/.26)**.7;return st(a)*.10+nm(F(nz(.26),900,6000))*np.sin(np.pi*q/.26)[:,None]*.05
    if n=='boom':d=4.6;q=tt(d);f=84+2.5*np.sin(2*np.pi*.5*q);p=2*np.pi*np.cumsum(f)/SR;a=sum(np.sin(p*k+k)*g for k,g in((1,1),(2,.6),(3,.28),(4,.12)));e=np.clip(q/1.1,0,1)*np.clip((d-q)/1.6,0,1);return st(a*e*(.85+.15*np.sin(2*np.pi*5.3*q)))*.13+nm(F(nz(d),300,2600))*e[:,None]*.025
    d=4.5;q=tt(d);a=nm(F(nz(d),35,260))*(np.exp(-q*.9)*(.6+.4*np.sin(2*np.pi*1.7*q+1)**2)*np.clip(q/.05,0,1))[:,None]
    if n=='thunderfar':return nm(F(nz(d),30,150))*(np.exp(-q*.8)*np.clip(q/.5,0,1))[:,None]*.20
    c=nm(F(nz(d),500,9000))*(np.exp(-q*16)+.35*np.exp(-np.abs(q-.16)*30)+.2*np.exp(-np.abs(q-.34)*22))[:,None];return a*.55+c*.32
for a,n,g in Q.get('sfx',[]):
    if n=='drip':continue
    if n in('squeak','boom','thunder','thunderfar'):put(myfx(n),at(a),g);continue
    if n=='splat':q=tt(.5);tk=np.sin(2*np.pi*(140*q+30*(1-np.exp(-q*30))))*np.exp(-q*16);put(np.stack([tk,tk],1),at(a),g);put(nm(F(nz(.5),1200,7000))*np.exp(-q*11)[:,None],at(a)+.02,g*.25)
    else:put(S.sfx(n),at(a),g)
fx+=S.rev(fx,1.8,150,3200,3)*.18
v=np.zeros((N,2),np.float32)
for l in LN:
    i=l[0];t=T[i][0];f=D+f"voice/{l[4] if len(l)>4 else i}.wav"
    x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ar','48000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32);k=np.where(np.abs(x)>.012)[0];x=x[max(0,k[0]-1200):k[-1]+3000].copy();x[:300]*=np.linspace(0,1,300);x[-1500:]*=np.linspace(1,0,1500);x=F(x,70);x=x/np.sqrt((x[np.abs(x)>.02]**2).mean())*.125;j=int(t*SR);x=x[:N-j];v[j:j+len(x)]+=x[:,None].astype(np.float32)
v+=S.rev(v,.8,250,4200,5)*.045;e=np.sqrt(fftconvolve((v**2).mean(1),np.ones(9600)/9600,'same').clip(0));g=np.clip(e/.045,0,1);k=np.ones(int(.35*SR));g=fftconvolve(g,k/len(k),'same').clip(0,1).astype(np.float32)
bus=v+m*(1-.60*g)[:,None]+fx*(1-.30*g)[:,None];t=np.arange(N)/SR;bus*=np.clip((END-t)/(2.5 if CUT=='long' else 1.0),0,1)[:,None].astype(np.float32);bus=bus/np.abs(bus).max()*.95
q=e>.03;print('声-音楽',round(float(20*np.log10(np.sqrt((v[q]**2).mean())/np.sqrt((((m+fx)*(1-.60*g)[:,None])[q]**2).mean()))),1))
f=D+f'bus_{CUT}.wav';w=wave.open(f,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((bus*32767).astype(np.int16).tobytes());w.close()
ln='acompressor=threshold=-18dB:ratio=1.6:attack=18:release=260:makeup=1,loudnorm=I=-14.5:TP=-1.5:LRA=11';r=subprocess.run(['ffmpeg','-i',f,'-af',ln+':print_format=json','-f','null','-'],capture_output=True,text=True).stderr;j=json.loads(r[r.rindex('{'):])
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-af',ln+f":measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}",'-ar','48000','-c:a','aac','-b:a','256k',D+f'audio_{CUT}.m4a'],check=True)
