"""実物の地形（国土地理院 標高タイル）・雲海・海を毎コマ描く。1コマ1〜10秒なので鍵コマはいらない。
使い方: cut.py に LIVE={素材名:関数(u,t,W,H,q)→画(0〜1)} を書くと comp.py が呼ぶ。準備は dem.py（標高）と sc/skybake.py（空）
  import land; I=land.fuji(cam=(loc,to,mm),el=太陽の高さ度,az=方位度,W=,H=,t=秒, exp=明るさ, 設定名=…)
  I=land.sea(cam,el,az,W,H,t,…)   海（単位 m）
"""
import os,math,ctypes as ct,numpy as np,cv2
LIB=os.path.dirname(os.path.abspath(__file__));AS=os.path.expanduser(os.environ.get('PHOTO_ASSETS','~/photo_as')).rstrip('/')+'/'
_f=LIB+'/_land_c.so'
if not os.path.exists(_f) or os.path.getmtime(_f)<os.path.getmtime(LIB+'/land.c'):os.system(f'gcc -O3 -march=native -ffast-math -fopenmp -shared -fPIC {LIB}/land.c -o {_f}.{os.getpid()} -lm && mv {_f}.{os.getpid()} {_f}')
Z=ct.CDLL(_f);F=ct.c_float;fp=ct.POINTER(F);P=lambda a:a.ctypes.data_as(fp);A32=lambda a:np.ascontiguousarray(a,np.float32)
rad=math.radians
def look(loc,to,roll=0):
    f=np.array(to,float)-loc;f/=np.linalg.norm(f);r=np.cross(f,(0,0,1));r/=np.linalg.norm(r);u=np.cross(r,f);c,s=math.cos(roll),math.sin(roll);r,u=r*c+u*s,u*c-r*s;return A32(np.stack([r,u,-f],1))
def aim(loc,az,alt):   # 方角と高さから向き先
    a,h=rad(az),rad(alt);return (loc[0]+math.sin(a)*math.cos(h),loc[1]+math.cos(a)*math.cos(h),loc[2]+math.sin(h))
