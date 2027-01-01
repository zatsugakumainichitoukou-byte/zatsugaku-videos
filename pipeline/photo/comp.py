# 鍵コマ → 30fps の映像。環境変数 PHOTO_PROJ（作品のフォルダ）と PHOTO_CUT（long/short/short2/short3/tiktok）で動く。photo.py から呼ぶ
import sys,os,json,math,subprocess,re,ctypes as ct,numpy as np,cv2,wave,time,importlib.util
from PIL import Image,ImageDraw,ImageFont
D=os.environ.get('PHOTO_PROJ',os.getcwd()).rstrip('/')+'/';LIB=os.path.dirname(os.path.abspath(__file__))+'/';CUT=os.environ.get('PHOTO_CUT','long')
_s=importlib.util.spec_from_file_location('cut',D+'cut.py');cfg=importlib.util.module_from_spec(_s);_s.loader.exec_module(cfg);Q=cfg.CUTS[CUT]
VERT=CUT!='long';W,H=(1080,1920) if VERT else (1920,1080);FPS=30;LN=Q['lines'];E=Q['edl'];TI=[x for x in Q.get('titles',[]) if x];PA=Q.get('pause',1.);SG=D+f'seg_{CUT}/'
ER=getattr(cfg,'EDGE',{});SM=getattr(cfg,'SMOOTH',{});CLIP=getattr(cfg,'SKYCLIP',());MAP=getattr(cfg,'TIME',{});ONE=getattr(cfg,'ONE',{})
# 星空: STARS={素材名:stars.Sky の引数}＝描いた場面の空の所に本物の星を足す。SKY={素材名:dict(cam=u->(方角,高さ,mm,傾き),sky=引数,bg=((地平の色),(天頂の色)))}＝星だけの画
# LOOK={素材名:(明るさ,コントラスト,あざやかさ)}＝描き直さずに色を整える
# OVER={素材名:関数(I,q)}＝毎コマの上がき（q は M,lens,t,u,W,H,Z,mask,X を持つ dict。I を返す）
STARS=getattr(cfg,'STARS',{});SKYS=getattr(cfg,'SKY',{});OVER=getattr(cfg,'OVER',{});LOOK=getattr(cfg,'LOOK',{});_sk={}
def sky(n):
    if n not in _sk:
        import stars;a=STARS[n] if n in STARS else SKYS[n].get('sky',{});_sk[n]=stars.Sky(**{k:v for k,v in a.items() if k!='amt'})
    return _sk[n]
base=lambda n:n[:-1] if VERT and n.endswith('v') else n
def tl():
    # 行 = (id, 声の台本, 字幕, 間[, 声のファイル名])。timeline_<cut>.json があれば始まりの時刻はそれに合わせる（声だけ差し替えるとき）
    T={};t=Q.get('start',2.6);fx=D+f'timeline_{CUT}.json';FX=json.load(open(fx)) if os.path.exists(fx) else {}
    for l in LN:
        i,s,c,a=l[:4];f=f'{D}voice/{l[4] if len(l)>4 else i}.wav'
        if os.path.exists(f):
            w=wave.open(f);x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.;sr=w.getframerate();q=np.where(np.abs(x)>.012)[0];d=(q[-1]-q[0])/sr+.09
        else:d=len(s)*.17
        t=FX.get(i,t);T[i]=(t,d,c or s);t+=d+a*PA+.12
    return T,FX.get('END',t+Q.get('tail',0))
T,END=tl()
def at(s):
    m=re.match(r'([a-z]+\d+)(\$?)([+-][\d.]+)?$',str(s))
    return T[m[1]][0]+(T[m[1]][1] if m[2] else 0)+float(m[3] or 0) if m else float(s)
