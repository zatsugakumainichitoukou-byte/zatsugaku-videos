# 計算だけで描く場面（山・宇宙から見た地球と砂ぼこり）。python3 shots.py 名前,.. [-t] [-v]
import os,sys,math,json,time,importlib.util,numpy as np,cv2
D=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[D,D+'/../../pipeline/photo']
_s=importlib.util.spec_from_file_location('s0',D+'/../20270101/shots.py');S0=importlib.util.module_from_spec(_s);_s.loader.exec_module(S0)
import land;from land import fuji,aim,film,rad
e_,li,lv=S0.e_,S0.li,S0.lv
# 砂ぼこりの帯（ボデレ低地 → 西アフリカの海岸 → 大西洋 → アマゾン）
WAY=[(17,17.5),(18,8),(18.5,0),(18.5,-9),(17.5,-18),(15.5,-27),(12.5,-36),(8.5,-45),(4,-53),(-1,-60)]
_N={}
def dust(lat,lon,t):   # 緯度経度（ラジアン）→ 濃さ
    la,lo=np.degrees(lat),np.degrees(lon);W=np.array(WAY,float)
    if 'n' not in _N:
        r=np.random.default_rng(4);_N['n']=[cv2.GaussianBlur(np.tile(r.normal(size=(256,256)).astype(np.float32),(3,3)),(0,0),1.2)[240:528,240:528]*3 for _ in range(2)]
    def ns(f,sx,sy,k):return cv2.remap(_N['n'][k],((lo*f+sx)%256+8).astype(np.float32),((la*f*1.7+sy)%256+8).astype(np.float32),cv2.INTER_CUBIC)
    wa=ns(.45,-t*.12,3,0)*1.1+ns(1.3,-t*.25,9,1)*.35;c=np.interp(-lo,-W[:,1],W[:,0]);c=cv2.GaussianBlur(c.astype(np.float32),(0,0),la.shape[0]/40);wd=np.interp(-lo,[-18,-5,10,25,45,60],[2.0,3.6,4.6,5.0,5.4,6.2]);u=(la+wa-c)/wd
    def st_(f,g,sx,k):return cv2.remap(_N['n'][k],(((lo+.35*la)*f+sx)%256+8).astype(np.float32),(((la+wa*.6)*g)%256+8).astype(np.float32),cv2.INTER_CUBIC)
    st=st_(.5,3.,t*.15,0)*.40+st_(1.1,7.,t*.3,1)*.26+st_(2.6,15.,t*.5,0)*.16+st_(7.,26.,t*.9,1)*.10;f=np.exp(-np.abs(u)**2.3*1.0)*(1+.85*st)*np.clip((18-lo)/6,0,1)*np.clip((lo+66)/16,0,1)*np.interp(-lo,[-17,0,20,45,60],[1.05,.95,.85,.60,.38]);return np.clip(f,0,1.15)
