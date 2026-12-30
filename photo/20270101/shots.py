# 計算だけで描く場面（富士山・雲海・海・地球）。python3 shots.py 名前,.. [-t] [-v]   本番は key/<名前>/ に連番
# SH={名前:(1秒に描く枚数, 関数(u,t,A)→画)}  A=dict(W,H,spp,v=縦か)
import os,sys,math,json,time,numpy as np,cv2
D=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[D,D+'/../../pipeline/photo']
import land;from land import fuji,sea,aim,H,film,rad
e_=lambda u:u*u*(3-2*u);li=lambda a,b,u:a+(b-a)*u;lv=lambda a,b,u:tuple(x+(y-x)*u for x,y in zip(a,b))
def F(a,b,la,lb,**k):   # 富士山の場面: a,b=(位置,向き先) の始めと終わり、la,lb=レンズ。k の値が (始,終) なら動く。v=縦のときの上書き
    vk=k.pop('v',{})
    def f(u,t,A):
        q=dict(k);q.update(vk if A['v'] else {});a_,b_,l0,l1=q.pop('a',a),q.pop('b',b),q.pop('la',la),q.pop('lb',lb);z={n:(li(*x,u) if isinstance(x,tuple) else x) for n,x in q.items()};ex=z.pop('exp');T0=z.pop('t0',0);ts=z.pop('ts',1)
        return fuji((lv(a_[0],b_[0],u),lv(a_[1],b_[1],u),li(l0,l1,u)),W=A['W'],H=A['H'],spp=A['spp'],t=T0+t*ts,exp=ex,seed=int(u*9999)+3,**z)
    return f
def S(ha,hb,la,lb,da=(118,1.2),db=None,**k):   # 海: ha,hb=(x,y,高さm)  da,db=(向く方角,高さ度)
    vk=k.pop('v',{})
    def f(u,t,A):
        q=dict(k);q.update(vk if A['v'] else {});l0,l1=q.pop('la',la),q.pop('lb',lb);d0,d1=q.pop('da',da),q.pop('db',db) or q.get('da',None) or da
        if 'da' in vk and A['v']:d1=vk.get('db',vk['da'])
        z={n:(li(*x,u) if isinstance(x,tuple) and n not in('sep','body') else x) for n,x in q.items()};ex=z.pop('exp');T0=z.pop('t0',0);ov=z.pop('ov',None);p=lv(ha,hb,u);d=lv(d0,d1,u);I=sea((p,aim(p,*d),li(l0,l1,u)),W=A['W'],H=A['H'],spp=max(2,A['spp']),t=T0+t,exp=ex,seed=int(u*9999)+3,**z)
        return ov(I,u,t,A,(p,aim(p,*d),li(l0,l1,u))) if ov else I
    return f
