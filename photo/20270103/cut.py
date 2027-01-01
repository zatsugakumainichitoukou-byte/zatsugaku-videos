# 作品「一粒の砂の旅」の割り・音。台本は lines.py、計算で描く場面は shots.py、Blenderの場面は sc/
import os,sys,json,math
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lines import L,X
import numpy as np,cv2
HAZ=dict(fog=(.0030,60,(.80,.72,.64),.20))   # 砂漠の遠くのかすみ
E=[('0','g3',dict(zoom=(1.0,1.10),zc=(.5,.55))),('a2-.5','b2',{}),('a3-.5','f3',HAZ),('a4-.5','c3',{}),('a4+3.0','f1',dict(span=(0,.5),**HAZ)),('a4+5.6','l1',dict(zoom=(1.10,1.0))),
('b1-1.3','e2',{}),('b1+2.4','b1',{}),('b3-.5','b2',dict(rev=1)),('b4-.4','b1',dict(span=(.9,.3))),
('c1-1.2','c1',{}),('c2-.5','c2',{}),('c3-1.0','c3',dict(span=(.0,1))),('c4-.4','c4',{}),('c5-.4','c5',{}),('c6-.8','c7',{}),('c7-.4','c6',{}),
('d1-1.2','e1',dict(rev=1)),('d1+4.0','d1',{}),('d2-.4','d2',{}),('d3-.4','d3',dict(zoom=(1.02,1.14),zc=(.5,.45))),('d4-.4','b2',dict(rev=1,span=(1,.2))),
('e1-1.2','e1',{}),('e2-.4','e2',dict(rev=1)),('e3-.4','e3',{}),
('f1-1.3','f1',HAZ),('f2-.4','f3',HAZ),('f3-.4','f2',HAZ),('f4-.4','f4',HAZ),
('g1-1.2','g1',dict(zoom=(1.0,1.12),zc=(.5,.5))),('g3-.5','g2',dict(zoom=(1.0,1.10),zc=(.5,.5))),('g4-.4','g3',dict(zoom=(1.12,1.0),zc=(.5,.55))),
('h1-1.2','h1',{}),('h2-.4','a3',dict(fog=(.010,14,(.78,.60,.42),.78))),('h2+3.4','h2',{}),('h3-.4','h3',{}),('h4-.4','h4',dict(fog=(.0011,120,(.80,.86,.88),.62))),('h5-.5','h5',dict(fog=(.0013,80,(.82,.87,.88),.60))),
('i1-1.2','i1',dict(fog=(.0006,250,(.74,.80,.88),.35))),('i2-.4','i2',{}),('i3-.4','i3',{}),('i4-.4','i1',dict(rev=1,fog=(.0006,250,(.74,.80,.88),.35))),('i5-.4','d1',dict(rev=1)),('i5+2.3','i2',dict(rev=1)),('i5+5.0','f3',dict(rev=1,**HAZ)),
('j1-1.2','j1',dict(zoom=(1.0,1.06),zc=(.5,.55))),('j3-.5','j3',{}),('j4-.4','j4',{}),
('k1-1.2','k1',{}),('k2-.4','k2',{}),('k3-.4','f1',dict(rev=1,**HAZ)),('k4-.4','k4',{}),
('l1-1.2','l1',dict(zoom=(1.0,1.10),zc=(.3,.6))),('l2+2.6','l2',dict(zoom=(1.0,1.08),zc=(.5,.6))),('l3-.4','l3',dict(zoom=(1.0,1.10),zc=(.55,.6))),('l4-.4','l4',{}),
('m1-1.2','g3',dict(zoom=(1.0,1.10),zc=(.5,.55))),('m2-.6','m2',{}),('m3-.4','m3',{}),('m4-.4','m2',dict(rev=1)),('m5-.5','m5',dict(zoom=(1.0,1.10),zc=(.35,.5))),('m6-.5','m6',HAZ)]
TI=[('a4+1.0','a4$+2.0','一粒の砂の旅','砂浜から、溶けたガラスの中へ','l'),('b3+3.2','b3$+.8','1/16〜2mm','「砂」と呼ばれる粒の大きさ','l'),
('c2+.4','c2$+1.0','星砂','有孔虫という、小さな生きものの殻','l'),('c5+5.0','c5$+1.0','1年で 100kg以上','大きなブダイがつくる、白い砂','l'),('c7+.5','c7$+1.4','かんらん石','宝石の名前は、ペリドット','l'),
('d3+4.0','d3$+.6','石英','水晶と同じ鉱物','l'),('e1+4.4','e1$+1.2','鳴き砂','','l'),('f2+4.0','f2$+.9','およそ 34度','乾いた砂が、すべり落ちる斜面','l'),('g4+2.2','g4$+1.0','落ちる速さは、ほぼ同じ','','c'),
('h2+4.0','h2$+.8','2500km 以上','砂ぼこりの、海をこえる旅','l'),('h3+3.4','h3$+.8','およそ 2800万トン','1年で、アマゾンに降る砂ぼこり','l'),
('i1+3.0','i1$+.8','高さ 600m','ザイオン国立公園の、砂岩の壁','l'),('i2+2.2','i2$+.7','1億8000万年以上前','石になった、砂丘','l'),
('j3+3.2','j3$+.8','フルグライト','雷の化石','l'),('j4+.8','j4$+1.0','5m 以上','フロリダで掘り出されたもの','l'),('k2+2.0','k2$+.8','およそ 500億トン','1年で使われる、砂と砂利','l'),
('l3+3.0','l3$+.8','シリコン','石英から、取り出される','l'),('m2+1.6','m2$+1.2','画面','この動画を映している、ガラスとチップ','l')]
MU=[(0,'hush'),('a3-.3','wonder'),('a4-.4','open'),('b1-1.3','gentle'),('b3-.3','wonder'),('c1-1.3','bright'),('c3-.9','open'),('c5-.3','gentle'),('c6-.8','wonder'),('d1-1.3','grand'),('d3-.3','mystery'),('e1-1.3','bright'),('e3-.3','hush'),('f1-1.4','grand'),('f3-.3','open'),('f4-.3','mystery'),('g1-1.3','gentle'),('g3-.3','wonder'),('h1-1.3','grand'),('h3-.3','open'),('h5-.3','bright'),('i1-1.3','grand'),('i3-.3','wonder'),('i5-.3','open'),('j1-1.3','dark'),('j3-.3','mystery'),('k1-1.3','gentle'),('k3-.3','sad'),('l1-1.3','wonder'),('l3-.3','bright'),('m1-1.3','hush'),('m2-.2','grand'),('m4-.3','finale'),('m6-.3','gentle')]
AM=[('room',0,'a3-.3',1),('wind','a3-.6','a4-.4',.8),('waves','a4-.6','a4+3.1',.8),('wind','a4+2.8','a4+5.8',.7),('fire','a4+5.4','b1-1.2',.05),('waves','b1-1.4','c1-1.0',.55),('waves','c1-1.1','c5-.2',.9),('waves','c6-1.0','d1+4.2',1.0),('wind','d1+3.8','d3-.3',.9),('room','d3-.5','d4',.8),('waves','e1-1.4','e3-.3',1.),('wind','e3-.5','f1-1.2',.4),('wind','f1-1.4','g1-1.1',1.),('room','g1-1.3','h1-1.1',1.),('sea','h1-1.3','h4-.3',.35),('wind','h2-.5','h2+3.6',1.2),('birds','h4-.5','i1-1.1',1.),('wind','i1-1.3','j1-1.1',.9),('wind','j1-1.3','j3-.4',1.1),('wind','j3-.5','k1-1.1',.5),('room','k1-1.3','k2-.3',.9),('wind','k2-.5','l1-1.2',.7),('fire','l1-1.3','l2+2.7',.07),('room','l2+2.3','m2-.5',1.),('wind','m2-.7','m5-.4',.45),('waves','m5-.6','m6-.4',1.),('wind','m6-.6','m6$+4',.9)]
FX=[('a4+1.0','sparkle',.6),('b3+3.2','ping',.5),('c2+.4','sparkle',.5),('c5+5.0','ping',.5),('c7+.5','sparkle',.5),('d1+3.9','whoosh',.5),('d3+4.0','bell',.35),('e1+5.0','squeak',.5),('e1+5.7','squeak',.5),('e1$+.5','squeak',.45),('f2+4.0','ping',.5),('f4+4.2','boom',.55),('g4+2.2','ping',.5),('h1-1.2','whoosh',.6),('h2+4.0','ping',.5),('h3+3.4','ping',.6),('i1+3.0','hit',.4),('i2+2.2','ping',.5),('j2+.95','thunder',1.0),('j1+.6','thunderfar',.5),('j3+3.2','ping',.5),('j4+.8','ping',.5),('k2+2.0','ping',.5),('l3+3.0','ping',.5),('m2+1.6','bell',.5)]
by={l[0]:l for l in L+X}
def re_(i,new,after,cap=None):l=by[i];return(new,l[1],cap or l[2] or l[1],after,i)
def x_(i,after=None):l=by[i];return(i,l[1],l[2],l[3] if after is None else after)
VF=dict(fog=(.0011,140,(.80,.86,.88),.62))
CUTS=dict(
 long=dict(lines=L,edl=E,titles=TI,pause=1.7,music=MU,amb=AM,sfx=FX),
 # 17:30 サハラ→アマゾン
 short3=dict(start=.5,pause=1,tail=1.6,lines=[x_('p1'),re_('h1','s1',.5,'サハラ砂漠から、|茶色い煙のようなものが|伸びています。'),re_('h2','s2',.5,'風に巻き上げられた、|細かい砂ぼこりです。|大西洋の上を、|2500km以上も|飛んでいきます。'),re_('h3','s3',.5,'たどり着くのは、|南アメリカのアマゾン。|降り注ぐ量は、1年で|およそ2800万トン。'),re_('h4','s4',.6,'その中には、|植物の栄養になる|「リン」が入っています。|雨で流れ出てしまう分と、|ほぼ同じ量が、|空から届いているんです。'),x_('p2')],
  edl=[(0,'h4v',dict(span=(0,.5),**VF)),('s1-.3','h1v',{}),('s2-.3','f3v',dict(fog=(.010,14,(.78,.60,.42),.72))),('s2+2.9','h2v',{}),('s3-.3','h3v',{}),('s4-.3','h4v',dict(span=(.35,1),**VF)),('p2-.3','h3v',dict(span=(.6,1)))],
  titles=[('0.2','p1$+.2','森を育てる、砂漠','サハラ → アマゾン','c'),('s2+3.4','s2$+.4','2500km 以上','砂ぼこりの、海をこえる旅','c'),('s3+3.4','s3$+.4','約 2800万トン','1年で、アマゾンに降る量','c')],
  music=[(0,'open'),('s1-.2','grand'),('s4-.2','wonder'),('p2-.3','bright')],amb=[('birds',0,'s1',.9),('sea','s1-.4','s4-.2',.35),('wind','s2-.4','s2+3.1',1.),('birds','s4-.5','p2$+1.4',.9)],sfx=[('p1+.1','hit',.4),('s2+3.4','ping',.5),('s3+3.4','ping',.6)]),
 # 19:05 雷の管
 short=dict(start=.5,pause=1,tail=1.7,lines=[x_('q1'),x_('q2'),re_('j3','s3',.6,'電気の通り道で|砂が溶けて、|ガラスの管になります。|名前は「フルグライト」。|雷の化石とも|呼ばれます。'),re_('j4','s4',.6,'フロリダでは、|長さ5mを超えるものが|掘り出されました。'),x_('q3')],
  edl=[(0,'j1v',dict(zoom=(1.,1.05))),('q2-.3','j3v',{}),('s4-.3','j4v',dict(zoom=(1.42,1.5),zc=(.5,.68))),('q3-.3','j1v',dict(zoom=(1.05,1.)))],
  titles=[('0.2','q1$+.5','砂 × 雷','なにができる？','c'),('q2+.2','s3+2.6','ガラスの管','雷の通り道','c'),('s3+3.6','s3$+.3','フルグライト','雷の化石','c'),('s4+.8','s4$+.4','5m 以上','フロリダで掘り出されたもの','c')],
  music=[(0,'dark'),('q2-.2','mystery'),('s4-.2','wonder'),('q3-.3','open')],amb=[('wind',0,'q3$+1.4',1.)],sfx=[('0.6','thunder',1.),('3.65','thunder',.6),('q2+.2','ping',.6),('s4+.8','ping',.5),('q3+.95','thunder',.7)]),
 # 21:00 白い砂浜
 short2=dict(start=.5,pause=1,tail=1.7,lines=[x_('r1'),x_('r2'),re_('c5','s3',.7,'サンゴの硬い骨が、|おなかの中で|すりつぶされて、|白い砂になって|出てきます。|大きなブダイなら、|1年で100kgを|超えるといわれます。'),re_('b3','s4',.6,'砂かどうかを決めるのは、|材料ではなく大きさだけ。|1/16ミリから|2ミリまでの粒を、|砂と呼びます。'),x_('r3')],
  edl=[(0,'c3v',{}),('r2-.3','c4v',{}),('s3+1.2','c5v',{}),('s4-.3','b1v',{}),('r3-.3','c3v',dict(rev=1))],
  titles=[('0.2','r1$+.2','白い砂浜の正体','ハワイの有名な白い砂','c'),('s3+5.2','s3$+.5','1年で 100kg以上','大きなブダイがつくる砂','c'),('s4+3.2','s4$+.4','1/16〜2mm','「砂」と呼ばれる大きさ','c')],
  music=[(0,'bright'),('s3-.2','gentle'),('s4-.2','wonder'),('r3-.3','open')],amb=[('waves',0,'s4',1),('waves','r3-.6','r3$+1.4',1)],sfx=[('r1+.1','sparkle',.5),('s3+5.2','ping',.6),('s4+3.2','ping',.5)]),
 # TikTok（1分以上）
 tiktok=dict(start=.5,pause=1.1,tail=1.4,lines=[x_('r1'),x_('r2'),re_('c5','s3',.7,'サンゴの硬い骨が、|おなかの中で|すりつぶされて、|白い砂になって|出てきます。|大きなブダイなら、|1年で100kgを|超えるといわれます。'),x_('r4'),re_('c2','s5',.8,'星の形をしたこの粒は、|石ではありません。|海で暮らす「有孔虫」という|小さな生きものの、|殻なんです。'),re_('c6','s6',.5,'ハワイには、|緑色の砂浜もあります。'),re_('c7','s7',.8,'緑の正体は、|かんらん石。|特にきれいなものは、|ペリドットという|宝石になる石です。'),re_('b3','s8',.7,'砂かどうかを決めるのは、|材料ではなく大きさだけ。|1/16ミリから|2ミリまでの粒を、|砂と呼びます。'),x_('r3',.5),x_('r5')],
  edl=[(0,'c3v',{}),('r2-.3','c4v',{}),('s3+1.2','c5v',{}),('r4-.3','c1v',{}),('s5-.3','c2v',{}),('s6-.4','c7v',{}),('s7-.3','c6v',{}),('s8-.3','b1v',{}),('r3-.3','c4v',dict(rev=1)),('r5-.3','c3v',dict(rev=1))],
  titles=[('0.2','r1$+.2','白い砂浜の正体','ハワイの有名な白い砂','c'),('s3+5.2','s3$+.5','1年で 100kg以上','大きなブダイがつくる砂','c'),('r4+2.8','s5-.1','星砂','沖縄など、南の島で','c'),('s7+.5','s7$+.5','かんらん石','宝石の名前は、ペリドット','c'),('s8+3.2','s8$+.4','1/16〜2mm','「砂」と呼ばれる大きさ','c')],
  music=[(0,'bright'),('s3-.2','gentle'),('r4-.2','wonder'),('s6-.3','open'),('s8-.2','wonder'),('r3-.3','finale')],amb=[('waves',0,'s8',1),('waves','r3-.6','r5$+1.2',1)],sfx=[('r1+.1','sparkle',.5),('s3+5.2','ping',.6),('r4+2.8','sparkle',.5),('s7+.5','sparkle',.5),('s8+3.2','ping',.5)]),
)
EDGE=dict(b1=13,b2=25,c1=9,c2=17,c5=11,c6=13,e3=13,k4=11);SMOOTH={};SKYCLIP=()
LOOK=dict(j1=(1.38,1.05,1.05),d1=(1.02,1.1,1.05),m2=(1.28,1.1,1.1),m3=(1.25,1.1,1.1),l3=(1.18,1.1,1.1),k1=(1.15,1.08,1.05),l4=(1.12,1.1,1.1),d3=(1.12,1.1,1.0),k4=(1.06,1.12,1.05),b1=(1.04,1.25,1.22),b2=(1.04,1.25,1.22),c1=(1.05,1.22,1.25),c2=(1.05,1.22,1.25),c5=(1.08,1.25,1.15),e3=(1.05,1.15,1.05),c3=(1.06,1.18,1.2),c4=(1.06,1.18,1.2),e1=(1.05,1.15,1.1),e2=(1.05,1.15,1.1))
ONE={k:(1.,1.,0) for k in('g1','g2','g3','l1','l2','l3','d3','j1','m5')}
_d=os.path.dirname(os.path.abspath(__file__))+'/'
at_=lambda s:sys.modules['__main__'].at(s)
# ---- 雷（j1）: 暗い夜の1枚と、光った瞬間の1枚（j1L）を重ねる ----
_b={}
def _bolt(W,H,x0,x1,y1,seed):   # 稲妻の形（枝分かれ）。0..1 の画
    r=np.random.default_rng(seed);M=np.zeros((H,W),np.float32);K=np.zeros((H,W),np.float32)
    def path(a,b,d):
        P=[np.array(a,float),np.array(b,float)]
        for k in range(8):
            Q=[P[0]]
            for p,q in zip(P,P[1:]):v=q-p;n=np.array((-v[1],v[0]));Q+=[(p+q)/2+n*r.normal()*d,q]
            P=Q;d*=.90
        return np.array(P)
    def draw(P,w,al,dep):
        s=max(W,H)/1920
        for i,(p,q) in enumerate(zip(P,P[1:])):cv2.line(M if dep==0 else K,tuple(int(v*16) for v in p),tuple(int(v*16) for v in q),float(al*(1-.0*i/len(P)) if dep==0 else al*(1-i/len(P))**.7),max(1,int(round(w*s))),cv2.LINE_AA,4)
        if dep<2:
            for _ in range(9 if dep==0 else 3):
                i=int(r.uniform(.06,.80)*len(P));p=P[i];a=r.uniform(.35,1.0)*(1 if r.random()<.5 else -1);l=H*r.uniform(.06,.24)*(1 if dep==0 else .45);draw(path(p,p+np.array((math.sin(a)*l,math.cos(a)*l)),.13),w*.55,al*.62,dep+1)
    draw(path((x0,-20),(x1,y1),.10),4.2,1.,0);L_=np.maximum(M,K*.8);s=max(W,H)/1920;return np.clip(L_*1.2+cv2.GaussianBlur(L_,(0,0),5*s)*1.9+cv2.GaussianBlur(L_,(0,0),26*s)*2.2+cv2.GaussianBlur(cv2.resize(L_,(W//8,H//8),interpolation=cv2.INTER_AREA),(0,0),14*s).repeat(8,0).repeat(8,1)[:H,:W]*2.6 if H%8==0 and W%8==0 else L_*1.2+cv2.GaussianBlur(L_,(0,0),5*s)*1.9+cv2.GaussianBlur(L_,(0,0),26*s)*2.2,0,3)
def storm(I,q):
    W,H=q['W'],q['H'];V='v' if H>W else '';c=os.environ.get('PHOTO_CUT','long')
    if 'L' not in _b:_b['L']=cv2.imread(_d+f'key/j1L{V}_one.jpg')[:,:,::-1].astype(np.float32)/255;gx,gy=BOLT[V];_b['B']=_bolt(W,H,W*(gx+.10),W*gx,H*gy,7);y,x=np.mgrid[0:H,0:W].astype(np.float32);_b['G']=np.exp(-(((x/W-.72)/.34)**2+((y/H-.30)/.26)**2))[...,None]
    t=q['t'];S=[at_('j2+.9')] if c=='long' else [0.55,3.6]+([at_('q3+.9')] if t>6 else []);f=0;b=0;g=0
    for s0 in S:
        for d,a in((0,1.),(.36,.62)):
            e=t-s0-d
            if e>=0:f+=a*math.exp(-e*6.5);b+=a*math.exp(-e*11)
    F_=[at_('j1+.1'),at_('j1+2.3')] if c=='long' else []
    for s0 in F_:
        e=t-s0
        if e>=0:g+=.55*math.exp(-e*5)
    L_=_b['L'];f=min(1,f);I=I*(1-f)+L_*f
    if g>.01:I=I*(1+_b['G']*g*5.)+_b['G']*g*np.array((.05,.06,.09),np.float32)
    if b>.01:I=1-(1-np.clip(I,0,1))*(1-np.clip(_b['B'][...,None]*np.array((.80,.86,1.),np.float32)*min(1.1,b*1.3),0,1))
    return I
BOLT={'':(.40,.62),'v':(.49,.625)}
# ---- 砂時計の落ちる砂（1枚絵の上で、砂の筋だけ流す）: STR=(中心x, 上y, 下y, 幅)〔画面に対する割合〕 ----
STR=json.load(open(_d+'stream.json')) if os.path.exists(_d+'stream.json') else {}
def flow(n):
    def f(I,q):
        if n not in STR:return I
        W,H=q['W'],q['H'];cx,y0,y1,w=STR[n];cx*=W;y0*=H;y1*=H;w*=W;k='s'+n
        if k not in _b:r=np.random.default_rng(3);_b[k]=cv2.GaussianBlur(r.normal(size=(4096,64)).astype(np.float32),(0,0),sigmaX=1.0,sigmaY=5.)*4.6
        N=_b[k];a,b=int(cx-w*1.6),int(cx+w*1.6)+1;ya,yb=int(y0),int(y1);yy,xx=np.mgrid[ya:yb,a:b].astype(np.float32);h=(yy-y0)/H;v=(.62*q['t']*H+14*h*0+(yy)*0);s=W/1920
        m=cv2.remap(N,(xx-a)/s%62,((yy*.55-v*(1.+.0*h))/s)%4090,cv2.INTER_LINEAR);al=np.clip((w-np.abs(xx-cx))/(w*.25)+.5,0,1)*np.clip((yy-ya)/(6*s),0,1);R=I[ya:yb,a:b];lum=np.maximum(R.mean(2,keepdims=True),.03);R*=(1+.17*m*al)[...,None];I[ya:yb,a:b]=np.clip(R,0,1)
        if n!='g2':   # 山の斜面を、はねて転がる粒
            g=np.random.default_rng(11);n_=150;ph=g.random(n_);sp=g.uniform(.35,.9,n_);th=g.uniform(-1.5,1.5,n_);dr=g.uniform(.25,1.,n_);cl=g.uniform(.72,1.15,n_);sc=1. if n=='g3' else .24;u=(q['t']*sp+ph)%1;cy=np.floor(q['t']*sp+ph)
            for i in range(n_):
                h_=math.sin(cy[i]*12.9+i*7.1);a_=th[i]*(.6+.4*h_);ro=(u[i]**1.35*.15+.004)*dr[i]*W*sc;x=cx+ro*math.sin(a_);y=y1+ro*(.57+.16*math.cos(a_))-abs(math.sin(u[i]*9))*(1-u[i])*.006*H*sc
                k=min(1,(1-u[i])*4,u[i]*12)*.75;r_=max(1,int((1.9 if n=='g3' else .8)*s));X_,Y_=int(x),int(y);P_=I[Y_-r_:Y_+r_,X_-r_:X_+r_];P_+=(np.array((.90,.66,.40),np.float32)*cl[i]-P_)*k
        return I
    return f
def sandwind(I,q):   # 風に流れる砂のもや
    W,H=q['W'],q['H']
    if 'w' not in _b:r=np.random.default_rng(5);a=r.normal(size=(512,512)).astype(np.float32);a=cv2.GaussianBlur(np.tile(a,(1,2)),(0,0),sigmaX=26,sigmaY=5)+.35*cv2.GaussianBlur(np.tile(a[::-1],(1,2)),(0,0),sigmaX=7,sigmaY=1.6);_b['w']=a/a.std()
    y,x=np.mgrid[0:H,0:W].astype(np.float32);N=_b['w'];t=q['t'];m=0
    for f,v,k in((.28,150,.6),(.55,330,.5),(1.1,700,.28)):m=m+k*cv2.remap(N,((x*f+t*v)%1000),((y*f*1.4+f*900+6*np.sin(x*.004+t))%508),cv2.INTER_LINEAR)
    Z=q['Z'];d=cv2.GaussianBlur(cv2.dilate(np.clip(Z.reshape(H,W)/55,0,1),np.ones((27,27),np.uint8)),(0,0),5) if Z is not None else 1;al=np.clip(.42+.26*m,0,.88)*(.38+.62*d);al=al[...,None];return I*(1-al)+np.array((.80,.62,.44),np.float32)*al
OVER={'j1':storm,'g1':flow('g1'),'g2':flow('g2'),'g3':flow('g3'),'a3':sandwind}