def earth(u,t,A,la,lo,dist,mm,ut=14.3,lab=(),exp=1.,dk=1.):
    W,H_=A['W'],A['H'];E=S0._E
    if not E:
        P=os.path.expanduser('~/photo_as/earth/');r=lambda f,c=1:cv2.imread(P+f,c);E['c']=(r('2_no_clouds_4k.jpg')[...,::-1].astype(np.float32)/255)**2.2;E['w']=r('water_4k.png',0).astype(np.float32)/255;c=cv2.imread(P+'fair_clouds_4k.png',-1);E['cl']=(c[...,3] if c.shape[2]==4 else c[...,0]).astype(np.float32)/255;b=r('elev_bump_4k.jpg',0).astype(np.float32)/255;E['gx']=cv2.Sobel(b,cv2.CV_32F,1,0);E['gy']=cv2.Sobel(b,cv2.CV_32F,0,1);E['cb']=cv2.GaussianBlur(E['cl'],(0,0),1.2)
    e=e_(u);la_,lo_,ds,m=li(*la,e),li(*lo,e),li(*dist,e),li(*mm,e);ll=lambda a,o:np.array((math.cos(rad(a))*math.cos(rad(o)),math.cos(rad(a))*math.sin(rad(o)),math.sin(rad(a))))
    C=ll(la_,lo_)*ds;f=-C/np.linalg.norm(C);r=np.cross(f,(0,0,1));r/=np.linalg.norm(r);up=np.cross(r,f);fl=m/36*max(W,H_);S=ll(-14.,-(ut-12)*15)
    y,x=np.mgrid[0:H_,0:W].astype(np.float32);d=((x+.5-W/2)/fl)[...,None]*r.astype(np.float32)-((y+.5-H_/2)/fl)[...,None]*up.astype(np.float32)+f.astype(np.float32);d/=np.linalg.norm(d,axis=2,keepdims=True)
    b=d@C.astype(np.float32);q=b*b-(float(C@C)-1);hit=q>0;t_=-b-np.sqrt(np.maximum(q,0));p=C.astype(np.float32)+d*t_[...,None];cl=np.maximum(0,float(C@C)-b*b)**.5
    lat=np.arcsin(np.clip(p[...,2],-1,1));lon=np.arctan2(p[...,1],p[...,0]);u_=((lon/math.pi+1)*2048-.5).astype(np.float32);v_=((.5-lat/math.pi)*2048-.5).astype(np.float32);s=lambda k,dx=0:cv2.remap(E[k],u_+dx,v_,cv2.INTER_CUBIC,borderMode=cv2.BORDER_WRAP)
    col=s('c');l_=col.mean(2,keepdims=True);col=np.clip(l_+(col-l_)*1.25,0,1)**1.35;gr=np.clip((col[...,1]-np.maximum(col[...,0],col[...,2]*1.05))/np.maximum(col[...,1],.02)*3,0,1)[...,None];col=col*(1-gr)+gr*(col*np.array((.42,.40,.30),np.float32)+.004);w=s('w');du=dust(lat,lon,t)*dk;cd=np.clip(s('cl')*1.25-.06,0,1)*np.clip(1-du*.9,0,1);gx,gy=s('gx'),s('gy');E1=np.stack([-np.sin(lon),np.cos(lon),0*lon],2);N1=np.stack([-np.sin(lat)*np.cos(lon),-np.sin(lat)*np.sin(lon),np.cos(lat)],2);n=p-(E1*gx[...,None]-N1*gy[...,None])*.35*(1-w)[...,None];n/=np.linalg.norm(n,axis=2,keepdims=True)
    mu0=(p@S).astype(np.float32);nl=np.maximum(0,(n@S)+.03)*np.clip((mu0+.02)/.05,0,1);dv=np.maximum(0,-(d*p).sum(2));tw=lambda m,a,b:np.clip((m-a)/(b-a),0,1)**1.6;sunc=np.stack([tw(mu0,-.045,.05),tw(mu0,-.030,.10),tw(mu0,-.02,.15)],2)**.7
    base=col*np.array((.97,1,1.05),np.float32)*1.15+.004;base=base*(1-w[...,None])+np.array((.006,.020,.052),np.float32)*w[...,None];cs=cv2.remap(E['cb'],u_,v_,cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP);I=base*(nl[...,None]*sunc*3.0+np.array((.020,.026,.042),np.float32))*(1-.45*cs[...,None])
    hh=S-d;hh/=np.linalg.norm(hh,axis=2,keepdims=True);I+=(np.maximum(0,(hh*p).sum(2))**180*w*(mu0>0))[...,None]*sunc*.10
    cn=np.clip(mu0*.92+.06,0,1);dc=np.array((.66,.49,.30),np.float32)*(cn[...,None]*sunc*2.3+.02);da=(1-np.exp(-du*1.7))[...,None]*.84;I=I*(1-da)+dc*da
    cc=np.array((.92,.94,.97),np.float32)*(cn[...,None]*sunc*2.7+np.array((.022,.028,.044),np.float32));I=I*(1-cd[...,None])+cc*cd[...,None]
    day=np.clip((mu0+.11)/.26,0,1);at=(1-dv)**3.2*.85+.06;I=I*(1-at[...,None]*.55)+at[...,None]*np.array((.11,.27,.62),np.float32)*(day**1.5)[...,None]*1.25
    I=np.where(hit[...,None],I,0);g=np.maximum(cl-1,0);pp=C.astype(np.float32)-d*b[...,None];pp/=np.linalg.norm(pp,axis=2,keepdims=True);m0=pp@S;lim=np.exp(-g/.0052)*np.clip((m0+.13)/.30,0,1)**1.3;edge=np.clip((cl-1)*fl/ds+.5,0,1);I=I*(1-edge[...,None])+lim[...,None]*np.array((.16,.42,1.),np.float32)*1.4*edge[...,None]
    g_=np.random.default_rng(5);V=g_.normal(size=(5200,3));V/=np.linalg.norm(V,axis=1,keepdims=True);b_=g_.random(5200)**9;z=V@f;ok=z>.2;X=W/2+(V[ok]@r)/z[ok]*fl;Y=H_/2-(V[ok]@up)/z[ok]*fl;k=(X>1)&(X<W-2)&(Y>1)&(Y<H_-2);L=np.zeros((H_,W),np.float32)
    for xx,yy,bb in zip(X[k],Y[k],b_[ok][k]):L[int(yy),int(xx)]+=.05+bb*1.6
    I+=(cv2.GaussianBlur(L,(0,0),.75*W/1344)*3*(cl>1.03)*(edge>=1))[...,None]*.55;o=film(I*exp*.95)
    for (a,l_,tx,u0,side) in lab:
        q_=ll(a,l_)*1.001;v=q_-C;z=v@f;X,Y=W/2+(v@r)/z*fl,H_/2-(v@up)/z*fl;k=e_(min(1,max(0,(t-u0)/.6)))
        if k>0:o=S0.pin(o,X,Y,tx,k,side,A)
    return o
