"""計算だけで作る天体の画: python3 plate.py pleiades|andro|both [-v] → key/i1_one.jpg, key/k3_one.jpg（30fpsの寄り引きは cut.py の ONE）"""
import os,sys,math;sys.path.insert(0,os.environ.get('PHOTO_LIB','/home/claude/zatsugaku-videos/pipeline/photo'))
import numpy as np,cv2
D=os.environ.get('PHOTO_PROJ',os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/';V='-v' in sys.argv;W,H=(1080,1920) if V else (1920,1080);A=os.path.expanduser('~/photo_as/sky/');os.makedirs(D+'key',exist_ok=True)
def fbm(n,seed,o=9,g=.55,base=2):
    r=np.random.default_rng(seed);I=np.zeros((n,n),np.float32);a=1
    for i in range(o):
        k=base*2**i
        if k>n:break
        q=r.normal(size=(k,k)).astype(np.float32);q=np.pad(q,2,mode='wrap');z=cv2.resize(q,None,fx=n/k,fy=n/k,interpolation=cv2.INTER_CUBIC);p=int(2*n/k);I+=a*z[p:p+n,p:p+n];a*=g
    return (I-I.mean())/I.std()
def smp(T,u,v):n=T.shape[0];return cv2.remap(T,((u*n)%n).astype(np.float32),((v*n)%n).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
def bv(b):
    import stars;return stars.bvrgb(np.asarray(b,np.float32))
def psf(O,x,y,f,c,sg,spike=0,ang=.35):
    for X,Y,F,C in zip(x,y,f,c):
        s=sg*(1+.20*math.log10(1+F));r=int(6*s)+3;i,j=int(X),int(Y);x0,x1,y0,y1=max(0,i-r),min(W,i+r+1),max(0,j-r),min(H,j+r+1)
        if x0>=x1 or y0>=y1:continue
        gx=np.arange(x0,x1)+.5-X;gy=np.arange(y0,y1)+.5-Y;O[y0:y1,x0:x1]+=(np.exp(-gy**2/(2*s*s))[:,None]*np.exp(-gx**2/(2*s*s))[None])[...,None]*F*C
def glow(O,x,y,f,c,ks):
    q=np.zeros((H//4,W//4,3),np.float32)
    for X,Y,F,C in zip(x,y,f,c):
        if 0<=X<W-4 and 0<=Y<H-4:q[int(Y/4),int(X/4)]+=F*C
    for s,a in ks:O+=cv2.resize(cv2.GaussianBlur(q,(0,0),s/4),(W,H),interpolation=cv2.INTER_CUBIC).clip(0)*a*16
def bgstars(O,n,seed,sg=.75,p=2.6,m=.05):
    r=np.random.default_rng(seed);x,y=r.uniform(0,W,n),r.uniform(0,H,n);f=np.minimum(m*r.uniform(0,1,n)**(-1/1.15),2.2);psf(O,x,y,f,bv(r.normal(.75,.42,n)),sg)
def tone(O,e=1.):x=O*e;x=1-np.exp(-x*1.15);return np.clip(x,0,1)**(1/2.0)
def save(n,I):cv2.imwrite(D+f"key/{n}{'v' if V else ''}_one.jpg",(np.clip(I,0,1)*255+np.random.default_rng(1).normal(0,.6,I.shape)).clip(0,255).astype(np.uint8)[:,:,::-1],[1,97])
def pleiades():
    q=np.load(A+'stars.npy');ra0,de0=56.72,24.12;x=-(q[:,0]-ra0)*math.cos(math.radians(de0));y=(q[:,1]-de0);k=(abs(x)<2.2)&(abs(y)<2.2);x,y,m,b=x[k],y[k],q[k,2],q[k,3];px=(1000 if not V else 860);X,Y=W/2+x*px,H/2-y*px;O=np.zeros((H,W,3),np.float32)
    f=10**(-.4*(m-7.2));O+=np.array((.0035,.0045,.0075),np.float32);T=[fbm(1024,s,9,.62) for s in(3,4,5)];gx,gy=np.meshgrid(np.arange(W),np.arange(H));u,v=gx/1500.,gy/1500.;a=.45  # 筋の向き
    s,t=u*math.cos(a)+v*math.sin(a),-u*math.sin(a)+v*math.cos(a);w=.05*smp(T[0],u*.6,v*.6);fil=smp(T[1],s*.55+w,t*3.4+w*1.7);fil2=smp(T[2],s*1.3+w,t*8+w*2);cl=smp(T[0],u*.9+.3,v*.9+.1)
    den=np.exp(.50*fil+.28*fil2+.62*cl);G=np.zeros((H,W),np.float32)
    for X_,Y_,m_ in zip(X,Y,m):
        if m_<5.9:d=np.hypot(gx-X_,(gy-Y_));F=10**(-.4*(m_-3.6));R=235*F**.30;G+=F**.62*(np.exp(-d/R)*.34+np.exp(-(d/(R*.34))**1.2)*.42)
    neb=(np.maximum(G*den-.10,0))[...,None]*np.array((.115,.255,.62),np.float32);hi=(np.maximum(G*den-.75,0))[...,None]*np.array((.22,.24,.22),np.float32);O+=neb*.60+hi*.35
    bgstars(O,1500 if not V else 1400,11,.72,m=.045);br=m<8.5;c=bv(np.minimum(b,.6)) ;psf(O,X[~br],Y[~br],np.minimum(f[~br]*.8,3)+.12,c[~br],.85);psf(O,X[br],Y[br],np.minimum(f[br],60)*1.2,c[br]*.5+.5,1.5);b2=m<6
    glow(O,X[b2],Y[b2],np.minimum(f[b2],60),np.tile(np.array([[.55,.75,1.]]),(b2.sum(),1)),((7,.55),(22,.40),(70,.20)))
    for X_,Y_,F in zip(X[b2],Y[b2],f[b2]):   # 十字の光条
        L=62*(F/20)**.42;
        for an in(.0,math.pi/2):
            ca,sa=math.cos(an+.06),math.sin(an+.06);p,q_=(gx+.5-X_)*ca+(gy+.5-Y_)*sa,-(gx+.5-X_)*sa+(gy+.5-Y_)*ca;O+=(np.exp(-abs(p)/L)*np.exp(-(q_/1.05)**2)*.85*min(1,F/7))[...,None]*np.array((.72,.86,1),np.float32)
    save('i1',tone(O,1.05))
def andro():
    ss=1;gx,gy=np.meshgrid(np.arange(W)+.5,np.arange(H)+.5);pa=math.radians(-27 if not V else -62);cx,cy=(W*.50,H*.52);S=(980. if not V else 900.);x,y=(gx-cx)/S,(gy-cy)/S;a,b=x*math.cos(pa)+y*math.sin(pa),-x*math.sin(pa)+y*math.cos(pa);inc=.235
    b=b+.05*a*a*np.sign(a)*.5;r=np.hypot(a,b/inc);th=np.arctan2(b/inc,a);T=[fbm(1024,s,9,.60) for s in range(21,26)]
    lg=np.log(np.maximum(r,.02));sp=th*2+lg*7.2;pu,pv=(th/(2*np.pi)+lg*.72),lg*.9   # ねじれた座標の雑音
    n1=smp(T[0],pu*2,pv*1.2);n2=smp(T[1],pu*6,pv*4);n3=smp(T[2],a*1.1+.2,b/inc*1.1);wv=.5+.5*np.cos(sp+.9*n1)
    disk=np.exp(-r/.31)*(1/(1+np.exp((r-1.10)/.13)));arm=(wv**1.7)*np.clip((r-.10)/.25,0,1);L=disk*(.62+.50*arm+.16*n1*np.clip(r*2,0,1)+.07*n2*np.clip(r*2,0,1))
    n4=smp(T[3],pu*13,pv*9);n5=smp(T[4],a*3.1,b/inc*2.2);dl=np.clip(np.cos(sp+1.25+1.1*n1+.55*n2+.25*n4)-.15,0,1)/.85*np.clip(.75+.55*n2+.35*n4,0,2)+.45*np.clip(np.cos(2*sp+.4+1.6*n1+.8*n2)-.35,0,1)*np.clip(.6+.6*n4+.4*n5,0,2)+.10*np.clip(.5+.6*n4+.5*n5,0,2);near=1/(1+np.exp(-(-b/inc)/.10*(1)));dust=dl*np.clip((r-.10)/.12,0,1)*np.exp(-r/.75)*(.50+.95*near)*np.exp(.22*n2+.30*n5+.2*n3)*.85
    ab=np.stack([np.exp(-dust*c) for c in(1.35,1.85,2.45)],-1);warm=np.exp(-r/.42)[...,None];col=warm*np.array((1.,.80,.56))+(1-warm)*np.array((.62,.74,1.));O=(L[...,None]*col*1.02*ab).astype(np.float32)
    rb=np.hypot(a,b/.62);O+=(np.exp(-(rb/.030)**.62)*4.2)[...,None]*np.array((1,.83,.58))*(ab*.45+.55);O+=(np.exp(-r/.62)*.035)[...,None]*np.array((.8,.85,1))
    g=np.random.default_rng(4);n=16000;rr=g.uniform(.18,1.16,n);tt=(g.integers(0,2,n)*np.pi)+(-lg.dtype.type(7.2)*np.log(rr))/2+g.normal(0,.22,n);aa,bb=rr*np.cos(tt),rr*np.sin(tt)*inc;bb=bb-.025*aa*aa*np.sign(aa);X=cx+S*(aa*math.cos(pa)-bb*math.sin(pa));Y=cy+S*(aa*math.sin(pa)+bb*math.cos(pa));f=(.006*g.pareto(1.6,n)+.003);psf(O,X,Y,np.minimum(f,.16),np.tile([[.62,.78,1.]],(n,1)),.85);k=g.random(n)<.055;psf(O,X[k],Y[k],np.full(k.sum(),.035),np.tile([[1.,.30,.38]],(k.sum(),1)),1.3)
    for da,db,q,F,e in((.10,.155,.020,.95,.85),(-.13,-.31,.052,.17,.55)):   # 伴銀河
        d=np.hypot((a-da),(b-db)/e);O+=(np.exp(-(d/q)**.75)*F*1.6)[...,None]*np.array((1,.86,.66))
    O+=np.array((.0012,.0014,.0022));bgstars(O,2600,31,.72,m=.040);r_=np.random.default_rng(8);n=16;X,Y=r_.uniform(0,W,n),r_.uniform(0,H,n);f=r_.uniform(1.,1.,n)*r_.pareto(1.3,n).clip(.2,5);c=bv(r_.normal(.7,.45,n));psf(O,X,Y,f,c*.6+.4,1.05);glow(O,X,Y,f*.16,c,((5,.6),(14,.22)))
    save('k3',tone(O.astype(np.float32),1.45))
def ridged(T,u,v,k):
    o=0;a=1;f=1
    for i in range(k):o=o+a*(1-np.sqrt(smp(T[i%len(T)],u*f+.13*i,v*f+.31*i)**2+.06)*.9);a*=.55;f*=1.9
    return o
def orion(n,cx,cy,S,seed=41,ex=1.,pw=1.12):
    gx,gy=np.meshgrid(np.arange(W)+.5,np.arange(H)+.5);x,y=((gx-cx)/S).astype(np.float32),((gy-cy)/S).astype(np.float32);T=[fbm(1024,seed+i,9,.56) for i in range(6)]
    u,v=x*.17+.4,y*.17+.4;w1,w2=smp(T[0],u,v),smp(T[1],u,v);u2,v2=u+.045*w1,v+.045*w2;w3,w4=smp(T[2],u2*2,v2*2),smp(T[3],u2*2,v2*2);u3,v3=u2+.014*w3,v2+.014*w4
    r=np.hypot(x,y*1.08);th=np.arctan2(y,x);d=smp(T[4],u3*1.0,v3*1.0)*.55+smp(T[5],u3*2.6,v3*2.6)*.30;rg=ridged(T,u3*1.7,v3*1.7,5);rg=(rg-rg.mean())/rg.std()
    wing=np.exp(-((r-.95-.12*np.sin(3*th+1))/.42)**2)*np.clip(.55+.55*np.sin(th+.35),0,1.2)   # 下にひろがる翼
    E=np.exp(-(r/.30)**1.05)*1.5+np.exp(-(r/.95)**1.6)*.75+wing*.55;I=E*np.exp(.62*d+.40*rg*np.clip(r*2.4,.55,1)+.12*smp(T[2],u3*9,v3*9));fil=np.clip(rg-1.0,0,2)*E*.38
    bay=1/(1+np.exp(-((y+.30)+.55*np.abs(x+.05)+.10*w3+.06*rg)/.055));dk=np.exp(-np.clip(smp(T[3],u3*1.4+.2,v3*1.4)-.55,0,3)*1.5*np.clip(r*1.5,0,1));I=I*(.10+.90*bay)*dk;fil=fil*bay
    t=np.clip(r/1.15+.16*d+.05*w3,0,1)[...,None];C0,C1,C2,C3=[np.array(c,np.float32) for c in((.86,1.,.92),(1.,.62,.60),(.86,.20,.20),(.26,.085,.13))];k1=np.clip(t/.30,0,1);k2=np.clip((t-.30)/.30,0,1);k3=np.clip((t-.60)/.40,0,1);col=C0*(1-k1)+C1*k1;col=col*(1-k2)+C2*k2;col=col*(1-k3)+C3*k3
    O=I[...,None]*col*.60+fil[...,None]*np.array((1,.80,.72),np.float32)*.42;bl=np.exp(-((r-1.0)/.5)**2)*np.exp(.6*w2)*np.clip(-y*.8+.3,0,1);O+=bl[...,None]*np.array((.10,.16,.34),np.float32)*.45*dk[...,None]
    O+=np.array((.0022,.0020,.0032),np.float32);bgstars(O,int(900*(1.6 if S<700 else .7)),seed,.72,m=.05);g=np.random.default_rng(seed+9);q=S/420.
    K=[(0,0,9),(.030,.012,5),(-.022,.026,4),(.012,-.030,4.5)];X=np.array([cx+a*S for a,b,f in K]);Y=np.array([cy+b*S for a,b,f in K]);f=np.array([k[2] for k in K]);c=np.tile([[.82,.92,1.]],(4,1));psf(O,X,Y,f,c,1.15*q**.4);glow(O,X,Y,f*.3,c,((6*q**.5,.5),(24*q**.5,.35)))
    m=110;a=g.uniform(0,6.28,m);rr=np.abs(g.normal(0,.55,m));X,Y=cx+S*rr*np.cos(a),cy+S*rr*np.sin(a);f=(.18*(g.pareto(1.4,m)+.4)).clip(0,4);c=bv(g.normal(.35,.45,m))*.6+.4;psf(O,X,Y,f,c,.95*q**.25);b=f>1;glow(O,X[b],Y[b],f[b]*.2,c[b],((6,.5),(18,.25)))
    save(n,tone(O.astype(np.float32),1.05*ex)**pw)
a=sys.argv[1]
if a in('orion','both'):
    orion('j2',W*.52,H*.42,430.);orion('j3',W*.44,H*.46,900.,ex=.95,pw=1.5)
if a in('pleiades','both'):pleiades()
if a in('andro','both'):andro()