B='/usr/share/fonts/opentype/noto/';fn=lambda f,s,i=0:ImageFont.truetype(B+f,s,index=i)
FS=fn('NotoSansCJK-Bold.ttc',62 if VERT else 46);FB=fn('NotoSerifCJK-Bold.ttc',118);FM=fn('NotoSansCJK-Bold.ttc',44 if VERT else 40);LH=86 if VERT else 66
def wrap(s):
    if '|' in s:return s.split('|')
    if VERT:
        o=[];b=''
        for w in re.findall(r'[^、。？！ ]+[、。？！ ]*',s):
            if b and len(b+w)>15:o.append(b);b=w
            else:b+=w
            while len(b)>16:o.append(b[:15]);b=b[15:]
        return [x.strip() for x in o+[b]]
    if len(s)<=30:return [s]
    c=[i+1 for i,x in enumerate(s) if x in '、。？ ' and 6<i<len(s)-6]
    m=len(s)/2;b=min(c,key=lambda i:abs(i-m)) if c else int(m);r=[s[:b].strip(),s[b:].strip()]
    if max(map(len,r))>38:
        o=[]
        for x in r:o+=wrap(x) if len(x)>38 else [x]
        r=o
    return r
def shadowed(draw,size):
    m=Image.new('L',size,0);draw(ImageDraw.Draw(m));a=np.asarray(m,np.float32)/255;s=cv2.GaussianBlur(a,(0,0),9)*2.0+cv2.GaussianBlur(a,(0,0),2.2)*.9;s=np.clip(s,0,.86);return a,s