UP=lambda x,y,z:(x,y,z)
O=(0,0,2.75);SM=(0.0,0.0,3.95)
az=118.
# ---- 地球 ----
_E={}
def earth(u,t,A,la=(24,30),lo=(150,142),dist=(3.2,2.1),mm=(50,50),sub=(-23.0,None),ut=(20.6,21.75),lab=(),labu=0,exp=1.):
    """宇宙から見た1月1日の朝。ut=世界時（12/31）。太陽の真下の点から夜と朝の境目を計算"""
    W,H_=A['W'],A['H']
    if not _E:
        P=os.path.expanduser('~/photo_as/earth/');r=lambda f,c=1:cv2.imread(P+f,c)
        _E['c']=(r('2_no_clouds_4k.jpg')[...,::-1].astype(np.float32)/255)**2.2;_E['w']=r('water_4k.png',0).astype(np.float32)/255;c=cv2.imread(P+'fair_clouds_4k.png',-1);_E['cl']=(c[...,3] if c.shape[2]==4 else c[...,0]).astype(np.float32)/255
        b=r('elev_bump_4k.jpg',0).astype(np.float32)/255;_E['b']=b;_E['gx']=cv2.Sobel(b,cv2.CV_32F,1,0);_E['gy']=cv2.Sobel(b,cv2.CV_32F,0,1);_E['cb']=cv2.GaussianBlur(_E['cl'],(0,0),1.2)
    e=e_(u);la_,lo_,ds,m=li(*la,e),li(*lo,e),li(*dist,e),li(*mm,e)
    if A['v']:ds*=1.0
    ll=lambda a,o:np.array((math.cos(rad(a))*math.cos(rad(o)),math.cos(rad(a))*math.sin(rad(o)),math.sin(rad(a))))
    C=ll(la_,lo_)*ds;f=-C/np.linalg.norm(C);r=np.cross(f,(0,0,1));r/=np.linalg.norm(r);up=np.cross(r,f);fl=m/36*max(W,H_)
    U=li(*ut,u);S=ll(-23.0,-(U-12)*15+.9)   # 均時差 約-3.4分
    y,x=np.mgrid[0:H_,0:W].astype(np.float32);d=((x+.5-W/2)/fl)[...,None]*r.astype(np.float32)-((y+.5-H_/2)/fl)[...,None]*up.astype(np.float32)+f.astype(np.float32);d/=np.linalg.norm(d,axis=2,keepdims=True)
    b=d@C.astype(np.float32);c=float(C@C)-1;q=b*b-c;hit=q>0;t_=-b-np.sqrt(np.maximum(q,0));p=C.astype(np.float32)+d*t_[...,None];cl=np.maximum(0,float(C@C)-b*b)**.5   # 中心からの最短距離
    lat=np.arcsin(np.clip(p[...,2],-1,1));lon=np.arctan2(p[...,1],p[...,0]);u_=((lon/math.pi+1)*2048-.5).astype(np.float32);v_=((.5-lat/math.pi)*2048-.5).astype(np.float32)
    s=lambda k:cv2.remap(_E[k],u_,v_,cv2.INTER_CUBIC,borderMode=cv2.BORDER_WRAP)
    col=s('c');w=s('w');cd=np.clip(s('cl')*1.25-.06,0,1);gx,gy=s('gx'),s('gy');E1=np.stack([-np.sin(lon),np.cos(lon),0*lon],2);N1=np.stack([-np.sin(lat)*np.cos(lon),-np.sin(lat)*np.sin(lon),np.cos(lat)],2)
    n=p-(E1*gx[...,None]-N1*gy[...,None])*.35*(1-w)[...,None];n/=np.linalg.norm(n,axis=2,keepdims=True)
    mu0=(p@S).astype(np.float32);nl=np.maximum(0,(n@S)+.03)*np.clip((mu0+.02)/.05,0,1);dv=np.maximum(0,-(d*p).sum(2))
    tw=lambda m,a,b:np.clip((m-a)/(b-a),0,1)**1.6
    sunc=np.stack([tw(mu0,-.045,.05),tw(mu0,-.030,.10),tw(mu0,-.02,.15)],2);sunc=sunc**.7   # 境目は赤い
    base=col*np.array((.95,1,1.08),np.float32)*1.15+.004;base=base*(1-w[...,None])+np.array((.006,.020,.052),np.float32)*w[...,None]
    cs=cv2.remap(_E['cb'],u_+5*0,v_,cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP);I=base*(nl[...,None]*sunc*3.0+np.array((.020,.026,.042),np.float32))*(1-.45*cs[...,None])
    hh=S-d;hh/=np.linalg.norm(hh,axis=2,keepdims=True);sp=np.maximum(0,(hh*p).sum(2))**420*w*(mu0>0);I+=sp[...,None]*sunc*.28
    cn=np.clip(mu0*.92+.06,0,1);cc=np.array((.92,.94,.97),np.float32)*(cn[...,None]*sunc*2.7+np.array((.022,.028,.044),np.float32));I=I*(1-cd[...,None])+cc*cd[...,None]
    # 大気: 見る向きに長いほど青く、昼夜の境目では橙から青へ
    day=np.clip((mu0+.11)/.26,0,1);at=(1-dv)**3.2*.85+.075;I=I*(1-at[...,None]*.55)+at[...,None]*np.array((.11,.27,.62),np.float32)*(day**1.5)[...,None]*1.25+(np.exp(-((mu0-.0)/.028)**2)*(.03+.30*(1-dv)**2))[...,None]*np.array((.75,.28,.10),np.float32)*.5
    I=np.where(hit[...,None],I,0);g=np.maximum(cl-1,0);pp=C.astype(np.float32)-d*b[...,None];pp/=np.linalg.norm(pp,axis=2,keepdims=True);m0=pp@S;lim=np.exp(-g/.0052)*np.clip((m0+.13)/.30,0,1)**1.3;edge=np.clip((cl-1)*fl/ds+.5,0,1);sk=lim[...,None]*(np.array((.16,.42,1.),np.float32)*1.4+np.exp(-((m0-.0)/.07)**2)[...,None]*np.array((.8,.30,.05),np.float32))
    I=I*(1-edge[...,None])+sk*edge[...,None]
    if 'st' not in _E:
        g_=np.random.default_rng(5);v=g_.normal(size=(5200,3));_E['st']=(v/np.linalg.norm(v,axis=1,keepdims=True),g_.random(5200)**9)
    V,b_=_E['st'];z=-(V@-f);z=V@f;ok=z>.2;X=W/2+(V[ok]@r)/z[ok]*fl;Y=H_/2-(V[ok]@up)/z[ok]*fl;k=(X>1)&(X<W-2)&(Y>1)&(Y<H_-2);L=np.zeros((H_,W),np.float32)
    for xx,yy,bb in zip(X[k],Y[k],b_[ok][k]):L[int(yy),int(xx)]+=.05+bb*1.6
    L=cv2.GaussianBlur(L,(0,0),.75*W/1344)*3;I+=(L*(cl>1.03)*(edge>=1))[...,None]*.55
    if 'ct' not in _E:   # 街の灯り: 小さな点の集まり
        g_=np.random.default_rng(9);P=[]
        for a,l_,b_ in CT:
            for i in range(int(150*b_)):rr=abs(g_.normal())*.16*b_**.6*(1 if g_.random()<.75 else 2.6);h=g_.random()*6.283;P.append((a+rr*math.sin(h),l_+rr*math.cos(h)*1.25,g_.random()**3*.9+.08))
        P=np.array(P);la_r,lo_r=np.radians(P[:,0]),np.radians(P[:,1]);_E['ct']=(np.stack([np.cos(la_r)*np.cos(lo_r),np.cos(la_r)*np.sin(lo_r),np.sin(la_r)],1),P[:,2])
    Q_,B_=_E['ct'];V_=Q_-C;z=V_@f;ok=((C-Q_)*Q_).sum(1)>0;X=W/2+(V_@r)/z*fl;Y=H_/2-(V_@up)/z*fl;k=np.clip((-.02-Q_@S)/.08,0,1)*B_*np.clip(1.2/z,0,2);ok&=(X>1)&(X<W-3)&(Y>1)&(Y<H_-3)&(k>0);X,Y,k=X[ok],Y[ok],k[ok];i_,j_=X.astype(int),Y.astype(int);u_f,v_f=X-i_,Y-j_;G_=np.zeros((H_,W),np.float32)
    for di,dj,w_ in((0,0,(1-u_f)*(1-v_f)),(1,0,u_f*(1-v_f)),(0,1,(1-u_f)*v_f),(1,1,u_f*v_f)):np.add.at(G_,(j_+dj,i_+di),(k*w_).astype(np.float32))
    q_s=max(W,H_)/1344;G_=cv2.GaussianBlur(G_,(0,0),.8*q_s)*2.6*q_s**2+cv2.GaussianBlur(G_,(0,0),5*q_s)*3.*q_s**2
    I+=G_[...,None]*np.array((1,.62,.28),np.float32)*(1-.8*cd[...,None])*.55
    o=film(I*exp*1.5)
    for (a,l_,tx,u0,side) in lab:
        q_=ll(a,l_)*1.001;v=q_-C;z=v@f;X,Y=W/2+(v@r)/z*fl,H_/2-(v@up)/z*fl;k=e_(min(1,max(0,(t-u0)/.6)))
        if k>0:o=pin(o,X,Y,tx,k,side,A)
    return o