_CT=np.array(((.86,.10,.04),(.055,.89,.055),(.03,.10,.87)),np.float32)
def film(x):   # 強い光は白へ抜ける（色の混ざり）
    x=np.maximum(x,0)*.62;m=x.max(2,keepdims=True);x=x@_CT.T;l=x.mean(2,keepdims=True);w=np.clip((m-1.2)/9,0,1)**.7*.55;x=x+(l*1.12-x)*w;return np.clip((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0,1)**(1/2.2)
_g={}
def ground():
    if 'a' in _g:return
    f=AS+'dem/maps.npz'
    if not os.path.exists(f):
        S=[]
        for k,R in(('in',18),('out',130)):
            h=np.load(AS+f'dem/{k}.npy').astype(np.float32);d=2*R/(h.shape[0]-1);gy,gx=np.gradient(h,d);b=lambda s:cv2.GaussianBlur(h,(0,0),s/d)
            fl=cv2.GaussianBlur((np.hypot(gx,gy)<.0012).astype(np.float32),(0,0),1.2)>.9
            n,l,st,_=cv2.connectedComponentsWithStats(fl.astype(np.uint8));w=np.zeros_like(h);mn=.25/d/d
            for i in range(1,n):
                if st[i,4]>mn:w[l==i]=1
            if k=='out':w=np.maximum(w,(h<=.0006))
            w=cv2.dilate(w,np.ones((3,3),np.uint8)).astype(np.float32)
            S+=[h,gx,gy,b(.045 if k=='in' else .3)-h,b(.32 if k=='in' else 1.2)-h,w]
        np.savez(f,*[a.astype(np.float32) for a in S])
    z=np.load(f);_g['a']=[A32(z[k]) for k in z.files];a=(fp*12)(*[P(x) for x in _g['a']]);Z.linit(a,_g['a'][0].shape[0],F(18),F(130))
def H(x,y):
    ground();k=0 if max(abs(x),abs(y))<17.8 else 6;a=_g['a'][k];R=18 if k==0 else 130;n=a.shape[0];return float(a[int(round((y+R)/2/R*(n-1))),int(round((x+R)/2/R*(n-1)))])
ELS=[-6,-4,-3,-2,-1.2,-.5,0,.3,.8,1.5,3,6,10,20];_e={}
def rawsky(el,alt):
    f=AS+f'sky/s{el:+.1f}_{alt}.npy';I=np.load(f)[...,:3].copy()
    if alt==0:   # 地平線の下は、地平線の色を少し暗くして折り返す
        h=I[508:511].mean(0);k=np.linspace(0,1,512)[:,None,None];I[511:]=cv2.GaussianBlur(h[None].repeat(3,0),(0,0),9)[1][None]*(1-.55*k[:513] if 0 else 1-.55*np.linspace(0,1,1024-511)[:,None,None])
    return I.astype(np.float32)
def sky(el,alt=0,az=118,warm=1.,sat=1.):   # 太陽の高さ el の空（間は混ぜる）
    key=(round(el,3),alt,az,warm,sat)
    if _e.get('k')==key:return
    i=max(0,min(len(ELS)-2,next((j for j in range(len(ELS)-1) if el<ELS[j+1]),len(ELS)-2)));f=min(1,max(0,(el-ELS[i])/(ELS[i+1]-ELS[i])));g=lambda e:_e.setdefault((e,alt),rawsky(e,alt))
    for k in [k for k in _e if isinstance(k,tuple) and k not in((ELS[i],alt),(ELS[i+1],alt))]:del _e[k]
    a,b=g(ELS[i]),g(ELS[i+1]);I=np.exp(np.log(a+1e-5)*(1-f)+np.log(b+1e-5)*f)
    if warm!=1:I=I*np.array((warm,1,1/warm),np.float32)
    if sat!=1:l=I.mean(2,keepdims=True);I=np.maximum(0,l+(I-l)*sat)
    if el<-.2:   # 地球の影の帯（太陽と反対の低い空を、暗い青にしずめる）
        ed=max(.6,-el*1.25+.4);E=(511.5-np.arange(1024))[:,None]*180/1024;a=np.cos((np.arange(2048)+.5)/2048*2*math.pi-rad(298))[None];q=np.clip((ed+1.3-E)/2.2,0,1);q=q*q*(3-2*q);w=(q*np.clip((a+.15)/.8,0,1))[...,None]*min(1,(-el-.2)/1.2);z=I.mean(2,keepdims=True);t=z*np.array((.40,.60,1.08),np.float32)*.80;I=(I*(1-w)+t*w).astype(np.float32)
    d=int(round((az-118)/360*2048));I=np.roll(I,d,1);I=A32(I);J=cv2.resize(I,(64,32),interpolation=cv2.INTER_AREA);e=(.5-(np.arange(32)+.5)/32)*math.pi;p=(np.arange(64)+.5)/64*2*math.pi;E,Q=np.meshgrid(e,p,indexing='ij');x,y,z=np.sin(Q)*np.cos(E),np.cos(Q)*np.cos(E),np.sin(E);w=np.cos(E)*(math.pi/32)*(2*math.pi/64)
    B=[.282095+0*x,.488603*y,.488603*z,.488603*x,1.092548*x*y,1.092548*y*z,.315392*(3*z*z-1),1.092548*x*z,.546274*(x*x-y*y)];c=[1]+[2/3]*3+[.25]*5;n=[.282095,.488603,.488603,.488603,1.092548,1.092548,.315392,1.092548,.546274];sh=A32([[(J[...,k]*b*w).sum()*q*m for k in range(3)] for b,q,m in zip(B,c,n)]);_e['I']=I;_e['sh']=sh;Z.lenv(P(I),2048,1024,P(sh));_e['k']=key
def suncol(el,k=1.):   # 太陽の光の色と強さ（低いほど赤く弱い）
    X=[-2,-1,-.3,0,.5,1,2,3,6,10,20];C=[(0,0,0),(.05,.004,.0003),(.5,.07,.007),(1.2,.24,.030),(2.6,.72,.13),(4.2,1.45,.36),(7,3.2,1.15),(9.5,5.2,2.3),(15,10.2,6.0),(20,15.5,10.5),(26,22,17)];return A32([np.interp(el,X,[c[i] for c in C])*k for i in range(3)])
def sdir(el,az):return A32((math.sin(rad(az))*math.cos(rad(el)),math.cos(rad(az))*math.cos(rad(el)),math.sin(rad(el))))
PK=['snl','sea','zt','zb','amp','cap','capx','capy','capz','capr','caph','haze','hh','t','smax','fogz','fogd','wind','capd','gr','rock','cs']
DF=dict(snl=2.05,sea=0,zt=1.5,zb=.7,amp=.35,cap=0,capx=0,capy=0,capz=4.25,capr=3.2,caph=.42,haze=.010,hh=1.6,t=0,smax=230,fogz=.9,fogd=0,wind=.012,capd=22,gr=.05,rock=1,cs=1)
_s={}
def disc(el,az,size=1.,flat=.86,k=1.,sep=(0,0,0)):   # 太陽の円盤（つぶれ・色のずれ）
    c=suncol(max(el,.35));c=c/c.max()*k;return A32([rad(el),rad(az),rad(.2666*size),rad(.2666*size*flat),*c,*[rad(x) for x in sep]])
def fuji(cam,el=1,az=118,W=1344,H=756,t=0,exp=1.,spp=2,alt=None,sun=None,sk=1.,seed=None,warm=1.,sat=1.,roll=0,raw=False,sce=None,**k):
    """el/az=空と光の太陽の高さ。sun=影の計算に使う高さ（分ければ山頂だけ光らせる等ができる）。sk=直射の強さ"""
    ground();loc,to,mm=cam[:3];se=el if sun is None else sun;sky(el,(3700 if loc[2]>1.2 else 0) if alt is None else alt,az,warm,sat);q=(round(se,3),az)
    if _s.get('q')!=q:Z.lshadow(F(rad(az)),F(rad(se)));_s['q']=q
    p=dict(DF);p.update(k);p['t']=t;prm=A32([*sdir(se,az),*suncol(max(se,el) if sce is None else sce,sk),*[p[x] for x in PK]]);o=np.zeros((H,W,3),np.float32);R=look(loc,to,roll);Z.land(P(prm),P(A32(loc)),P(R),F(mm/36*max(W,H)),W,H,spp,ct.c_uint32(int(t*977)+7 if seed is None else seed),P(disc(se,az,k=k.get('dk',18))) if se>-2.3 else None,P(o));return o if raw else film(o*exp)
# ---- 海 ----
_w={}
def spec(L,n,lo,hi,U,wd,seed,g=9.81,spread=2.):
    r=np.random.default_rng(seed);k=np.fft.fftfreq(n,1/n)*2*math.pi/L;KX,KY=np.meshgrid(k,k);K=np.hypot(KX,KY);K[0,0]=1;w=np.sqrt(g*K+7.4e-5*K**3);lp=U*U/g;c=(KX*math.sin(wd)+KY*math.cos(wd))/K;S=np.exp(-1.25/(K*lp)**2*.6)/K**4*np.where(c>0,np.abs(c)**(2*spread/2),.12*np.abs(c)**2+.02)*.0081/2*1.15;S*=(K>=lo)&(K<hi);S[0,0]=0;d=2*math.pi/L;a=np.sqrt(S*d*d)*n*n/1.414;h=a*(r.normal(size=(n,n))+1j*r.normal(size=(n,n)))*.7071*1.414;return dict(L=L,n=n,h=h,w=w,KX=KX,KY=KY)
def waves(U=6,wd=300,t=0,amp=1.,seed=3):
    k=(U,wd,seed)
    if _w.get('k')!=k:W_=rad(wd);_w['s']=[spec(173.,512,0,.55,U,W_,seed,spread=3),spec(31.7,512,.55,4.2,U,W_,seed+1),spec(6.1,512,4.2,28.,U,W_,seed+2,spread=1.)];_w['k']=k
    A=[];M=[]
    for s in _w['s']:
        h=s['h']*np.exp(-1j*s['w']*t);z=np.fft.ifft2(h+0).real;gx=np.fft.ifft2(1j*s['KX']*h).real;gy=np.fft.ifft2(1j*s['KY']*h).real;a=np.stack([z,gx,gy,gx*gx+gy*gy],2)*np.array((amp,amp,amp,amp*amp));a=a.astype(np.float32)
        for i in range(8):A.append(np.ascontiguousarray(a));a=(a[::2,::2]+a[1::2,::2]+a[::2,1::2]+a[1::2,1::2])/4 if a.shape[0]>1 else a
        M.append((s['n'],s['L']))
    _w['A']=A;Z.seaset(len(M),(fp*len(A))(*[P(x) for x in A]),(ct.c_int*len(M))(*[m[0] for m in M]),(F*len(M))(*[m[1] for m in M]))
def sea(cam,el=.3,az=118,W=1344,H=756,t=0,exp=1.,spp=2,U=6,wd=300,amp=1.,rough=.004,smoke=0,smh=5,haze=.00002,body=(.004,.012,.016),dk=60,flat=.86,sep=(0,0,0),sk=1.,sunel=None,seed=None,warm=1.,sat=1.,size=1.,nodisc=False,raw=False,roll=0,wseed=3):
    if 'v' not in _g and 'a' not in _g:Z.vinit();_g['v']=1
    loc,to,mm=cam[:3];sky(el,0,az,warm,sat);waves(U,wd,t,amp,wseed);se=el if sunel is None else sunel;b=A32(body)*float(_e['sh'][0].mean()*8);prm=A32([*sdir(max(se,.12) if se>-.4 else se,az),*(suncol(se,sk)*min(1,max(0,(se+.25)/.3))),*b,rough,smoke,smh,t,haze]);o=np.zeros((H,W,3),np.float32);Z.sea(P(prm),P(A32(loc)),P(look(loc,to,roll)),F(mm/36*max(W,H)),W,H,spp,ct.c_uint32(int(t*977)+7 if seed is None else seed),None if nodisc else P(disc(se,az,size,flat,dk,sep)),P(o));return o if raw else film(o*exp)