_c={}
def sub(txt):
    if txt in _c:return _c[txt]
    R=wrap(txt);h=LH*len(R)+40
    def d(g):
        for i,x in enumerate(R):g.text((W/2,20+LH*i),x,font=FS,fill=255,anchor='ma')
    a,s=shadowed(d,(W,h));_c[txt]=(a[:,:,None],s[:,:,None],(1500-h//2 if VERT else H-54-h));return _c[txt]
def ttl(x):
    k=x[:4] if 0 else (x[2],x[3])
    if k in _c:return _c[k]
    p='c' if VERT else x[4];h=300
    fb=FB
    while fb.getlength(x[2])>W-110:fb=fn('NotoSerifCJK-Bold.ttc',fb.size-4)
    def d(g):
        X={'l':130,'r':W-130,'c':W/2}[p];an={'l':'l','r':'r','c':'m'}[p]
        g.text((X,10),x[2],font=fb,fill=255,anchor=an+'a')
        if x[3]:g.text((X+(4 if p=='l' else -4 if p=='r' else 0),196),x[3],font=FM,fill=255,anchor=an+'a')
    a,s=shadowed(d,(W,h));_c[k]=(a[:,:,None],s[:,:,None],(300 if VERT else {'c':390}.get(p,110)));return _c[k]
def over(I,l,al,dy=0):
    a,s,y=l;y=int(y+dy);h=a.shape[0];r=I[y:y+h].astype(np.float32);r*=1-s*al;r+=(250-r)*a*al;I[y:y+h]=r
X=ct.CDLL(LIB+'fx.so');fp=ct.POINTER(ct.c_float);u16=ct.POINTER(ct.c_uint16);u8=ct.POINTER(ct.c_uint8);P=lambda a:a.ctypes.data_as(fp);F=ct.c_float
def rel(Ma,Mb):return (np.linalg.inv(np.array(Mb,np.float64))@np.array(Ma,np.float64))[:3].astype(np.float32).copy()
def rd(p):
    f=p+'.png' if os.path.exists(p+'.png') else p+'.jpg'
    return cv2.imread(f,-1)[:,:,::-1]
class Still:
    def __init__(s,n):
        s.n=n;s.d=D+'key/'+n+'/';s.m=json.load(open(s.d+'cam.json'));s.c={};s.tmp=np.zeros(2*W*H,np.float32);s.out=np.zeros((H,W,3),np.float32);s.zo=np.zeros(W*H,np.float32)
    def key(s,k):
        if k in s.c:return s.c[k]
        for q in list(s.c):
            if abs(q-k)>1:del s.c[q]
        I=rd(f'{s.d}{k:04d}')
        if I.dtype==np.uint8:I=I.astype(np.uint16)*257
        Z=np.load(f'{s.d}{k:04d}.npy') if os.path.exists(f'{s.d}{k:04d}.npy') else np.load(f'{s.d}{k:04d}.npz')['z'].astype(np.float32);Z=cv2.resize(Z,(I.shape[1],I.shape[0]),interpolation=cv2.INTER_NEAREST) if Z.shape!=I.shape[:2] else Z
        Z=np.minimum(Z,1e5)
        if I.shape[1]!=W:
            I=cv2.resize(I,(W,H),interpolation=cv2.INTER_CUBIC);b=cv2.GaussianBlur(I,(0,0),1.1);I=cv2.addWeighted(I,1.45,b,-.45,0);Z=cv2.resize(Z,(W,H),interpolation=cv2.INTER_NEAREST)
        n=base(s.n);r=ER.get(n,15);Z0=Z;Z=cv2.medianBlur(Z,5);Z=cv2.erode(Z,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(r,r)))
        if n in CLIP:Z=np.minimum(Z,Z[Z<(100 if (Z<100).any() else 9e3)].max())
        if n in SM:Z=cv2.resize(cv2.GaussianBlur(cv2.resize(Z,(W//4,H//4),interpolation=cv2.INTER_AREA),(0,0),SM[n]),(W,H))
        K=None
        if n in STARS or n in OVER:K=np.ascontiguousarray(np.repeat((cv2.GaussianBlur((Z0>5e3).astype(np.float32),(0,0),.8)*65535).astype(np.uint16)[:,:,None],3,2))
        s.c[k]=(np.ascontiguousarray(I),np.ascontiguousarray(Z.astype(np.float32)),K);return s.c[k]
    def cam(s,u):
        p=s.m['p'];x=u*(len(p)-1);i=min(len(p)-2,int(x));f=x-i;a=np.array(p[i]['m']);b=np.array(p[i+1]['m']);m=a*(1-f)+b*f;r=m[:3,:3];q,_=np.linalg.qr(r);q*=np.sign((q*r).sum(0));m[:3,:3]=q;return m,p[i]['lens']*(1-f)+p[i+1]['lens']*f
    def get(s,u):
        nk=s.m['nk'];x=min(max(u,0),1)*(nk-1);k=min(nk-2,int(x));f=x-k;(A,ZA,KA),(Bb,ZB,KB)=s.key(k),s.key(k+1);M,l=s.cam(min(max(u,0),1));ka,kb=s.m['k'][k],s.m['k'][k+1];fo=lambda l:F(l/36*max(W,H));g=f*f*(3-2*f)
        a,ai,b,bi=rel(ka['m'],M),rel(M,ka['m']),rel(kb['m'],M),rel(M,kb['m'])
        def wp(g,A=A,Bb=Bb):X.warp(A.ctypes.data_as(u16),P(ZA),P(a),P(ai),fo(ka['lens']),Bb.ctypes.data_as(u16),P(ZB),P(b),P(bi),fo(kb['lens']),fo(l),F(g),W,H,P(s.tmp),P(s.out),P(s.zo));return s.out.copy()
        s.M,s.l=M,l;I=wp(g);z=s.zo.copy();s.mask=wp(g,KA,KB)[:,:,:1] if KA is not None else None
        return I,z

class SkyOnly:
    def __init__(s,n):s.n=n
    def get(s,u):
        import stars;c=SKYS[base(s.n)];q=c.get('vcam',c['cam'])(u) if VERT else c['cam'](u);k=sky(base(s.n));s.M=stars.lookM(q[0],q[1],q[3] if len(q)>3 else 0,c.get('sky',{}).get('az',150));s.l=q[2];s.mask=None;f=s.l/36*max(W,H)
        a,b=c.get('bg',((.030,.042,.075),(.008,.012,.028)));y=(H/2-np.arange(H)-.5)/f;al=np.clip(math.sin(math.radians(q[1]))+y*math.cos(math.radians(q[1])),0,1)/np.sqrt(1+y*y);g=np.exp(-al*3.2)[:,None,None].astype(np.float32);return np.broadcast_to(np.array(a,np.float32)*g+np.array(b,np.float32)*(1-g),(H,W,3)).copy(),None
class One:
    def __init__(s,n):s.I=cv2.imread(D+f'key/{n}_one.jpg')[:,:,::-1].astype(np.float32)/255;s.n=n
    def get(s,u):
        z0,z1,dx=ONE[base(s.n)];z=z0+(z1-z0)*u;M=np.float32([[z,0,W/2*(1-z)-dx*W*(u-.5)],[0,z,H/2*(1-z)]]);return cv2.warpAffine(s.I,M,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE),None
class Seq:
    def __init__(s,n):
        s.d=D+'key/'+n+'/';s.n=len([f for f in os.listdir(s.d) if re.match(r'\d{4}\.(png|jpg)$',f)]);s.c={};s.fl={};s.dis=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    def key(s,k):
        if k not in s.c:
            for q in list(s.c):
                if abs(q-k)>1:del s.c[q]
            I=rd(f'{s.d}{k:04d}');I=(I>>8).astype(np.uint8) if I.dtype==np.uint16 else I;s.c[k]=np.ascontiguousarray(I)
        return s.c[k]
    def get(s,u):
        x=min(max(u,0),1)*(s.n-1);k=min(s.n-2,int(x));f=x-k;A,Bb=s.key(k),s.key(k+1)
        if f>.02:
            if k not in s.fl:
                g=[cv2.resize(cv2.cvtColor(q,cv2.COLOR_RGB2GRAY),((324,576) if VERT else (576,324)),interpolation=cv2.INTER_AREA) for q in(A,Bb)];h,w=A.shape[:2];sc=w/(324 if VERT else 576);s.fl={k:[cv2.resize(s.dis.calc(g[i],g[1-i],None),(w,h))*sc for i in(0,1)]};s.gx,s.gy=np.meshgrid(np.arange(w,dtype=np.float32),np.arange(h,dtype=np.float32))
            a,b=s.fl[k];p=cv2.remap(A,s.gx-a[...,0]*f,s.gy-a[...,1]*f,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE);q=cv2.remap(Bb,s.gx-b[...,0]*(1-f),s.gy-b[...,1]*(1-f),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE);I=cv2.addWeighted(p,1-f,q,f,0)
        else:I=A
        if I.shape[1]!=W:
            I=cv2.resize(I,(W,H),interpolation=cv2.INTER_CUBIC);b=cv2.GaussianBlur(I,(0,0),1.6);I=cv2.addWeighted(I,1.55,b,-.55,0)
        return I.astype(np.float32)/255,None
def rainlay(t,amt,seed=1):
    g=np.random.default_rng(seed);o=np.zeros((H//2,W//2),np.float32);n=int(620*amt)
    x=g.uniform(-60,W/2+60,n);y0=g.uniform(0,1,n);z=g.uniform(0,1,n)**1.6;v=1.1+2.4*z;yy=((y0+t*v)%1.25-.12)*H/2;ln=10+66*z;al=.05+.16*z*(1-.55*z)
    for i in range(n):
        c=t*v[i]+y0[i];xx=(x[i]+int(c/1.25)*97)%(W/2+120)-60;cv2.line(o,(int(xx*8),int(yy[i]*8)),(int((xx-ln[i]*.045)*8),int((yy[i]+ln[i])*8)),float(al[i]),1 if z[i]<.75 else 2,cv2.LINE_AA,3)
    o=cv2.GaussianBlur(o,(0,0),.8);return cv2.resize(o,(W,H),interpolation=cv2.INTER_LINEAR)
def moteslay(t,amt,up=0):
    g=np.random.default_rng(7);o=np.zeros((H//2,W//2),np.float32);n=int(130*min(1.6,amt))
    for i in range(n):
        a,b,z,p,q=g.uniform(0,1,5);x=(a+.012*t*(q-.5)+.012*math.sin(t*.5+p*9))%1;y=(b-(.012+.05*up)*t*(.4+z)+.01*math.sin(t*.37+q*9))%1;r=.8+z**5*9;k=(.25+.75*math.sin(t*.8+p*20)**2)*min(1,amt)*.30/(1+r*.55);cv2.circle(o,(int(x*W/2*8),int(y*H/2*8)),int(r*8),float(k),-1,cv2.LINE_AA,3)
    return cv2.resize(cv2.GaussianBlur(o,(0,0),1.3),(W,H))
def ramp(v,u):return v if not isinstance(v,tuple) else v[0]+(v[1]-v[0])*u
S=[(at(a),n,o) for a,n,o in E];cur=[]
for i,(t,n,o) in enumerate(S):cur.append(dict(i=i,n=n,o=o,f0=round(t*FPS),f1=round((S[i+1][0] if i+1<len(S) else END)*FPS)))
XF=8 # 重ねるコマ数
SL=[(at(a),at(b),x,y,p) for a,b,x,y,p in TI];SU=[T[l[0]] for l in LN]
def src(c):
    n=c['n']
    if base(n) in SKYS:return SkyOnly(n)
    if os.path.exists(D+f'key/{n}_one.jpg') and base(n) in ONE:return One(n)
    m=D+f'key/{n}/cam.json'
    if os.path.exists(m) and not json.load(open(m))['anim']:return Still(n)
    return Seq(n)
def frame(c,s,fr):
    o=c['o'];N=c['f1']-c['f0'];u=(fr-c['f0']+XF)/(N+2*XF);v=1-u if o.get('rev') else u
    if 'span' in o:v=o['span'][0]+(o['span'][1]-o['span'][0])*u
    if o.get('half'):v=1-v*.6
    if base(c['n']) in MAP:v=MAP[base(c['n'])]((fr-c['f0']+XF)/FPS,(N+2*XF)/FPS)
    t=fr/FPS;I,Z=s.get(min(1,max(0,v)))
    if 'fog' in o and Z is not None:
        d,st,col,mx=o['fog'];al=(1-np.exp(-np.maximum(Z.reshape(H,W)-st,0)*d))*mx;al=cv2.GaussianBlur(cv2.dilate(al,np.ones((7,7),np.uint8)),(0,0),2.2);I+=(np.array(col,np.float32)-I)*al[:,:,None]
    b=base(c['n'])
    if b in STARS or b in SKYS:
        S_=sky(b).render(s.M,s.l,W,H,t)*(ramp(o['stars'],u) if 'stars' in o else 1)*(STARS.get(b,{}).get('amt',1))
        if s.mask is not None:S_*=s.mask
        I=1-(1-np.minimum(I,1))*(1-np.minimum(S_,1)) if 1 else I+S_
    if b in LOOK:
        g_,c_,s_=LOOK[b];I=np.maximum(I,0)*g_;l_=I.mean(2,keepdims=True);I=l_+(I-l_)*s_;I=np.clip(I,0,None);I=np.where(I<1,I+(c_-1)*2.2*(I-.42)*I*(1-I)*2,I)
    if b in OVER:I=OVER[b](I,dict(M=getattr(s,'M',None),lens=getattr(s,'l',0),t=t,t0=t-c['f0']/FPS,u=u,W=W,H=H,Z=Z,mask=getattr(s,'mask',None),dur=N/FPS))
    if 'zoom' in o:z=ramp(o['zoom'],u);zx,zy=o.get('zc',(.5,.5));I=cv2.warpAffine(I.astype(np.float32),np.float32([[z,0,W*zx*(1-z)],[0,z,H*zy*(1-z)]]),(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    if 'gain' in o:I=I*(ramp(o['gain'],u))
    if 'rain' in o:r=rainlay(t,ramp(o['rain'],u));I+=(np.array((.80,.86,.90),np.float32)-I)*r[:,:,None]
    if 'motes' in o:r=moteslay(t,ramp(o['motes'],u),up=o.get('up',0));I+=np.array((1,.95,.82),np.float32)*r[:,:,None]
    return I
def grade(I,fr):
    q=cv2.resize(I.astype(np.float32),(W//4,H//4),interpolation=cv2.INTER_AREA);q=np.maximum(q-.80,0);q=cv2.GaussianBlur(q,(0,0),7)*.45+cv2.GaussianBlur(q,(0,0),26)*.40;I=I+cv2.resize(q,(W,H))
    o=np.empty((H,W,3),np.uint8);I=np.ascontiguousarray(I,np.float32);X.finish(P(I),W,H,F(.15),F(.013),fr+1,P(np.array((.004,.006,.010),np.float32)),P(np.array((1.01,1.0,.985),np.float32)),F(1.05),o.ctypes.data_as(u8));return o
def texts(I,fr):
    t=fr/FPS
    for a,b,x,y,p in SL:
        if a<=t<b:
            q=min(1,(t-a)/.55,(b-t)/.45);q=q*q*(3-2*q);over(I,ttl((a,b,x,y,p)),q)
    for a,d,x in SU:
        e=d+.35
        if a-.05<=t<a+e:q=min(1,(t-a+.05)/.14,(a+e-t)/.16);over(I,sub(x),max(0,q))
    k=min(1,t/(.3 if VERT else 1.2)+.02,(END-t)/2.2)
    if k<1:I=(I*max(0,k)).astype(np.uint8)
    return I
if __name__=='__main__':
    if '-time' in sys.argv:
        print('END',round(END,1))
        for c in cur:print(c['i'],c['n'],round(c['f0']/30,1),round((c['f1']-c['f0'])/30,1))
        sys.exit()
    only=[a for a in sys.argv[1:] if a[0]!='-'];only=only[0].split(',') if only else None
    if '-s' in sys.argv:
        for c in cur:
            if only and c['n'] not in only and str(c['i']) not in only:continue
            if base(c['n']) not in SKYS and not os.path.isdir(D+'key/'+c['n']) and not os.path.exists(D+f"key/{c['n']}_one.jpg"):print('まだ無い',c['n']);continue
            s=src(c)
            for q in(.25,.75) if '-2' in sys.argv else (.55,):
                fr=int(c['f0']+(c['f1']-c['f0'])*q);I=texts(grade(frame(c,s,fr),fr),fr);cv2.imwrite(f"{D}t/{CUT}_{c['i']:02d}_{int(q*100)}.jpg",cv2.resize(I,((432,768) if VERT else (768,432)),interpolation=cv2.INTER_AREA)[:,:,::-1])
        sys.exit()
    os.makedirs(SG,exist_ok=True)
    for i,c in enumerate(cur):
        if only and str(i) not in only:continue
        f=f'{SG}{i:02d}.mp4'
        if os.path.exists(f):continue
        t0=time.time();s=src(c);nx=src(cur[i+1]) if i+1<len(cur) else None
        ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=out_color_matrix=bt709','-g','60','-video_track_timescale','30000',f+'.t.mp4'],stdin=subprocess.PIPE)
        for fr in range(c['f0'],c['f1']):
            I=frame(c,s,fr);r=c['f1']-fr
            if nx and r<=XF: # つなぎの重ね（後ろのカットを先に少し見せる）
                J=frame(cur[i+1],nx,fr);k=1-r/(XF+1);k=k*k*(3-2*k);I=I*(1-k)+J*k
            ff.stdin.write(texts(grade(I,fr),fr).tobytes())
        ff.stdin.close();assert ff.wait()==0;os.rename(f+'.t.mp4',f);print(i,c['n'],c['f1']-c['f0'],round(time.time()-t0),'s',flush=True)