from PIL import Image,ImageDraw,ImageFont
_fn=lambda s:ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',s)
def pin(I,X,Y,tx,k,side,A,col=(1,.86,.45)):   # 小さな光る点と名前
    H_,W=I.shape[:2];q=max(W,H_)/1920;y,x=np.mgrid[0:H_,0:W].astype(np.float32);d=np.hypot(x-X,y-Y)/q;g=np.exp(-(d/5)**2)*1.2+np.exp(-(d/16)**2)*.45;I=1-(1-I)*(1-np.clip(g,0,1)[...,None]*np.array(col,np.float32)*k)
    m=Image.new('L',(W,H_),0);dr=ImageDraw.Draw(m);f=_fn(int(34*q*(1.25 if A['v'] else 1)));an={'l':'rm','r':'lm','t':'mb','b':'mt'}[side];o={'l':(-20,0),'r':(20,0),'t':(0,-18),'b':(0,18)}[side];dr.multiline_text((X+o[0]*q,Y+o[1]*q),tx,font=f,fill=255,anchor=an if '\n' not in tx else an,spacing=4)
    a=np.asarray(m,np.float32)/255;s=np.clip(cv2.GaussianBlur(a,(0,0),5*q)*1.8,0,.75);I=I*(1-(s*k)[...,None]);return I+(1-I)*(a*k)[...,None]
