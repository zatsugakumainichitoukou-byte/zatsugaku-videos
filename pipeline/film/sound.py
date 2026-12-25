# 音楽（生楽器の音源で演奏）・効果音・声をまとめる。film.json の music / sfx に従う。
import json,re,os,subprocess,wave,urllib.request,numpy as np
from scipy.signal import fftconvolve,butter,sosfilt
SR=48000;NM=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];SF=os.path.expanduser('~/.film_sf')
B='https://raw.githubusercontent.com/gleitz/midi-js-soundfonts/gh-pages/FluidR3_GM/';_c={}
def raw(ins,m):
    if (ins,m) in _c:return _c[ins,m]
    os.makedirs(SF,exist_ok=True);n=NM[m%12]+str(m//12-1);f=f'{SF}/{ins}_{n}.mp3'
    if not os.path.exists(f):
        for i in range(4):
            try:d=urllib.request.urlopen(f'{B}{ins}-mp3/{n}.mp3',timeout=30).read();open(f,'wb').write(d);break
            except Exception as e:err=e
        else:raise err
    a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2);_c[ins,m]=a[np.argmax(np.abs(a).max(1)>.004):];return _c[ins,m]
G=dict(string_ensemble_1=1.15,cello=.62,acoustic_grand_piano=1.5,choir_aahs=.72,french_horn=.62,flute=.62,timpani=1.7,pad_2_warm=.8,tremolo_strings=.9,pizzicato_strings=1.5,orchestral_harp=1.3,celesta=1.1,contrabass=.85,violin=.55,music_box=1.0,trombone=.5,oboe=.5,tubular_bells=.8,koto=1.2,shakuhachi=.6,taiko_drum=1.5,marimba=1.4,clarinet=.5,acoustic_guitar_nylon=1.3,glockenspiel=.9,accordion=.4,trumpet=.45,xylophone=1.0,vibraphone=.9,shamisen=1.2)
SUS={'string_ensemble_1','cello','choir_aahs','french_horn','flute','pad_2_warm','tremolo_strings','contrabass','violin','trombone','oboe','shakuhachi','clarinet','accordion','trumpet'}
def hold(ins,m,d):
    a=raw(ins,m);n=int(d*SR)
    if n<=int(2.6*SR):return a[:n].copy()
    A,Z,X=int(.75*SR),int(2.65*SR),int(.55*SR);s=a[A:Z];S=len(s)-X;o=np.zeros((n+len(s),2),np.float32);o[:Z]=a[:Z];f=np.linspace(0,1,X,dtype=np.float32)[:,None];fi,fo=np.sin(f*np.pi/2),np.cos(f*np.pi/2);p=Z-X
    while p<n:o[p:p+X]=o[p:p+X]*fo+s[:X]*fi;o[p+X:p+len(s)]=s[X:];p+=S
    return o[:n]
PC=dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11);Q={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'M7':(0,4,7,11),'m7':(0,3,7,10),'sus':(0,5,7),'add9':(0,4,7,14),'madd9':(0,3,7,14),'6':(0,4,7,9),'dim':(0,3,6)}
def ch(s):
    s,_,b=s.partition('/');m=re.match(r'([A-G])([b#]?)(.*)',s);f=lambda a,c:(PC[a]+(c=='#')-(c=='b'))%12;r=f(m[1],m[2]);return r,[(r+i)%12 for i in Q[m[3]]],(f(b[0],b[1:]) if b else r)
near=lambda pc,c:min(range(c-6,c+7),key=lambda x:((x-pc)%12!=0,abs(x-c)))
def voic(p,c,n):
    o=[];x=c-7
    while len(o)<n:
        if x%12 in p:o.append(x)
        x+=1
    return o