F=S0.F
SH=dict(
 d1=(5,F(((11,-19,3.15),(0.2,-8.5,2.55)),((10.1,-19.7,3.18),(0.2,-8.5,2.55)),60,65,el=(5,5.3),exp=.27,snl=1.9,az=150,alt=3700,sk=1.2,haze=.03,rock=1.3,sea=1,zt=2.1,amp=.3,ts=5)),   # 北岳と雲海。標高は dem.py の中心を 35.7581,138.2367 にして取る
 h1=(12,lambda u,t,A:earth(u,t,A,(17,16),(6,-12),(2.75,2.25),(46,46),lab=((20.5,7,'サハラ砂漠',2.2,'t'),))),
 h2=(12,lambda u,t,A:earth(u,t+12,A,(13.5,9),(-16,-38),(1.85,1.95),(42,42))),
 h3=(12,lambda u,t,A:earth(u,t+24,A,(6,1),(-40,-54),(2.3,1.9),(44,44),ut=15.2,lab=((-4,-61,'アマゾン',2.0,'b'),))),
)
DUR=json.load(open(D+'/dur.json')) if os.path.exists(D+'/dur.json') else {}
if __name__=='__main__':
    a=sys.argv;T='-t' in a;V='-v' in a;os.makedirs(D+'/t',exist_ok=True)
    for n in a[1].split(','):
        r,f=SH[n];W,H_=((640,360) if T else (1344,756));W,H_=(H_,W) if V else (W,H_);x=n+('v' if V else '');dur=DUR.get(x,10.)
        if T:
            for u in ([float(q) for q in a[a.index('-u')+1].split(',')] if '-u' in a else (.1,.9)):
                t0=time.time();I=f(u,u*dur,dict(W=W,H=H_,spp=2,v=V));cv2.imwrite(f'{D}/t/{x}_{int(u*100):02d}.jpg',(np.clip(I,0,1)*255).astype('uint8')[...,::-1],[1,93]);print('T',x,u,round(time.time()-t0,1),flush=True)
            continue
        d=f'{D}/key/{x}';os.makedirs(d,exist_ok=True);nk=max(8,int(dur*r)+1);json.dump(dict(nk=nk,anim=True,dur=dur),open(d+'/cam.json','w'));t1=time.time()
        for k in range(nk):
            g=f'{d}/{k:04d}.jpg'
            if os.path.exists(g):continue
            u=k/(nk-1);I=f(u,u*dur,dict(W=W,H=H_,spp=int(os.environ.get('SPP','3')),v=V));cv2.imwrite(g+'.t.jpg',(np.clip(I,0,1)*255+.5).astype('uint8')[...,::-1],[1,96]);os.rename(g+'.t.jpg',g)
            if k in(0,3) or k%40==0:print(x,k,nk,round((time.time()-t1)/(k+1),1),flush=True)