CT=[(35.68,139.7,1.6),(35.45,139.6,1.),(35.6,140.1,.6),(35.9,139.6,.7),(35.18,136.9,1.1),(34.69,135.5,1.4),(35.0,135.76,.7),(34.4,132.45,.6),(33.6,130.4,.9),(43.06,141.35,.8),(38.27,140.87,.6),(37.9,139.0,.4),(36.56,136.65,.35),(34.98,138.38,.4),(34.7,137.7,.4),(31.6,130.55,.4),(32.8,130.7,.4),(26.2,127.7,.4),(36.65,138.2,.3),(36.4,139.1,.35),(39.7,141.15,.25),(40.8,140.7,.25),(41.8,140.7,.25),(37.55,127.0,1.5),(35.18,129.07,.9),(35.87,128.6,.6),(36.35,127.4,.5),(31.2,121.5,1.6),(39.9,116.4,1.5),(25.03,121.5,1.),(22.6,120.3,.6),(22.3,114.2,1.3),(23.1,113.3,1.2),(14.6,121.0,1.),(38.9,121.6,.6),(41.8,123.4,.7),(43.1,131.9,.4),(30.6,114.3,.8),(32.05,118.8,.8),(36.1,120.4,.6)]
# ---- 海の上の「本物の太陽」 ----
def ghost(I,u,t,A,c,t0=0.,at=None):   # 水平線の下に、本物の太陽の位置を示す（35分角 下）
    H_,W=I.shape[:2];R=land.look(c[0],c[1]);fl=c[2]/36*max(W,H_);el,a=GH(u);
    d=np.array(land.sdir(el-.585,az))@R;X,Y=W/2-d[0]/d[2]*fl,H_/2+d[1]/d[2]*fl;r=rad(.2666)*fl;k=e_(min(1,max(0,(t-t0)/1.3)));y,x=np.mgrid[0:H_,0:W].astype(np.float32);D_=np.hypot(x-X,y-Y)
    hz=H_/2+np.tan(rad(0))*0;q=max(W,H_)/1920;ring=np.exp(-((D_-r)/(2.2*q))**2)*.95+np.exp(-((D_-r)/(9*q))**2)*.35;disc=np.clip((r-D_)/(1.5*q)+.5,0,1)*(.34+.10*(1-(D_/r).clip(0,1)));w_=np.clip((np.arange(H_)[:,None]-HZ(c,H_,fl))/(2*q)+.5,0,1)*k;I=I*(1-w_[...,None])+w_[...,None]*(I.mean(2,keepdims=True)*.35*np.array((.55,.80,1.05),np.float32)+np.array((.012,.03,.05),np.float32));I=I+(np.array((1,.62,.24),np.float32)-I)*(np.clip((r-D_)/(1.5*q)+.5,0,1)*.80*k)[...,None]
    I=I+(1-I)*0;I=np.clip(I,0,1);I=pin(I,X+r*.72,Y+r*.72,'本物の太陽',k*.999,'r',A,(0,0,0))if k>.01 else I
    return np.clip(I+ring[...,None]*np.array((1,.80,.46),np.float32)*k*.8,0,1)