class Band:
    def __init__(s,end):s.N=int((end+4)*SR);s.dry=np.zeros((s.N,2),np.float32);s.wet=np.zeros((s.N,2),np.float32);s.r=np.random.default_rng(4)
    def note(s,ins,t,d,m,v=.6,pan=0,att=None,rel=None,send=.4):
        m=int(m);t=max(0,t)
        if ins in SUS:
            att=.35 if att is None else att;rel=.9 if rel is None else rel;a=hold(ins,m,d+rel);n=len(a);e=np.ones(n,np.float32);i=min(n,max(1,int(att*SR)));e[:i]=np.sin(np.linspace(0,np.pi/2,i))**1.5;r=min(n,max(1,int(rel*SR)));e[-r:]*=np.cos(np.linspace(0,np.pi/2,r));a=a*e[:,None]
        else:a=raw(ins,m).copy();n=min(len(a),int((d+1.4)*SR));a=a[:n];r=min(n,int(.35*SR));a[-r:]*=np.linspace(1,0,r,dtype=np.float32)[:,None]
        g=G[ins]*v*(.95+.1*s.r.random());a=a*np.array([g*1.414*np.cos((pan+1)*np.pi/4),g*1.414*np.sin((pan+1)*np.pi/4)],np.float32);i=max(0,int((t+s.r.normal(0,.006))*SR));a=a[:max(0,s.N-i)];s.dry[i:i+len(a)]+=a*(1-send*.35);s.wet[i:i+len(a)]+=a*send
    def sec(s,a,b,bpm,beats,ch_):
        n=max(1,round((b-a)/(60/bpm*beats)));D=(b-a)/n;return [(a+i*D,D,ch(ch_[i%len(ch_)]),i,n) for i in range(n)]
    def strings(s,S,v=.5,c=60,n=4,ins='string_ensemble_1',bass=True,dyn=lambda u:1,att=.5):
        for t,B,(r,p,b),i,k in S:
            g=v*dyn(i/max(1,k-1))
            for j,m in enumerate(voic(p,c,n)):s.note(ins,t,B,m,g,(-.45,.4,-.15,.25,0)[j%5],att,1.1,.5)
            if bass:s.note('contrabass',t,B,near(b,38),g*.9,.15,.4,1);s.note('cello',t,B,near(b,48),g*.7,.3,.5,1)
    def arp(s,S,ins,pat,c,v=.4,pan=0,send=.45,n=5,dyn=lambda u:1):
        for t,B,(r,p,b),i,k in S:
            V=voic(p,c,n)
            for j,x in enumerate(pat):
                if x is not None:s.note(ins,t+B*j/len(pat),B/len(pat)*2.2,V[x%n]+12*(x//n),v*dyn(i/max(1,k-1))*(1.15 if j==0 else .85+.2*s.r.random()),pan+.12*np.sin(j),send=send)
    def tune(s,S,ins,v=.45,pan=0,c=74,rest=1,per=2,seed=0):# 和音に合わせて自然に動く旋律。前半と後半で同じ動きを返す
        r=np.random.default_rng(seed+11);R=[[(0,1.5),(1,.5),(2,2)],[(0,1),(1,1),(2,1),(1,1)],[(2,3),(1,1)],[(0,2),(2,2)]]
        for t,B,(q,p,b),i,k in S:
            if i<rest or i>=k-1 and k>3 or (i-rest)%4==3 and r.random()<.5:continue
            pat=R[(i-rest)%len(R)];x=t;V=voic(p,c,4);sh=int(((i-rest)//2)%2)
            for d,l in pat:s.note(ins,x,B*l/4*.98,V[min(3,d+sh)],v,pan,.12,.5,.55);x+=B*l/4
    def choir(s,S,v=.34,c=64):
        for t,B,(r,p,b),i,k in S:
            for j,m in enumerate(voic(p,c,3)):s.note('choir_aahs',t,B,m,v,(-.3,.3,0)[j],.9,1.4,.8)
# 雰囲気の一覧。k は同じ雰囲気が2回目以降に出たときの変化
def mood(b,name,a,z,k=0):
    if z-a<1.2:return
    s=b.sec;W=[0,2,4,3,1,3,2,4]
    if name=='open':S=s(a,z,66,4,['Dadd9','A/C#','Bm7','Gadd9','D/F#','Gadd9','Asus']);b.strings(S,.42,62,4,dyn=lambda u:.5+.6*u);b.arp(S,'acoustic_grand_piano',[0,2,4,5,4,2,3,2],60,.26,-.15);b.tune(S,'french_horn',.4,.3,62)
    elif name=='bright':S=s(a,z,92,4,[['D','A/C#','Bm7','Gadd9','D/F#','Em7','Asus','A'],['G','D/F#','Em7','Cadd9','G/B','Am7','D7','G']][k%2]);b.arp(S,'orchestral_harp' if k%2==0 else 'acoustic_guitar_nylon',[0,2,4,6,4,2,3,2],56,.36,-.3);b.strings(S,.3,64,4,att=.4);b.arp(S,'pizzicato_strings',[0,None,3,None,2,None,3,None],50,.34,.3);b.tune(S,['flute','clarinet','oboe'][k%3],.4,.15,74,2,seed=k)
    elif name=='playful':S=s(a,z,104,4,[['C','Am7','Dm7','G7'],['F','Dm7','Gm7','C7'],['Am','Am','Dm','E7']][k%3]);b.arp(S,'pizzicato_strings',[0,None,3,None,1,None,3,2],46,.5,.2);b.arp(S,'marimba',[None,4,None,5,None,4,6,None],60,.36,-.3);b.strings(S,.16,60,3,bass=False);b.tune(S,'clarinet' if k%2==0 else 'oboe',.34,-.15,72,1,seed=k)
    elif name=='wonder':S=s(a,z,62,4,['FM7','G/F','Em7','Am7','FM7','G','CM7','CM7']);b.strings(S,.38,62,5);b.arp(S,'celesta',[0,3,5,7,4,6,5,2],72,.28,.35,.8);b.arp(S,'orchestral_harp',[0,1,2,3,4,5,4,3],55,.24,-.35);b.choir(S,.26)
    elif name=='gentle':S=s(a,z,76,3,[['Gadd9','D/F#','Em7','CM7','G/B','Am7','Dsus','D'],['Dadd9','A/C#','Bm7','GM7','D/F#','Em7','Asus','A']][k%2]);b.arp(S,'acoustic_grand_piano',[0,3,4],58,.36,-.1,.7);b.arp(S,'celesta',[None,5,None,4,None,6],72,.18,.35,.9);b.strings(S,.22,64,3,bass=False);b.tune(S,'acoustic_grand_piano',.4,.05,76,2,seed=k)
    elif name=='wa':S=s(a,z,80,4,[['Am','G','FM7','E7'],['Dm7','Am','BbM7','Am']][k%2]);b.arp(S,'koto',[0,2,4,5,4,None,2,3],57,.42,-.25,.55);b.strings(S,.24,57,4,dyn=lambda u:.8+.2*u);b.tune(S,'shakuhachi',.42,.2,72,1,seed=k);[b.note('taiko_drum',q[0],1,45,.32) for q in S]
    elif name=='festive':S=s(a,z,112,4,[['D','G','D','A'],['G','C','G','D7']][k%2]);b.arp(S,'koto',[0,2,4,2,5,4,2,3],60,.4,-.25);b.arp(S,'pizzicato_strings',[0,None,2,None,0,None,3,None],45,.46,.2);b.strings(S,.28,64,4,att=.25);b.tune(S,'flute',.44,.1,76,1,seed=k);[(b.note('taiko_drum',q[0]+q[1]*x/8,.6,45,v)) for q in S for x,v in((0,.55),(3,.25),(4,.4),(6,.28))]
    elif name=='mystery':S=s(a,z,58,4,['Em','CM7','Am7','Bm7','Em','CM7','G/B','D']);b.strings(S,.38,56,4);b.arp(S,'celesta',[4,None,2,None,5,None,3,None],72,.24,.3,.8);b.tune(S,'cello',.42,.25,59,1,seed=k)
    elif name=='tension':S=s(a,z,84,4,['Em','Em/G','Cm/Eb','B7']);b.strings(S,.36,54,4,'tremolo_strings');b.arp(S,'pizzicato_strings',[0,None,0,2,None,0,1,None],43,.42,.2);b.tune(S,'oboe',.32,-.3,64,1,seed=k)
    elif name=='dark':S=s(a,z,50,4,['Em','CM7','F','B7','Em','Cm']);b.strings(S,.46,50,4);b.choir(S,.4,59);[b.note('timpani',q[0]+q[1]/2,2,40,.45) for q in S]
    elif name=='sad':S=s(a,z,54,4,['Bm','G','Em7','F#m','Bm','G','D/F#','Asus']);b.strings(S,.36,57,4);b.arp(S,'acoustic_grand_piano',[0,None,3,None,4,None,3,None],55,.32,-.2,.8);b.tune(S,'violin' if k%2==0 else 'cello',.5,-.2,74 if k%2==0 else 62,1,seed=k)
    elif name=='grand':S=s(a,z,66,4,['D','A/C#','Bm7','Gadd9','D/F#','Gadd9','Asus','A']);b.strings(S,.58,62,5);b.arp(S,'orchestral_harp',W,57,.34,-.35);b.tune(S,'french_horn',.55,.3,64,0,seed=k);b.choir(S,.32,66);b.note('timpani',a,3,38,.8)
    elif name=='drive':S=s(a,z,120,4,[['Am','F','C','G'],['Dm','Bb','F','C']][k%2]);b.arp(S,'string_ensemble_1',[0,2,3,2,4,2,3,2],57,.32,-.2,.35);b.strings(S,.36,55,3,att=.2);b.arp(S,'marimba',[0,None,2,0,None,2,0,2],48,.36,.25,.3);b.tune(S,'trumpet' if k%2 else 'french_horn',.36,.2,67,2,seed=k);[b.note('timpani',q[0],1,45 if q[3]%2 else 40,.45) for q in S]
    elif name=='finale':S=s(a,z,84,3,['D','A/C#','Bm7','Gadd9','D/F#','Em7','Asus','A']);b.arp(S,'orchestral_harp',[0,2,4,6,4,2],58,.38,-.3);b.strings(S,.42,64,5,dyn=lambda u:.8+.3*u);b.arp(S,'pizzicato_strings',[0,None,3,None,2,None],50,.34,.3);b.tune(S,'flute',.42,.1,74,1,seed=k)
    elif name=='hush':b.note('contrabass',a,z-a-.3,28,.55,0,1.2,1.2,.6);b.note('pad_2_warm',a,z-a-.3,52,.35,0,1.5,1.2,.6);[b.note('acoustic_grand_piano',x,3,[76,71,67,74][i%4],.28,.2*(-1)**i,send=1) for i,x in enumerate(np.arange(a+.8,z-1,2.6))]
    elif name=='none':return
    else:raise SystemExit('知らない雰囲気 '+name)
MOODS='open bright playful wonder gentle wa festive mystery tension dark sad grand drive finale hush none'.split()
F=lambda x,lo=None,hi=None,o=2:sosfilt(butter(o,[lo,hi],'band',fs=SR,output='sos') if lo and hi else butter(o,hi or lo,'low' if hi else 'high',fs=SR,output='sos'),x,axis=0)
nm=lambda a:a/np.abs(a).max();tt=lambda d:np.arange(int(d*SR))/SR;_r=np.random.default_rng(9)
def sfx(n):
    nz=lambda d:_r.normal(size=(int(d*SR),2));st=lambda a,p=0:np.stack([a,a],1)
    if n=='whoosh':t=tt(.7);return nm(F(nz(.7),300,3600)*(np.sin(np.pi*t/.7)**2)[:,None])*.16
    if n=='dive':t=tt(3.2);return nm(F(nz(3.2),90,620)*(np.sin(np.pi*t/3.2)**2)[:,None])*.15
    if n=='splash':t=tt(2.6);return nm(F(nz(2.6),220,5200)*(np.exp(-t*2.6)*np.clip(t/.05,0,1))[:,None])*.38
    if n=='pop':t=tt(.12);return st(np.sin(2*np.pi*(420*t+2600*t*t))*np.exp(-t*34)*np.clip(t/.003,0,1))*.22
    if n=='ping':t=tt(3);a=np.sin(2*np.pi*1180*t)*np.exp(-t*3.6)*np.clip(t/.006,0,1);return st(a)*.09
    if n=='hit':t=tt(1.8);return nm(st(np.sin(2*np.pi*(46*t+22*(1-np.exp(-t*18))))*np.exp(-t*3)))*.55+nm(F(nz(1.8),120,1900)*np.exp(-t*7)[:,None])*.2
    if n=='sparkle':
        o=np.zeros(int(1.6*SR))
        for i,f in enumerate((1568,2093,2637,3136,3951)):t=tt(1.2);k=int(i*.06*SR);o[k:k+len(t)]+=np.sin(2*np.pi*f*t)*np.exp(-t*5)
        return st(o)*.05
    if n in('correct','wrong'):
        o=np.zeros(int(1.2*SR))
        for i,f in enumerate((1047,1319,1568,2093) if n=='correct' else (196,185)):t=tt(.7);k=int(i*(.09 if n=='correct' else .18)*SR);o[k:k+len(t)]+=(np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*(6 if n=='correct' else 5))
        return st(o)*(.07 if n=='correct' else .16)
    if n=='bell':t=tt(6);return st(sum(np.sin(2*np.pi*f*t)*np.exp(-t*q)*g for f,q,g in((98,.5,1),(196.5,.7,.6),(233,.9,.4),(295,1.2,.35),(392,1.6,.25),(530,2.4,.15)))*np.clip(t/.004,0,1))*.16
    if n=='knock':t=tt(.18);return st(np.sin(2*np.pi*210*t)*np.exp(-t*40)+.5*F(_r.normal(size=len(t)),800,3000)*np.exp(-t*80))*.3
    if n=='boing':t=tt(.6);return st(np.sin(2*np.pi*(180*t+40*np.sin(2*np.pi*9*t)*np.exp(-t*5)))*np.exp(-t*5))*.16
    if n=='step':t=tt(.12);return nm(F(nz(.12),80,700)*np.exp(-t*45)[:,None])*.12
    if n=='tick':t=tt(.05);return st(np.sin(2*np.pi*1900*t)*np.exp(-t*120))*.12
    if n=='drum':t=tt(1.2);return st(np.sin(2*np.pi*(72*t+16*(1-np.exp(-t*20))))*np.exp(-t*5))*.4
    raise SystemExit('知らない効果音 '+n)
SFX='whoosh dive splash pop ping hit sparkle correct wrong bell knock boing step tick drum'.split()
def amb(n,d):
    t=tt(d);z=_r.normal(size=(len(t),2))
    if n=='sea':a=F(z,30,150);g=.10
    elif n=='waves':a=F(z,180,2600)*((.35+.65*(.5+.5*np.sin(2*np.pi*t/5.3))**2))[:,None];g=.12
    elif n=='wind':a=F(z,150,900)*((.6+.4*np.sin(2*np.pi*t/7.1)))[:,None];g=.06
    elif n=='birds':
        a=F(z,200,1200)*.02
        for i in range(int(d/1.7)):
            k=int((i*1.7+_r.random())*SR);f=2600+1500*_r.random();q=tt(.16);b=np.sin(2*np.pi*(f*q+900*np.sin(30*q)/30))*np.sin(np.pi*q/.16)**2;s=int(_r.random()*2)
            if k+len(b)<len(a):a[k:k+len(b),s]+=b
        g=.035
    elif n=='room':a=F(z,80,400);g=.02
    else:raise SystemExit('知らない環境音 '+n)
    e=np.clip(t/1.2,0,1)*np.clip((d-t)/1.2,0,1);return nm(a)*e[:,None]*g
def rev(x,dec,lo,hi,seed=1):
    n=int(dec*SR);t=np.arange(n)/SR;o=[]
    for c in(0,1):h=np.random.default_rng(seed+c).normal(size=n)*np.exp(-t*6.9/dec);h[:int(.018*SR)]=0;h=F(h,lo,hi,1);h/=np.sqrt((h**2).sum());o.append(fftconvolve(x[:,c],h)[:len(x)])
    return np.stack(o,1).astype(np.float32)
def at(L,s):
    m=re.match(r'^([a-z][a-z0-9_]*)(\$?)([+-][\d.]+)?$',str(s),re.I);return L[m[1]]['t']+(L[m[1]]['dur'] if m[2] else 0)+float(m[3] or 0) if m else float(s)
def mix(p,n=None):
    from make_film import rd
    d=json.load(open(p.w+('/vt.json' if n else '/tl.json')));d=d[n] if n else d;src=p.j['verticals'][n] if n else p.j;L={l['id']:l for l in d['lines']};end=d['end'];N=int(end*SR);b=Band(end)
    M=[(at(L,a) if a!=0 else 0,m) for a,m in src.get('music',[[0,'bright']])];M.sort();cnt={}
    for i,(a,m) in enumerate(M):z=M[i+1][0] if i+1<len(M) else end-1.2;mood(b,m,max(0,a-(.6 if a else 0)),z,cnt.get(m,p.j.get('tune',0)));cnt[m]=cnt.get(m,p.j.get('tune',0))+1
    m=b.dry+rev(b.wet,3.2,180,4200)*.85;m=F(m,30)[:N].astype(np.float32);k=np.sqrt((m**2).mean());m*=.063/max(k,1e-6)
    fx=np.zeros((N,2),np.float32)
    for q in src.get('sfx',[]):
        a=sfx(q[1])*(q[2] if len(q)>2 else 1);i=int(at(L,q[0])*SR)
        if i<0:a=a[-i:];i=0
        a=a[:max(0,N-i)];fx[i:i+len(a)]+=a
    for a,z,q in src.get('ambient',[]):
        t0,t1=at(L,a) if a!=0 else 0,min(end,at(L,z));x=amb(q,t1-t0);i=int(t0*SR);x=x[:N-i];fx[i:i+len(x)]+=x
    fx+=rev(fx,1.8,150,3200,3)*.25;v=np.zeros((N,2),np.float32)
    for l in d['lines']:
        a=F(rd(l['wav']),70);a=a/np.sqrt((a[np.abs(a)>.02]**2).mean())*.125;i=int(l['t']*SR);pan=.06 if l['who']=='T' else 0;a=a[:N-i];v[i:i+len(a),0]+=a*(1-pan);v[i:i+len(a),1]+=a*(1+pan)
    v+=rev(v,.8,250,4200,5)*.045;e=np.sqrt(fftconvolve((v**2).mean(1),np.ones(9600)/9600,'same').clip(0));g=np.clip(e/.045,0,1);k=np.ones(int(.35*SR));g=fftconvolve(g,k/len(k),'same').clip(0,1).astype(np.float32)
    bus=v+m*(1-.62*g)[:,None]+fx*(1-.25*g)[:,None];q=e>.03;print('声と音楽の差',round(float(20*np.log10(np.sqrt((v[q]**2).mean())/np.sqrt((((m*(1-.62*g)[:,None])[q])**2).mean()))),1),'dB（8〜13が目安）');bus=bus/np.abs(bus).max()*.95
    f=f"{p.w}/{n or 'long'}_bus.wav";w=wave.open(f,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((bus*32767).astype(np.int16).tobytes());w.close()
    ln='acompressor=threshold=-18dB:ratio=1.6:attack=18:release=260:makeup=1,loudnorm=I=-14.5:TP=-1.5:LRA=11';r=subprocess.run(['ffmpeg','-i',f,'-af',ln+':print_format=json','-f','null','-'],capture_output=True,text=True).stderr;j=json.loads(r[r.rindex('{'):]);o=f[:-4]+'.m4a'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-af',ln+f":measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}",'-ar','48000','-c:a','aac','-b:a','256k',o],check=True);return o
