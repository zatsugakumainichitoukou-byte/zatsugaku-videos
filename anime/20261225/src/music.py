import json,re,numpy as np
from sampler import *
from scipy.signal import fftconvolve,butter,sosfilt
from concurrent.futures import ThreadPoolExecutor
tl=json.load(open('tl.json'));L={l['id']:l for l in tl['lines']};END=tl['end']
T=lambda k,o=0:L[k]['t']+o
Ed=lambda k,o=0:L[k]['t']+L[k]['dur']+o
N=int((END+4)*SR);dry=np.zeros((N,2),np.float32);wet=np.zeros((N,2),np.float32);rng=np.random.default_rng(4)
G=dict(string_ensemble_1=1.15,cello=.62,acoustic_grand_piano=1.5,choir_aahs=.72,french_horn=.62,flute=.62,timpani=1.7,pad_2_warm=.8,tremolo_strings=.9,pizzicato_strings=1.5,orchestral_harp=1.3,celesta=1.1,contrabass=.85,violin=.55,vibraphone=.9,music_box=1.0,trombone=.5,oboe=.5,tubular_bells=.8)
SUS={'string_ensemble_1','cello','choir_aahs','french_horn','flute','pad_2_warm','tremolo_strings','contrabass','violin','trombone','oboe'}
_h={}
def hold(ins,m,d):# 音をなめらかにつないで伸ばす
    a=raw(ins,m);n=int(d*SR);
    if n<=int(2.6*SR):return a[:n].copy()
    k=(ins,m);A,Z,X=int(.75*SR),int(2.65*SR),int(.55*SR);seg=a[A:Z];S=len(seg)-X;out=np.zeros((n+len(seg),2),np.float32);out[:Z]=a[:Z];f=np.linspace(0,1,X,dtype=np.float32)[:,None];fi,fo=np.sin(f*np.pi/2),np.cos(f*np.pi/2);p=Z-X
    while p<n:
        out[p:p+X]=out[p:p+X]*fo+seg[:X]*fi;out[p+X:p+len(seg)]=seg[X:];p+=S
    return out[:n]
def note(ins,t,d,m,v=.6,pan=0,att=None,rel=None,send=.4):
    m=int(m);
    if t<0:t=0
    if ins in SUS:
        att=.35 if att is None else att;rel=.9 if rel is None else rel;a=hold(ins,m,d+rel)
        n=len(a);e=np.ones(n,np.float32);i=min(n,max(1,int(att*SR)));e[:i]=np.sin(np.linspace(0,np.pi/2,i))**1.5;r=min(n,max(1,int(rel*SR)));e[-r:]*=np.cos(np.linspace(0,np.pi/2,r))
        # ゆっくりふくらむ
        if d>2:x=np.linspace(0,1,n);e*=(.82+.18*np.sin(np.pi*x)).astype(np.float32)
        a=a*e[:,None]
    else:
        a=raw(ins,m).copy();n=min(len(a),int((d+(1.4 if rel is None else rel))*SR));a=a[:n];r=min(n,int(.35*SR));a[-r:]*=np.linspace(1,0,r,dtype=np.float32)[:,None]
    g=G[ins]*v*(.95+.1*rng.random());l,r=np.cos((pan+1)*np.pi/4)*1.414,np.sin((pan+1)*np.pi/4)*1.414
    a=a*np.array([l*g,r*g],np.float32);i=int((t+rng.normal(0,.006))*SR);i=max(0,i);a=a[:max(0,N-i)];dry[i:i+len(a)]+=a*(1-send*.35);wet[i:i+len(a)]+=a*send
PC=dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11)
Q={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'M7':(0,4,7,11),'m7':(0,3,7,10),'sus':(0,5,7),'sus2':(0,2,7),'add9':(0,4,7,14),'madd9':(0,3,7,14),'dim':(0,3,6),'6':(0,4,7,9),'5':(0,7),'M7#11':(0,4,7,11,18)}
def ch(s):
    s,_,b=s.partition('/');m=re.match(r'([A-G])([b#]?)(.*)',s);f=lambda a,c:(PC[a]+(c=='#')-(c=='b'))%12;r=f(m[1],m[2]);q=Q[m[3]];return r,[(r+i)%12 for i in q],(f(b[0],b[1:]) if b else r)
near=lambda pc,c:min((c-6+i for i in range(13)),key=lambda x:((x-pc)%12!=0,abs(x-c)))
def voic(pcs,c,n):# cのまわりにn音
    o=[];x=c-7
    while len(o)<n:
        if x%12 in pcs:o.append(x)
        x+=1
    return o