HZ=lambda c,H_,fl:H_/2+math.tan(math.asin((c[1][2]-c[0][2]))+math.sqrt(2*c[0][2]/7.43e6))*fl
GH=lambda u:(li(.02,.27,u),0)
DUR=json.load(open(D+'/dur.json')) if os.path.exists(D+'/dur.json') else {}
def flash(T0,hold,gw):   # 緑の光: 水平線に太陽の先が出る一瞬だけ緑、そのあと ふつうの太陽
    def ov(I,u,t,A,c):
        H_,W=I.shape[:2];fl=c[2]/36*max(W,H_);q=max(W,H_)/1920;y0=HZ(c,H_,fl);r=rad(.2666)*fl;f=.84;s=t-T0
        if s<=0:return I
        a=min(1,s/.25);b=max(0,s-hold);h=(.0035+.0085*min(1,s/hold)+gw*b)*rad(1)*fl;g=1-e_(min(1,b/.9))
        y,x=np.mgrid[0:H_,0:W].astype(np.float32);cy=y0-h+r*f;d=np.hypot(x-W/2,(y-cy)/f)-r;sky_=np.clip(y0-y+.5,0,1);m=np.clip(.5-d,0,1)*sky_
        top=np.clip((d+3.2*q)/(3.2*q),0,1)*m   # 上のふちの緑
        col=np.array((.62,1.,.66),np.float32)*g+np.array((1.,.93,.74),np.float32)*(1-g);I=I*(1-(m*a)[...,None])+(m*a)[...,None]*col
        I=I*(1-(top*a*.75)[...,None])+(top*a*.75)[...,None]*np.array((.30,1.,.45),np.float32)
        w=math.sqrt(max(1e-6,2*r*h/f));G=np.exp(-((x-W/2)/(w*1.15))**2-((y-(y0-h*.5))/(h+5*q))**2)*sky_*.55+np.exp(-np.hypot((x-W/2)/(w*2.6),(y-y0)/(26*q+h*2.5))**1.3)*.32;hc=np.array((.10,.95,.38),np.float32)*g+np.array((1.,.72,.34),np.float32)*(1-g)
        return 1-(1-np.clip(I,0,1))*(1-np.clip(G*a,0,1)[...,None]*hc)
    return ov
def rim(e0,e1):   # 太陽のふち: 上は緑、下は赤（光が色ごとに分かれて曲がる）
    def ov(I,u,t,A,c):
        H_,W=I.shape[:2];R=land.look(c[0],c[1]);fl=c[2]/36*max(W,H_);d=np.array(land.sdir(li(e0,e1,u),az))@R;X,Y=W/2-d[0]/d[2]*fl,H_/2+d[1]/d[2]*fl;r=rad(.2666)*fl;y,x=np.mgrid[0:H_,0:W].astype(np.float32);k=np.hypot(x-X,(y-Y)/.82);n=(Y-y)/(r*.82);w=r*.055
        for s_,col in((1,(.20,.95,.42)),(-1,(1.,.22,.10))):m=(np.exp(-((k-r)/w)**2)*np.clip(n*s_,0,1)**1.2*.62)[...,None];I=I*(1-m)+m*np.array(col,np.float32)
        g=(np.exp(-np.maximum(k-r,0)/(r*.45))*.20*(k>r))[...,None];return 1-(1-np.clip(I,0,1))*(1-g*np.array((1.,.75,.40),np.float32))
    return ov
