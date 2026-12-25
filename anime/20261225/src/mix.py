import numpy as np,json,wave,subprocess
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;tl=json.load(open('tl.json'));L={l['id']:l for l in tl['lines']};END=tl['end'];N=int(END*SR)
T=lambda k,o=0:L[k]['t']+o
Ed=lambda k,o=0:L[k]['t']+L[k]['dur']+o
rng=np.random.default_rng(9);F=lambda x,lo=None,hi=None,o=2:sosfilt(butter(o,[lo,hi],'band',fs=SR,output='sos') if lo and hi else butter(o,hi or lo,'low' if hi else 'high',fs=SR,output='sos'),x,axis=0)
fx=np.zeros((N,2));
def put(t,a,g=1,pan=0):
    if a.ndim==1:a=np.stack([a*np.cos((pan+1)*np.pi/4)*1.414,a*np.sin((pan+1)*np.pi/4)*1.414],1)
    i=int(t*SR);a=a[:max(0,N-i)]
    if i<0:a=a[-i:];i=0
    fx[i:i+len(a)]+=a*g
def nz(d,st=True):return rng.normal(size=(int(d*SR),2) if st else int(d*SR))
tt=lambda d:np.arange(int(d*SR))/SR
norm=lambda a:a/np.abs(a).max()
tS=T('go',1.7)
# 海面の波
d=tS+3;w=F(nz(d),180,2600);t=tt(d);w*=((.35+.65*(.5+.5*np.sin(2*np.pi*t/5.3))**2)*np.clip(t/2.5,0,1)*np.clip((tS+1.2-t)/.9,0,1))[:,None];put(0,norm(w),.17)
# 海の中の低いうなり
b=F(nz(END),30,150);t=tt(END);b*=((.7+.3*np.sin(2*np.pi*t/11))*np.clip((t-tS-1)/1.5,0,1)*np.clip((END-t)/2.5,0,1))[:,None];put(0,norm(b)[:N],.12)
# 着水
d=2.6;t=tt(d);s=F(nz(d),220,5200)*(np.exp(-t*2.6)*np.clip(t/.05,0,1))[:,None]+F(nz(d),50,260)*(3*np.exp(-t*3.4))[:,None];put(tS+1.0,norm(s),.42)
def bub(f,d=.09):t=tt(d);return np.sin(2*np.pi*(f*t+f*3.2*t*t))*np.exp(-t*34)*np.clip(t/.004,0,1)
for i in range(150):q=rng.random()**1.7*6;put(tS+1.3+q,bub(rng.uniform(260,1100),rng.uniform(.05,.12)),.11*(1-q/7.5),rng.uniform(-.8,.8))
for k in L:
    if rng.random()<.45:
        for i in range(5):put(L[k]['t']-.6+i*rng.uniform(.06,.14),bub(rng.uniform(300,800)),.025,rng.uniform(-.5,.5))
# 深さの節目のソナー
def ping(f=1180,d=3.2):
    t=tt(d);a=np.sin(2*np.pi*f*t)*np.exp(-t*3.6)*np.clip(t/.006,0,1);o=np.zeros((len(a),2));o[:,0]=a;o[:,1]=a
    for k,dl in enumerate((.31,.62,.97,1.4)):n=int(dl*SR);o[n:,k%2]+=a[:-n]*.42**(k+1)*1.6
    return o
for t0 in(T('d200',-.7),T('scuba1',-.6),T('sky1',-.7),T('d1000a',-.8),T('bk1',-.6),T('ti1',-.7),T('had1',3.1),T('sn3',-.25),T('tenk',-.7),T('bot1',-1.6)):put(t0,ping(),.085)
# 急な潜行
def dive(d=3.4):t=tt(d);e=np.sin(np.pi*np.clip(t/d,0,1))**2;a=F(nz(d),90,620);return norm(a*e[:,None])
for t0 in(T('d200',-2.6),T('sky1',-2.8),T('d1000a',-3.1),T('snow1',-3),T('ang1',-3.4),T('bk1',-2.8),T('fall1',-2.6),Ed('fall3',1.1),T('had1',-2.2),T('tenk',-1.9),Ed('end3',2.6)):put(t0,dive(),.15)
# ライト点灯
c=np.zeros(int(.5*SR));t=tt(.5);c+=np.sin(2*np.pi*95*t)*np.exp(-t*26)+.6*F(rng.normal(size=len(t)),1500,6000)*np.exp(-t*90);put(T('light',.98),norm(c),.32);hum=np.sin(2*np.pi*120*tt(1.4))+.4*np.sin(2*np.pi*240*tt(1.4));put(T('light',1.05),hum*np.exp(-tt(1.4)*2.4),.05)
# マッコウクジラのクリック音
def click():t=tt(.05);return F(rng.normal(size=len(t)),1800,9000)*np.exp(-t*240)
t=Ed('squid4',2.2)
while t<Ed('sperm1',3.2):
    for r,g in((0,1),(.12,.35),(.27,.18)):put(t+r,norm(click()),.2*g*(.5+.5*np.sin(np.pi*(t-Ed('squid4',2.2))/(Ed('sperm1',3.2)-Ed('squid4',2.2)))),-.5+.9*(t-Ed('squid4'))/16)
    t+=.52+rng.uniform(-.03,.03)