def sec(t0,t1,bpm,bars,beats,chords):# 区間に小節をぴったり合わせる
    want=max(1,round((t1-t0)/(60/bpm*beats)));bars=want;B=(t1-t0)/bars;out=[]
    for i in range(bars):out.append((t0+i*B,B,ch(chords[i%len(chords)]),i,bars))
    return out
def strings(S,v=.5,c=60,n=4,ins='string_ensemble_1',dyn=lambda u:1,bass=True,att=.6):
    for t,B,(r,p,b),i,k in S:
        g=v*dyn(i/max(1,k-1))
        for j,m in enumerate(voic(p,c,n)):note(ins,t,B,m,g,(-.45,.4,-.15,.25,0)[j%5],att,1.1,.5)
        if bass:note('contrabass',t,B,near(b,38),g*.9,.15,.4,1);note('cello',t,B,near(b,48),g*.7,.3,.5,1)
def arp(S,ins,pat,c,v=.4,pan=0,dyn=lambda u:1,send=.45,n=5):
    for t,B,(r,p,b),i,k in S:
        vs=voic(p,c,n)
        for j,x in enumerate(pat):
            if x is None:continue
            note(ins,t+B*j/len(pat),B/len(pat)*2.2,vs[x%n]+12*(x//n),v*dyn(i/max(1,k-1))*(1.15 if j==0 else .85+.2*rng.random()),pan+.12*np.sin(j),send=send)
def mel(ins,t0,spb,ns,v=.6,pan=0,tr=0,send=.5,att=.12):
    b=0
    for m,d in ns:
        if m:note(ins,t0+b*spb,d*spb*.98,m+tr,v,pan,att,.5,send)
        b+=d
tS=T('go',1.7);W=[0,2,4,3,1,3,2,4]
TH=[(69,1),(74,1),(76,1),(78,3),(76,1),(74,1),(69,3),(71,1),(74,1),(76,3),(74,1),(73,1),(74,3)]  # 主題（ニ長調）
# 1 朝の海
s=sec(.6,tS,66,0,4,['Dadd9','A/C#','Bm7','Gadd9','D/F#','Gadd9','Asus']);strings(s,.42,62,4,dyn=lambda u:.45+.65*u);arp(s,'acoustic_grand_piano',[0,2,4,5,4,2,3,2],60,.26,-.15);mel('french_horn',T('open3',.2),1.0,[(57,1),(62,1),(64,1),(66,3)],.42,.3)
for i,m in enumerate([62,66,69,74,78,81,86,90,93]):note('orchestral_harp',tS-.75+i*.085,1.5,m,.5,-.4+i*.1)
note('timpani',tS+.05,2,38,.9);note('string_ensemble_1',tS,4,50,.7);note('choir_aahs',tS,5,62,.4,send=.7);note('choir_aahs',tS,5,69,.35,send=.7)
# 2 明るい海
s=sec(tS+1.2,T('red2',-.5),84,0,3,['D','A/C#','Bm7','Gadd9','D/F#','Em7','Asus','A']);arp(s,'orchestral_harp',[0,2,4,6,4,2],58,.36,-.3);strings(s,.33,64,4,att=.4);arp(s,'pizzicato_strings',[0,None,3,None,2,None],50,.34,.3)
sp=s[0][1]/3;mel('flute',s[2][0],sp,[(74,1),(76,1),(78,1),(81,3),(78,1),(76,1),(74,1),(76,3),(71,1),(74,1),(76,1),(74,3),(73,1),(71,1),(69,1),(74,4)],.42,.15,12-12)
s=sec(T('red2',-.5),T('d200',-1.6),70,0,3,['Bm7','Gadd9','Em7','F#m']) if 0 else sec(T('red2',-.5),T('d200',-1.6),70,0,3,['Bm7','Gadd9','Em7','Asus']);strings(s,.36,60,4,dyn=lambda u:1-.25*u);arp(s,'celesta',[0,2,4,3,1,3],72,.22,.25,send=.7)
# 3 深海へ
s=sec(T('d200',-1.6),T('sky1',-1.5),58,0,4,['Em','Cadd9'.replace('add9','M7'),'Am7','Bm7','Em','CM7','G/B','D']);strings(s,.42,56,4,dyn=lambda u:.9);arp(s,'celesta',[4,None,2,None,5,None,3,None],72,.24,.3,send=.8);note('timpani',T('d200',-1.55),3,40,.8);note('choir_aahs',T('d200',1.8),6,64,.32,send=.8);note('choir_aahs',T('d200',1.8),6,71,.32,send=.8)
mel('cello',s[2][0],s[0][1]/4,[(64,2),(67,1),(66,1),(64,3),(59,1),(60,2),(64,2),(62,4)],.42,.25)
s=sec(T('sky1',-1.5),T('glow1',-1.2),66,0,4,['CM7','D','Em7','Gadd9','CM7','D']);strings(s,.42,62,5,dyn=lambda u:.8+.4*np.sin(np.pi*u));arp(s,'orchestral_harp',W,60,.3,-.3)
# 4 光る生きもの
s=sec(T('glow1',-1.2),T('d1000a',-1.4),62,0,4,['FM7','G/F','FM7','G/F','AbM7','Bb','CM7','CM7']) ;strings(s,.4,62,5,dyn=lambda u:.75+.45*np.sin(np.pi*min(1,u*1.05)));arp(s,'celesta',[0,3,5,7,4,6,5,2],72,.3,.35,send=.85,n=5);arp(s,'orchestral_harp',[0,1,2,3,4,5,6,5,4,3,2,1],55,.24,-.35)
for t,B,(r,p,b),i,k in s:
    for j,m in enumerate(voic(p,66,3)):note('choir_aahs',t,B,m,.34*(.6+.7*np.sin(np.pi*i/k)),(-.3,.3,0)[j],.9,1.4,.8)
mel('flute',T('glow2',.4),.95,[(76,2),(79,1),(83,3),(81,1),(79,1),(76,3)],.36,-.1,send=.8)
# 5 闇
for t,m in [(T('d1000a',-1.3),28),(T('d1000a',5),28),(T('d1000b',4.5),28)]:note('contrabass',t,8.5,m+0 if m>=28 else 28,.7,0,1.5,2.5,.6)
note('pad_2_warm',T('d1000a'),16,40,.5,0,3,3,.6)
for i,(m,o) in enumerate([(76,2.2),(71,4.6),(67,7.4),(64,10)]):note('acoustic_grand_piano',T('d1000a',o),3,m,.3,.2*(-1)**i,send=1)
for i,m in enumerate([64,71,76,80,83]):note('celesta',T('light',1.2)+i*.09,2,m,.32,send=.8)
note('string_ensemble_1',T('light',1.2),3.5,64,.4,-.2,.2,1.5);note('string_ensemble_1',T('light',1.2),3.5,68,.4,.2,.2,1.5)
# 6 ダイオウイカとクジラ
a,b=T('squid1',.6),T('squid2',-.2)
for m in(40,41,47):note('tremolo_strings',a,b-a+1,m,.55,(m-43)/10,2.2,1)
s=sec(b,T('squid4',-.2),72,0,4,['Em','Em/G','Cm/Eb','B7']);strings(s,.42,54,4,'tremolo_strings');arp(s,'pizzicato_strings',[0,None,0,2,None,0,1,None],43,.42,.2);mel('oboe',s[0][0],s[0][1]/4,[(64,1.5),(67,.5),(71,2),(70,2),(67,2)],.4,-.3)
note('tremolo_strings',T('squid4',-.2),4.6,47,.55,0,.8,.8);note('tremolo_strings',T('squid4',-.2),4.6,53,.5,.2,.8,.8);note('timpani',Ed('squid4',.4),2,40,.9)
for i in range(16):note('timpani',Ed('squid4',1)+i*.14,.5,40,.18+.05*i)
t=Ed('squid4',3.2);note('timpani',t,3,38,1.1);s=sec(t,T('snow1',-1.2),56,0,4,['Dm','Bb','Gm','A7']);strings(s,.62,57,5,dyn=lambda u:1-.35*u)
for q in s:
    for j,m in enumerate(voic(q[2][1],52,3)):note('french_horn',q[0],q[1],m,.55*(1-.5*q[3]/q[4]),(-.4,.1,.4)[j],.25,1.2,.6)
mel('trombone',t+.1,s[0][1]/4,[(50,3),(53,1),(58,4),(55,3),(53,1),(52,4)],.5,.35)
# 7 雪
s=sec(T('snow1',-1),T('ang1',-2.2),76,0,3,['Gadd9','D/F#','Em7','CM7','G/B','Am7','Dsus','D']);arp(s,'acoustic_grand_piano',[0,3,4],58,.36,-.1,send=.7);arp(s,'celesta',[None,5,None,4,None,6],72,.2,.35,send=.9);strings(s,.24,64,3,bass=False,dyn=lambda u:.4+.8*u)
sp=s[0][1]/3;mel('acoustic_grand_piano',s[2][0],sp,[(79,2),(78,1),(76,3),(74,2),(76,1),(71,3),(72,2),(74,1),(76,2),(79,1),(78,3),(74,3)],.46,.05,send=.8)
# 8 ワナ
a=T('ang1',-2);note('contrabass',a,T('ang4')-a-.05,29,.6,0,2,.15,.6);note('pad_2_warm',a,T('ang4')-a-.05,53,.35,0,3,.1)
for k in range(5):
    for i,m in enumerate([84,88,91,90]):
        t=a+1.6+k*3.1+i*.42
        if t<T('ang4',-.6):note('music_box',t,1.5,m,.34,.3,send=.8)
note('tremolo_strings',T('ang3',-.2),T('ang4')-T('ang3')+.15,59,.45,-.2,2.5,.08);note('tremolo_strings',T('ang3',-.2),T('ang4')-T('ang3')+.15,60,.45,.2,2.5,.08)
h=T('ang4',.12)
for ins,ms,v in(('trombone',(41,47,52),1.0),('string_ensemble_1',(65,66,71,72,77),1.1),('french_horn',(53,59),.9)):
    for m in ms:note(ins,h,.9,m,v,(m%7-3)/6,.01,.9,.6)
note('timpani',h,2,41,1.5);note('timpani',h+.12,2,36,1.3);note('acoustic_grand_piano',h,2,29,1.1);note('acoustic_grand_piano',h,2,30,1.1)
s=sec(T('ang5',-.1),Ed('ang8',.8),96,0,4,['Am','Am','Dm','E7','Am','F','Dm','E7']);arp(s,'pizzicato_strings',[0,None,3,None,1,None,3,2],45,.5,.2);arp(s,'pizzicato_strings',[None,None,4,None,None,None,5,None],57,.36,-.3);strings(s,.17,57,3,bass=False);mel('oboe',s[2][0],s[0][1]/4,[(69,1),(72,1),(76,1.5),(75,.5),(76,2),(None,2),(74,1),(77,1),(81,1.5),(80,.5),(76,4)],.3,-.2)
# 9 アカボウクジラ
s=sec(T('bk1',-1.4),T('fall1',-1.2),72,0,4,['Bm','Gadd9','D/F#','Asus','Bm','Gadd9','Em7','F#m']);arp(s,'string_ensemble_1',[0,2,3,2,4,2,3,2],57,.3,-.2,send=.4);strings(s,.38,54,3);mel('cello',s[0][0],s[0][1]/4,[(66,3),(69,1),(71,4),(69,2),(66,1),(64,1),(64,4),(62,3),(66,1),(67,4),(66,2),(64,2),(61,4)],.55,.2);[note('timpani',q[0],2,35 if q[3]%2 else 47,.45) for q in s]
# 10 鯨の骨
s=sec(T('fall1',-1.2),Ed('fall3',1),56,0,4,['Gm','EbM7','Bb/D','F','Gm','EbM7','Cm7','Dsus']);arp(s,'acoustic_grand_piano',[0,None,3,None,4,None,3,None],55,.3,-.2,send=.8);strings(s,.3,58,4,dyn=lambda u:.6+.6*u)
for q in s[3:]:
    for j,m in enumerate(voic(q[2][1],64,3)):note('choir_aahs',q[0],q[1],m,.3,(-.3,.3,0)[j],1,1.5,.85)
mel('cello',s[1][0],s[0][1]/4,[(67,3),(65,1),(65,2),(62,2),(60,3),(62,1),(58,4),(67,2),(70,2),(68,1),(67,1),(65,1),(63,1),(62,4)],.55,.25,send=.7)
# 11 沈没船
a=Ed('fall3',1);note('contrabass',a,6,31,.6,0,1,2,.6)
s=sec(T('ti1',.8),T('avg1',-1),54,0,4,['Bm','G','Em7','F#sus','Bm','G','D/F#','Asus']);strings(s,.44,57,4,dyn=lambda u:.55+.75*np.sin(np.pi*min(1,u*1.1)));arp(s,'orchestral_harp',[0,2,4,5,4,2,3,2],54,.24,-.35)
sp=s[0][1]/4
for ins,tr,v in(('violin',0,.6),('cello',-12,.4)):mel(ins,s[1][0],sp,[(71,1),(74,1),(78,2),(76,1.5),(74,.5),(71,2),(73,1),(74,1),(73,2),(71,4),(79,2),(78,1),(74,1),(76,3),(74,1),(73,4)],v,-.2,tr,.7)
for q in s[2:-1]:
    for j,m in enumerate(voic(q[2][1],62,3)):note('choir_aahs',q[0],q[1],m,.28,(-.3,.3,0)[j],1,1.5,.85)
note('timpani',T('ti2'),3,47,.7);note('tubular_bells',T('ti1',4),4,59,.4,send=1);note('tubular_bells',T('ti4',4.4),4,59,.35,send=1)
# 12 まだ3分の1
s=sec(T('avg1',-1),T('fuji',-.4),88,0,4,['G','G','Em','C','G','Am7','D7','G']);arp(s,'pizzicato_strings',[0,None,2,None,3,None,2,None],50,.42,.2);strings(s,.2,60,3,bass=False);arp(s,'celesta',[4,None,None,3,None,None,5,None],72,.2,.3)
s=sec(T('fuji',-.4),T('had1',-1.4),80,0,4,['C','D','Em','Em/D','C','Am7','B7']);strings(s,.46,57,5,dyn=lambda u:.5+.8*u);arp(s,'string_ensemble_1',[0,2,3,2,4,2,3,2],52,.26,.2);[note('timpani',s[-1][0]+i*s[-1][1]/8,.6,47,.2+i*.08) for i in range(8)]
# 13 海溝
note('timpani',T('had1',-1.4),4,40,1.2);s=sec(T('had1',-1.4),T('sn1',-.6),50,0,4,['Em','CM7','F','B7','Em','Cm']);strings(s,.52,50,4,dyn=lambda u:1-.35*u)
for q in s:
    for j,m in enumerate(voic(q[2][1],59,4)):note('choir_aahs',q[0],q[1],m,.46*(1-.3*q[3]/q[4]),(-.4,.4,-.1,.15)[j],.7,1.5,.9)
    note('timpani',q[0]+q[1]/2,2,40,.45);note('french_horn',q[0],q[1],near(q[2][0],46),.4,.3,.5,1,.7)
# 14 クサウオ
note('pad_2_warm',T('sn1',-.4),8.5,52,.45,0,2,2);[note('celesta',T('sn1',2+i*1.3),2,m,.22,send=1) for i,m in enumerate([76,83,81,78])]
s=sec(T('sn2',.1),T('tenk',-1.6),88,0,3,['C','Am7','F','G','Em7','Am7','Dm7','Gsus']);arp(s,'celesta',[0,4,3,5,3,4],72,.3,.3,send=.6);arp(s,'pizzicato_strings',[0,3,2],48,.4,-.2);strings(s,.26,60,4);sp=s[0][1]/3
mel('flute',s[1][0],sp,[(76,2),(79,1),(77,2),(76,1),(74,3),(71,1),(74,1),(79,1),(76,3),(77,2),(74,1),(74,3)]*2,.36,.1,send=.6)
# 15 1万メートル
a=T('tenk',-1.6);note('contrabass',a,T('bot1')-a-.5,28,.6,0,2,2.5,.7);note('pad_2_warm',a,T('bot1')-a-.5,45,.45,0,3,2.5,.7)
for i,(m,o) in enumerate([(76,1),(83,3.6),(81,6.2),(74,9),(76,11.6),(71,14.4)]):note('acoustic_grand_piano',T('tenk',o),3,m,.34,.25*(-1)**i,send=1)
note('choir_aahs',T('tenk2'),9,64,.22,-.3,3,3,1);note('choir_aahs',T('tenk2',2),8,71,.2,.3,3,3,1)
# 16 到着
note('timpani',T('bot1',-.35),3,38,.9);t=T('bot2',-.3);s=sec(t,T('bot3',-.4),58,0,4,['D','A/C#','Bm7','Gadd9','D/F#','Gadd9','Asus']);strings(s,.62,62,5,dyn=lambda u:.75+.4*np.sin(np.pi*u));arp(s,'orchestral_harp',W,57,.34,-.35);sp=s[0][1]/4
mel('french_horn',s[0][0],sp*.98,TH,.6,.3,-12);mel('violin',s[0][0],sp*.98,TH,.38,-.3,0)
for q in s:
    for j,m in enumerate(voic(q[2][1],66,3)):note('choir_aahs',q[0],q[1],m,.36,(-.3,.3,0)[j],.8,1.5,.85)
s=sec(T('bot3',-.4),T('ans1',-1.4),62,0,4,['Bm7','Gadd9','D/F#','Em7','Bm7','Gadd9','A','A']);strings(s,.34,58,4,dyn=lambda u:1-.5*u);arp(s,'acoustic_grand_piano',[0,2,4,2,3,2,4,2],57,.28,-.1,send=.7);mel('cello',s[1][0],s[0][1]/4,[(66,2),(69,2),(71,3),(69,1),(67,2),(64,2),(66,4)],.4,.25)
# 17 答え
note('pad_2_warm',T('ans1',-.5),T('ans2',5)-T('ans1'),50,.4,0,2.5,2.5);
for i,(m,o) in enumerate([(74,0),(69,2.2),(74,4.4),(76,6.8)]):note('acoustic_grand_piano',T('ans1',o),3,m,.3,send=1)
t=T('ans2',5.8);s=sec(t,T('end1',-.6),50,0,4,['Bm','G','Em7','F#sus']);arp(s,'acoustic_grand_piano',[0,None,3,None,4,None,3,None],55,.38,-.1,send=.9);mel('acoustic_grand_piano',s[0][0],s[0][1]/4,[(78,2),(74,2),(71,3),(73,1),(74,2),(71,2),(73,4)],.42,.1,send=.9);strings(s[1:],.24,57,3)
# 18 もうひとつの答え
s=sec(T('end1',-.6),T('end3',-.3),62,0,4,['Gadd9','A','D/F#','Gadd9','Bm7','Asus']);strings(s,.44,60,5,dyn=lambda u:.45+.75*u);arp(s,'acoustic_grand_piano',[0,2,4,5,4,2,3,2],60,.3,-.1,send=.7)
s=sec(T('end3',-.3),T('end4',-.3),62,0,4,['D','A/C#','Bm7','Gadd9','D/F#','Asus']);strings(s,.6,62,5);arp(s,'orchestral_harp',W,57,.34,-.35);sp=s[0][1]/4;mel('violin',s[0][0],sp*.9,TH,.46,-.3,0);mel('french_horn',s[0][0],sp*.9,TH,.5,.3,-12)
for q in s:
    for j,m in enumerate(voic(q[2][1],66,3)):note('choir_aahs',q[0],q[1],m,.36,(-.3,.3,0)[j],.8,1.5,.85)
s=sec(T('end4',-.3),END-3.2,84,0,3,['D','A/C#','Bm7','Gadd9','D/F#','Em7','Asus','A']);arp(s,'orchestral_harp',[0,2,4,6,4,2],58,.38,-.3);strings(s,.42,64,5,dyn=lambda u:.8+.3*u);arp(s,'pizzicato_strings',[0,None,3,None,2,None],50,.34,.3);arp(s,'celesta',[4,None,6,None,5,None],72,.2,.3)
sp=s[0][1]/3;mel('flute',s[1][0],sp,[(69,1),(74,1),(76,1),(78,3),(76,1),(74,1),(71,1),(74,3),(71,1),(74,1),(76,1),(81,3),(79,1),(78,1),(76,1),(74,3)],.42,.1)
for m in(38,50,57,62,66,69,74):note('string_ensemble_1',END-3.2,2.2,m,.5,(m%5-2)/5,.2,1.6)
for i,m in enumerate([50,57,62,66,69,74,78,81]):note('orchestral_harp',END-3.2+i*.1,2,m,.42,-.4+i*.1)
# 響き
def rev(x,dec=3.2,seed=1):
    r=np.random.default_rng(seed);n=int(dec*SR);t=np.arange(n)/SR;out=[]
    for c in(0,1):
        h=r.normal(size=n)*np.exp(-t*6.9/dec);h[:int(.022*SR)]=0;h=sosfilt(butter(1,[180,4200],'band',fs=SR,output='sos'),h);h/=np.sqrt((h**2).sum());out.append(fftconvolve(x[:,c],h)[:len(x)])
    return np.stack(out,1).astype(np.float32)
mix=dry+rev(wet)*.85;mix=sosfilt(butter(2,30,'high',fs=SR,output='sos'),mix,axis=0).astype(np.float32);pk=np.abs(mix).max();print('peak',pk)
import wave
def save(f,x):
    w=wave.open(f,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes());w.close()
np.save('mus.npy',mix/pk*.8);save('mus.wav',mix/pk*.8)
r=[20*np.log10(np.sqrt((mix[i*SR*10:(i+1)*SR*10]**2).mean())/pk*.8+1e-9) for i in range(int(END/10))];print([round(float(x)) for x in r])