SH=dict(
 # はじまり
 a1=(15,S((0,0,3.0),(0,0,3.0),210,235,(118,.75),(118,.62),el=(-.27,.12),exp=.15,warm=1.07,sat=1.12,dk=70,U=5,amp=.8,v=dict(la=150,lb=165,da=(118,1.0)))),
 a3=(15,S((0,0,2.2),(6,0,2.0),38,42,(118,2.6),(118,2.2),el=(.12,.42),exp=.24,warm=1.05,sat=1.1,U=6.5,amp=.9)),
 a4=(4,F(((26,-17,3.1),O),((21,-19,2.9),O),42,46,el=(.6,.9),exp=.40,sk=1.3,sea=1,zt=1.75,amp=.38,snl=1.8,ts=4)),
 # 日の出のおそい時期
 b1=(4,F(((-19,9,3.0),(0,0,2.7)),((-17,10.5,3.0),(0,0,2.75)),40,44,el=(-5.,-4.2),sun=-4,exp=(8,6.5),sea=1,zt=1.7,snl=1.8,ts=5,dk=0,sat=.7,warm=.95)),
 b4=(15,S((0,0,4),(0,0,4),30,34,(118,3.4),(118,2.8),el=(-3.2,-2.4),sunel=-3,exp=(3,2.1),U=5,sat=.85,nodisc=True)),
 # 地球
 c1=(12,lambda u,t,A:earth(u,t,A,(18,24),(163,151),(3.4,2.65),(46,50),ut=(18.6,20.3),exp=1.15)),
 c2=(12,lambda u,t,A:earth(u,t,A,(25,27.5),(150,146),(1.95,1.80),(50,50),ut=(20.28,20.62),exp=1.3,lab=((24.29,153.98,'南鳥島 5:27',1.6,'r'),))),
 c3=(12,lambda u,t,A:earth(u,t,A,(36.5,38.6),(147,145),(1.80,1.68),(50,50),ut=(21.45,21.78),exp=1.35,lab=((43.38,145.82,'納沙布岬 6:49',DUR.get('c3a',3.),'r'),(35.71,140.87,'犬吠埼 6:46',DUR.get('c3b',7.),'r')))),
 c5=(12,lambda u,t,A:earth(u,t,A,(38,34),(144.5,148),(1.70,2.15),(50,50),ut=(21.55,22.3),exp=1.3)),
 # 地球の影
 d1=(6,None),
 d2=(4,F(((23.0,-12.6,2.35),(0,0,3.9)),((21.8,-12.1,2.35),(0,0,4.0)),36,38,el=(-2.6,-1.9),sun=-2.4,exp=(6.2,4.2),alt=0,sat=.92,warm=1.05,snl=1.75,sea=1,zt=1.55,amp=.33,ts=3,haze=.014,dk=0,v=dict(la=26,lb=28,a=((23.0,-12.6,2.35),(0,0,5.6)),b=((21.8,-12.1,2.35),(0,0,5.6))))),
 d4=(4,F(((15.5,-6.8,2.4),(-2,1.5,3.95)),((15.0,-7.2,2.4),(-2,1.5,4.0)),30,32,el=(-2.0,-1.3),sun=-2.1,exp=(4.2,2.9),alt=0,sat=.92,warm=1.05,snl=1.75,sea=1,zt=1.55,amp=.33,ts=3,dk=0)),
 d5=(4,F(((23.0,-12.6,2.35),(0,0,3.6)),((22.6,-13.0,2.4),(0,0,3.6)),66,72,el=(-1.7,-.8),sun=-1.9,exp=(3.6,2.1),alt=0,sat=.92,warm=1.05,snl=1.75,sea=1,zt=1.55,amp=.33,ts=3,haze=.012,dk=0,v=dict(la=46,lb=50,a=((23.0,-12.6,2.35),(0,0,4.6)),b=((22.6,-13.0,2.4),(0,0,4.6))))),
 # 山頂が先
 e1=(4,F(((13.5,-9.5,2.9),(0,0,3.0)),((12.9,-10.2,2.9),(0,0,3.05)),58,64,el=(-1.9,-1.2),sun=(-1.72,-1.25),exp=(3.0,1.9),sce=.1,sk=(.75,1.3),sea=1,zt=1.95,snl=1.8,ts=4,dk=0,v=dict(la=50,lb=54))),
 e4=(4,F(((-.75,.55,3.93),aim((-.75,.55,3.93),118,-1.2)),((-.68,.52,3.95),aim((-.68,.52,3.95),118,-1.0)),34,38,el=(-.4,.1),sun=(-1.50,-1.05),exp=(.50,.34),sce=(.05,.4),sea=1,zt=1.6,amp=.32,ts=5,dk=26)),
 # 紅富士
 f1=(4,F(((11,-7,2.2),(0,0,2.85)),((10.4,-7.8,2.25),(0,0,2.8)),62,66,el=(-.2,.5),sun=(-1.1,.35),exp=(.46,.25),sce=(.0,.16),snl=1.65,sat=1.1,sea=1,zt=1.95,ts=4,sk=(3.4,4.6),v=dict(la=52,lb=55))),
 f2=(4,F(((6.2,-5.6,3.0),(-.1,.1,3.1)),((5.7,-6.1,3.05),(0,.1,3.1)),60,60,el=.2,sun=.4,sce=.14,exp=.27,snl=1.65,sat=1.1,sea=1,zt=1.95,ts=4,sk=4.6,v=dict(la=60,lb=60))),
 f3=(4,F(((3.4,-4.4,3.5),(0,.05,3.35)),((3.9,-4.0,3.5),(0,.05,3.35)),50,55,el=.3,sun=.6,sce=.2,exp=.24,snl=1.65,sat=1.1,sea=1,zt=1.95,ts=4,sk=4.4)),
 # 影富士
 g1=(4,F(((.55,-.35,4.12),aim((.55,-.35,4.12),298,-6.0)),((.40,-.25,4.12),aim((.40,-.25,4.12),298,-5.0)),25,27,el=.9,sun=(.75,1.05),exp=.34,sea=1.2,zt=1.95,zb=1.2,amp=.20,ts=4,sk=1.5,v=dict(la=24,lb=26))),
 g2=(4,F(((2.4,-1.4,4.7),aim((2.4,-1.4,4.7),298,-6.5)),((2.0,-1.2,4.7),aim((2.0,-1.2,4.7),298,-6.0)),34,38,el=1.0,sun=(1.1,1.35),exp=.33,sea=1.2,zt=1.95,zb=1.2,amp=.20,ts=4,sk=1.5,v=dict(la=30,lb=33))),
 g0=(4,F(((3.4,-2.2,4.5),aim((3.4,-2.2,4.5),298,-7.5)),((1.3,-.8,4.35),aim((1.3,-.8,4.35),298,-6.8)),30,30,el=.8,sun=(.7,.9),exp=.34,sea=1.2,zt=1.95,zb=1.2,amp=.20,ts=4,sk=1.5)),
 # 笠雲
 h3=(6,F(((3.5,-13.5,2.2),(0,0,3.3)),((2.6,-13.7,2.2),(0,0,3.3)),58,62,el=4,exp=.19,snl=1.8,cap=1,capr=2.6,caph=.42,capz=4.12,ts=26,t0=300,sk=1.1)),
 h1=(6,F(((13,-12,1.7),(0,0,3.05)),((12.2,-12.8,1.75),(0,0,3.05)),50,53,el=3,exp=.215,snl=1.85,cap=1,capr=2.7,caph=.40,capz=4.12,ts=16,fogd=.35,fogz=.9,sk=1.1,v=dict(la=42,lb=45))),
 h2=(6,F(((6.5,-5.2,2.6),(0,0,3.75)),((6.2,-5.6,2.6),(0,0,3.75)),44,47,el=3,exp=.215,snl=1.85,cap=1,capr=2.7,caph=.40,capz=4.12,ts=16,sk=1.1)),
 # 湖
 i1=(6,F(((-13.35,12.05,.9032),(0,0,1.75)),((-13.25,11.95,.9032),(0,0,1.8)),36,39,el=6,az=132,exp=.16,snl=1.8,alt=0,gr=.03,fogd=.22,fogz=.98,haze=.009,v=dict(la=30,lb=33,a=((-13.35,12.05,.9032),(0,0,2.1)),b=((-13.25,11.95,.9032),(0,0,2.1))))),
 i2=(4,F(((-17.3,16.8,3.0),(-4.5,10.4,.75)),((-16.6,16.9,2.9),(-4.3,10.4,.8)),23,24,el=16,az=232,exp=0.134,snl=1.6,gr=.03,haze=.010)),
 i3=(4,F(((8.5,3.5,2.6),(-1,-.5,2.2)),((8.0,4.4,2.6),(-1,-.5,2.25)),34,35,el=(-1.2,-.8),sun=-1.5,sce=.0,sk=.4,exp=(1.5,1.2),snl=1.7,sat=.9,dk=0,sea=1,zt=1.6,ts=6)),
 i4=(4,F(((-14.8,16.2,2.45),(-3.5,11.0,.75)),((-13.6,16.3,2.35),(-3.2,11.0,.8)),30,32,el=16,az=232,exp=0.147,snl=1.6,gr=.03,haze=.010)),
 # 海
 k1=(15,S((0,0,2.4),(5,0,2.4),48,52,(118,1.6),(118,1.4),el=(.6,.8),exp=.13,sat=1.15,U=3.5,amp=.6,smoke=.22,smh=4.6)),
 k2=(15,S((0,0,5),(8,0,5),85,90,(126,.5),(124,.5),el=(1.0,1.2),exp=.095,sat=1.15,U=3.5,amp=.6,smoke=.16,smh=6)),
 l1=(15,S((0,0,2.0),(0,0,2.6),30,32,(118,-1.),(118,-1.5),el=(1.6,1.9),exp=.105,sat=1.15,U=5,v=dict(la=28,lb=30,da=(118,-6)))),
 l2=(15,S((0,0,2.2),(30,16,2.2),35,35,(120,-2),(120,-2),el=2.2,exp=.09,sat=1.15,U=5)),
 l3=(15,S((0,0,.9),(1.2,0,.8),55,60,(118,-3.),(118,-2.6),el=2.4,exp=.075,sat=1.15,U=4.5)),
 l5=(15,S((0,0,26),(46,26,26),34,34,(119,-7),(117,-7),el=3.2,exp=.07,sat=1.15,U=6.5)),
 m1=(15,S((0,0,6),(0,0,6),620,680,(118,.14),(118,.14),el=(-.31,-.17),exp=.12,sat=1.1,U=5,amp=.7,sep=(-.016,.0,.012),flat=.84,dk=60,v=dict(la=430,lb=470))),
 m5=(15,S((0,0,6),(0,0,6),620,640,(118,.14),(118,.14),el=(-.33,-.27),exp=(.125,.135),sat=1.1,U=5,amp=.7,nodisc=True,ov=flash(5.2,2.,.02))),
 m6=(15,S((0,0,6),(0,0,6),1150,1200,(118,.09),(118,.09),el=(-.31,-.26),exp=.13,sat=1.1,U=5,amp=.7,nodisc=True,t0=9,ov=flash(1.7,2.2,.018))),
 m4=(15,S((0,0,6),(0,0,6),520,560,(118,.33),(118,.33),el=(.27,.33),exp=.075,sat=1.1,U=5,amp=.7,flat=.82,dk=60,ov=rim(.27,.33))),
 o1=(15,S((0,0,3.0),(0,0,3.0),330,350,(118,.12),(118,.10),el=(-.25,.0),exp=.14,sat=1.1,U=5,amp=.8,flat=.85,dk=70)),
 o3=(15,S((0,0,3.0),(0,0,3.0),350,350,(118,.0),(118,.0),el=(.02,.27),exp=.12,sat=1.1,U=5,amp=.8,flat=.85,dk=60,ov=ghost,v=dict(la=270,lb=270))),
 o4=(15,S((0,0,2.4),(0,4,2.3),60,64,(118,1.6),(118,1.5),el=(.25,.55),exp=.15,sat=1.1,U=6,amp=.9)),
 o6=(4,F(((21,-19,3.4),(0,0,2.6)),((24,-15,3.5),(0,0,2.6)),40,40,el=(2.6,3.4),exp=.20,sea=1,zt=1.5,snl=1.85,ts=5)),
 o7=(15,S((0,0,2.6),(0,0,3.4),40,34,(118,2.2),(118,3.4),el=(1.6,2.2),exp=.105,sat=1.15,U=5.5)),
)
def d1(u,t,A):   # 東の朝焼けから、くるりと西の空へ
    w=e_(min(1,max(0,(u-.22)/.56)));a=li(118,298,w);p=(23.0,-12.6,2.35);return fuji((p,aim(p,a,5.5),27 if not A['v'] else 24),el=li(-3.0,-2.5,u),sun=-2.6,exp=li(2.0,5.6,w),alt=0,sat=.92,warm=1.05,snl=1.75,sea=1,zt=1.55,amp=.33,t=t*3,haze=.014,dk=0,W=A['W'],H=A['H'],spp=A['spp'],seed=int(u*9999))