# ワナの一撃
h=T('ang4',.12);d=1.8;t=tt(d);k=np.sin(2*np.pi*(46*t+22*(1-np.exp(-t*18))))*np.exp(-t*3);r=F(nz(d),120,1900)*(np.exp(-t*7))[:,None];put(h,norm(k),.6);put(h,norm(r),.32)
r=F(nz(.5),200,3000)*(np.linspace(0,1,int(.5*SR))**3)[:,None];put(h-.5,norm(r),.22)
# きしむ船体
def creak(f,d,s):
    t=tt(d);fm=f*(1+.18*np.sin(2*np.pi*.7*t+s)+.05*np.sin(2*np.pi*5.3*t));p=2*np.pi*np.cumsum(fm)/SR;a=sum(np.sin(p*k)/k for k in(1,2.03,3.1,4.7))*np.clip(np.sin(np.pi*t/d),0,1)*(.6+.4*np.sin(2*np.pi*13*t+3*np.sin(2*np.pi*1.1*t)));return norm(F(a,80,1400))
for t0,f,g,p in((T('ti1',4.6),92,.12,.5),(T('ti2',8.6),70,.10,-.3),(T('ti3',5.0),118,.09,.6),(T('ti4',5.4),61,.11,.2),(T('had1',8),52,.12,-.5),(T('had2',4.4),74,.10,.5),(T('tenk2',3.6),48,.10,-.2)):put(t0,creak(f,2.6,f),g,p)
# 着底
t=tt(2.2);put(T('bot1',-.38),norm(np.sin(2*np.pi*(40*t+10*(1-np.exp(-t*9))))*np.exp(-t*2.8)),.42);put(T('bot1',-.35),norm(F(nz(2.6),70,520)*(np.exp(-tt(2.6)*1.6)*np.clip(tt(2.6)/.12,0,1))[:,None]),.2)
# 響きを足す
def rev(x,dec,lo,hi):
    n=int(dec*SR);t=np.arange(n)/SR;o=[]
    for c in(0,1):h=np.random.default_rng(3+c).normal(size=n)*np.exp(-t*6.9/dec);h[:int(.012*SR)]=0;h=F(h,lo,hi,1);h/=np.sqrt((h**2).sum());o.append(fftconvolve(x[:,c],h)[:len(x)])
    return np.stack(o,1)
fx+=rev(fx,2.6,150,3200)*.3
v=np.zeros((N,2))
for l in tl['lines']:
    w=wave.open(l['wav']);a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768;a=F(a,75);a=a/np.sqrt((a[np.abs(a)>.02]**2).mean())*.125;i=int(l['t']*SR);p=.06 if l['who']=='T' else 0;v[i:i+len(a),0]+=a[:N-i]*(1-p);v[i:i+len(a),1]+=a[:N-i]*(1+p)
v+=rev(v,.9,250,4200)*.07
m=np.load('mus.npy')[:N].astype(float);m*=.036/np.sqrt((m**2).mean())
# 声があるときは音楽を下げる
e=np.sqrt(fftconvolve((v**2).mean(1),np.ones(9600)/9600,'same').clip(0));g=np.clip(e/.045,0,1);k=np.ones(int(.35*SR));g=fftconvolve(g,k/len(k),'same').clip(0,1);duck=1-.6*g
bus=v+m*1.75*duck[:,None]+fx*(1-.25*g)[:,None];print('voice',20*np.log10(np.sqrt((v**2).mean())),'mus',20*np.log10(np.sqrt((m*1.75)**2).mean()),'fx',20*np.log10(np.sqrt((fx**2).mean())))
gg=e>.03;print('声の間: 声-音楽 dB',round(20*np.log10(np.sqrt((v[gg]**2).mean())/np.sqrt((((m*1.75*duck[:,None]+fx)[gg])**2).mean())),1))
bus=bus/np.abs(bus).max()*.95;w=wave.open('bus.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((bus*32767).astype(np.int16).tobytes());w.close()
import re
r=subprocess.run(['ffmpeg','-i','bus.wav','-af','acompressor=threshold=-18dB:ratio=1.6:attack=18:release=260:makeup=1,loudnorm=I=-14.5:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;j=json.loads(r[r.rindex('{'):]);print(j)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','bus.wav','-af',f"acompressor=threshold=-18dB:ratio=1.6:attack=18:release=260:makeup=1,loudnorm=I=-14.5:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}",'-ar','48000','-c:a','aac','-b:a','256k','audio.m4a'],check=True)
