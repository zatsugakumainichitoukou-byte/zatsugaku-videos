"""本物の星の位置・明るさ・色で夜空を描く（comp.py と mz.py から使う）。
素材: ~/photo_as/sky/stars.npy（星表。stars.py setup が作る）と milkyway_2020_4k.exr（NASA SVS 4851・公有）
方向は 東=x 北=y 上=z の地平座標。az=場面の +y が向く方角（北0 東90 南180）。lst=地方恒星時（度）"""
import os,sys,json,math
os.environ['OPENCV_IO_ENABLE_OPENEXR']='1'
import numpy as np,cv2
A=os.path.expanduser(os.environ.get('PHOTO_ASSETS','~/photo_as')).rstrip('/')+'/sky/'
def lst(y,m,d,hjst,lon=139.7):
    a=(14-m)//12;yy=y+4800-a;mm=m+12*a-3;jd=d+(153*mm+2)//5+365*yy+yy//4-yy//100+yy//400-32045-.5+(hjst-9)/24;return (280.46061837+360.98564736629*(jd-2451545)+lon)%360
def setup():
    import urllib.request,tarfile,io
    os.makedirs(A,exist_ok=True)
    if not os.path.exists(A+'stars.npy'):
        b=urllib.request.urlopen('https://registry.npmjs.org/d3-celestial/-/d3-celestial-0.7.35.tgz',timeout=300).read();t=tarfile.open(fileobj=io.BytesIO(b));q=json.load(t.extractfile('package/data/stars.14.json'))['features']
        def f(x):
            try:return float(x)
            except:return .6
        np.save(A+'stars.npy',np.array([[*s['geometry']['coordinates'],s['properties']['mag'],f(s['properties']['bv'])] for s in q],np.float32))
    B='https://svs.gsfc.nasa.gov/vis/a000000/a004800/a004851/milkyway_2020_4k.exr'
    if not os.path.exists(A+'milkyway_2020_4k.exr'):urllib.request.urlretrieve(B,A+'milkyway_2020_4k.exr')
    if not os.path.exists(A+'mw.npy'):
        import OpenEXR;C=OpenEXR.File(A+'milkyway_2020_4k.exr').channels();I=C['RGB'].pixels if 'RGB' in C else C['RGBA'].pixels if 'RGBA' in C else np.stack([C[k].pixels for k in 'RGB'],-1);I=cv2.GaussianBlur(np.asarray(I[:,:,:3],np.float32),(0,0),1.6);I=np.minimum(I,np.percentile(I,99.95));print('天の川',I.mean(),I.max());np.save(A+'mw.npy',(I/I.max()).astype(np.float16))
def bvrgb(bv):
    t=4600*(1/(.92*np.clip(bv,-.35,2)+1.7)+1/(.92*np.clip(bv,-.35,2)+.62));x=t/100
    r=np.where(x<=66,255,329.7*np.maximum(x-60,1e-3)**-.1332);g=np.where(x<=66,99.47*np.log(x)-161.12,288.12*np.maximum(x-60,1e-3)**-.0755);b=np.where(x>=66,255,np.where(x<=19,0,138.52*np.log(np.maximum(x-10,1e-3))-305.04))
    c=np.clip(np.stack([r,g,b],-1)/255,0,1);return (c/c.max(-1,keepdims=True))**2.1
def eq2hz(la,ls,az):
    """赤道座標→場面座標 の回転"""
    la,ls=math.radians(la),math.radians(ls)  # H=lst-ra
    # 赤道(x=ra0,y=ra90,z=北極)→ 南x' 西.. を経て ENU
    R=np.array([[-math.sin(ls),math.cos(ls),0],[-math.sin(la)*math.cos(ls),-math.sin(la)*math.sin(ls),math.cos(la)],[math.cos(la)*math.cos(ls),math.cos(la)*math.sin(ls),math.sin(la)]])
    a=math.radians(az);Q=np.array([[math.cos(a),-math.sin(a),0],[math.sin(a),math.cos(a),0],[0,0,1]]);return Q@R