SH['d1']=(8,d1)
if __name__=='__main__':
    a=sys.argv;T='-t' in a;V='-v' in a;os.makedirs(D+'/t',exist_ok=True)
    N=list(SH) if a[1]=='all' else a[1].split(',')
    for n in N:
        r,f=SH[n];W,H_=((640,360) if T else (1344,756));W,H_=(H_,W) if V else (W,H_);x=n+('v' if V else '');dur=DUR.get(x,10.)
        if T:
            for u in ([float(q) for q in a[a.index('-u')+1].split(',')] if '-u' in a else (.1,.9)):
                t0=time.time();I=f(u,u*dur,dict(W=W,H=H_,spp=2,v=V));cv2.imwrite(f'{D}/t/{x}_{int(u*100):02d}.jpg',(np.clip(I,0,1)*255).astype('uint8')[...,::-1],[1,93]);print(x,u,round(time.time()-t0,1),flush=True)
            continue
        d=f'{D}/key/{x}';os.makedirs(d,exist_ok=True);nk=max(8,int(dur*r)+1);j=dict(nk=nk,anim=True,dur=dur);json.dump(j,open(d+'/cam.json','w'));t1=time.time()
        if n[0] in 'aklmo' and r==15:open(d+'/.nosave','w').close()   # 海はすぐ作り直せるので保存しない
        for k in range(nk):
            g=f'{d}/{k:04d}.jpg'
            if os.path.exists(g):continue
            u=k/(nk-1);I=f(u,u*dur,dict(W=W,H=H_,spp=int(os.environ.get('SPP','3')),v=V));cv2.imwrite(g+'.t.jpg',(np.clip(I,0,1)*255+.5).astype('uint8')[...,::-1],[1,96]);os.rename(g+'.t.jpg',g)
            if k in(0,3) or k%40==0:print(x,k,nk,round((time.time()-t1)/(k+1),1),flush=True)