class Sky:
    def __init__(s,az=150,ls=None,lat=36,mw=1.,gain=1.,mlim=6.6,ext=.35,size=1.,tw=.25,flat=False,only=None):
        q=np.load(A+'stars.npy');s.R=eq2hz(lat,lst(2026,12,30,21) if ls is None else ls,az)
        if only:q=q[only(q)]
        ra,de=np.radians(q[:,0]),np.radians(q[:,1]);e=np.stack([np.cos(de)*np.cos(ra),np.cos(de)*np.sin(ra),np.sin(de)],1);s.v=(e@s.R.T).astype(np.float32);s.m=q[:,2];s.c=bvrgb(q[:,3]).astype(np.float32);s.mw,s.gain,s.mlim,s.ext,s.size,s.tw,s.flat=mw,gain,mlim,ext,size,tw,flat;s.img=None;s.ph=np.random.default_rng(5).uniform(0,6.28,(len(q),4)).astype(np.float32)
    def dir2hz(s,az,alt):pass
    def mwmap(s):
        if s.img is None:
            s.img=np.load(A+'mw.npy').astype(np.float32)
        return s.img
    def render(s,M,lens,W,H,t=0,dense=0,mlim=None):
        """M=カメラ行列(3x3以上。列=右,上,後ろ)。返り値=加える光(0..約1.3)"""
        f=lens/36*max(W,H);R=np.asarray(M,np.float64)[:3,:3];p=s.v@R;ok=p[:,2]<-.05;L=s.mlim if mlim is None else mlim
        x=np.where(ok,W/2+f*p[:,0]/-np.minimum(p[:,2],-.05),-99);y=np.where(ok,H/2-f*p[:,1]/-np.minimum(p[:,2],-.05),-99)
        zoom=2.5*math.log10(max(1,lens/28))*1.1  # 望遠ほど暗い星まで
        k=ok&(x>-40)&(x<W+40)&(y>-40)&(y<H+40)&(s.m<L+zoom);x,y,m,c,v,ph=x[k],y[k],s.m[k],s.c[k],s.v[k],s.ph[k];alt=np.maximum(v[:,2],.02)
        if not s.flat:m=m+s.ext*(np.minimum(1/alt,8)-1)*.6;c=c*np.stack([np.ones_like(alt),1-.04*np.minimum(1/alt-1,5),1-.09*np.minimum(1/alt-1,5)],1)
        fl=10**(-.4*(m-(L+zoom)))   # 限界等級で1
        if s.tw:
            A_=s.tw*(.5+.5*np.minimum(1/alt,3));q=(np.sin(t*9.1+ph[:,0])+np.sin(t*13.7+ph[:,1])+np.sin(t*21.3+ph[:,2]))/3;fl=fl*np.maximum(.15,1+A_*q);c=c*(1+np.minimum(A_,.9)[:,None]*.28*np.stack([np.sin(t*11+ph[:,3]),np.sin(t*15+ph[:,1]+2),np.sin(t*12+ph[:,2]+4)],1))
        O=np.zeros((H,W,3),np.float32);I=.24*fl**.50;sg=(.70+.16*np.maximum(0,np.log10(fl)))*s.size*(W*H/2073600)**.5
        r=5;xi=np.floor(x).astype(int);yi=np.floor(y).astype(int);g=np.arange(-r,r+1);dx=(xi[:,None]+g+.5)-x[:,None];dy=(yi[:,None]+g+.5)-y[:,None];gx=np.exp(-dx**2/(2*sg[:,None]**2));gy=np.exp(-dy**2/(2*sg[:,None]**2))
        a=(gy[:,:,None]*gx[:,None,:])*I[:,None,None];X=xi[:,None,None]+g[None,None,:];Y=yi[:,None,None]+g[None,:,None];X=np.broadcast_to(X,a.shape);Y=np.broadcast_to(Y,a.shape);z=(X>=0)&(X<W)&(Y>=0)&(Y<H);id_=(Y[z]*W+X[z])
        for j in range(3):O[:,:,j]=np.bincount(id_,(a*c[:,j][:,None,None])[z],W*H).reshape(H,W)
        # 明るい星のにじみ
        b=fl>12
        if b.any():
            q=np.zeros((H//4+1,W//4+1,3),np.float32)
            for X_,Y_,F_,c_ in zip(x[b],y[b],fl[b],c[b]):
                i,j=int(X_/4),int(Y_/4)
                if 0<=i<q.shape[1] and 0<=j<q.shape[0]:u_,w_=X_/4-i,Y_/4-j;[q.__setitem__((j+b_,i+a_),q[j+b_,i+a_]+F_**.72*c_*((u_ if a_ else 1-u_)*(w_ if b_ else 1-w_))) for a_ in(0,1) for b_ in(0,1) if j+b_<q.shape[0] and i+a_<q.shape[1]]
            h=cv2.GaussianBlur(q,(0,0),1.1*s.size)*.10+cv2.GaussianBlur(q,(0,0),3.2*s.size)*.12+cv2.GaussianBlur(q,(0,0),12*s.size)*.16;O+=cv2.warpAffine(h,np.float32([[4,0,0],[0,4,0]]),(W,H),flags=cv2.INTER_CUBIC).clip(0)*.8
        if s.mw:
            w,h=W//3,H//3;i,j=np.meshgrid((np.arange(w)+.5)*3-W/2,H/2-(np.arange(h)+.5)*3);d=np.stack([i,j,np.full_like(i,-f)],-1);d/=np.linalg.norm(d,axis=-1,keepdims=True);d=d@R.T;al=d[...,2];e=d@s.R;ra=np.arctan2(e[...,1],e[...,0]);de=np.arcsin(np.clip(e[...,2],-1,1));T=s.mwmap();u=(.5-ra/(2*np.pi))%1*T.shape[1];v_=(.5-de/np.pi)*T.shape[0]
            G=cv2.remap(T,u.astype(np.float32),v_.astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP);
            if not s.flat:G=G*np.clip(al*3.2,0,1)[...,None]
            G=cv2.resize(G,(W,H),interpolation=cv2.INTER_CUBIC).clip(0);O+=np.maximum(G-.05,0)*1.25*s.mw*min(1,(34/lens)**1.3)
        return O*s.gain
def lookM(az,alt,roll=0,az0=0):
    """方角と高さ（度）からカメラ行列。az0=場面の +y の方角"""
    a,h,r=math.radians(az-az0),math.radians(alt),math.radians(roll);f=np.array([math.sin(a)*math.cos(h),math.cos(a)*math.cos(h),math.sin(h)]);x=np.cross(f,(0,0,1));x/=np.linalg.norm(x);u=np.cross(x,f);c,s_=math.cos(r),math.sin(r);return np.stack([x*c+u*s_,u*c-x*s_,-f],1)
def where(ra,de,la=36,ls=None):
    e=np.array([math.cos(math.radians(de))*math.cos(math.radians(ra)),math.cos(math.radians(de))*math.sin(math.radians(ra)),math.sin(math.radians(de))]);v=eq2hz(la,lst(2026,12,30,21) if ls is None else ls,0)@e;return math.degrees(math.atan2(v[0],v[1]))%360,math.degrees(math.asin(v[2]))
def equirect(out,sky,W=8192,top=None):
    """Blender の環境（反射用）に使う全天図 .hdr"""
    H=W//2;O=np.zeros((H,W,3),np.float32);v=s_=sky.v;u=((np.arctan2(v[:,1],-v[:,0])/(2*np.pi)+.5)%1*W).astype(int)%W;y=((.5-np.arcsin(v[:,2].clip(-1,1))/np.pi)*H).astype(int).clip(0,H-1);k=sky.m<6.5;F=10**(-.4*(sky.m-6.5))
    for j in range(3):O[:,:,j]=np.bincount(y[k]*W+u[k],(F*sky.c[:,j])[k],W*H).reshape(H,W)
    O=cv2.GaussianBlur(O,(0,0),1.1);cv2.imwrite(out,O[:,:,::-1])
if __name__=='__main__':
    setup()
    if len(sys.argv)>1:
        import time
        for n,ra,de in(('オリオン',83.8,-1),('シリウス',101.3,-16.7),('ベテルギウス',88.8,7.4),('リゲル',78.6,-8.2),('すばる',56.75,24.1),('アンドロメダ',10.7,41.3),('M42',83.8,-5.4),('カペラ',79.2,46),('ポルックス',116.3,28),('カノープス',95.99,-52.7)):print(n,[round(x,1) for x in where(ra,de)])
        S=Sky(az=0)
        for n,az,alt,l in(('wide',150,45,20),('ori',146,45,50)):
            t=time.time();I=S.render(lookM(az,alt),l,1920,1080);print(time.time()-t);I+=np.array((.012,.02,.045))
            cv2.imwrite(sys.argv[1]+f'/sky_{n}.jpg',(np.clip(I,0,1)*255).astype(np.uint8)[:,:,::-1])
