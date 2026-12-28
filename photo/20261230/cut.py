# 作品「いちばん古い光はどれ？ 冬の星空の旅」の割り・音。台本は lines.py（手順は pipeline/photo/PHOTO.md）
import os,sys,math
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lines import L,X
import numpy as np,cv2
E=[('0','s1',{}),('a2-.6','sk1',{}),('a3-.4','s2',{}),('a4-.4','sk8',{}),
('b1-1.3','p1',{}),('b3-.4','sk2',{}),('b4-.4','sk12',{}),('b5-.3','sk11',{}),
('c1-1.3','m1',{}),('c3-.2','m2',{}),('c4-.4','m4',{}),('c5-.4','m3',{}),('c6-.3','m5',{}),
('d1-1.3','u1',{}),('d3-.4','u2',{}),('d4-.4','u1',dict(rev=1)),('d5-.4','d1',dict(motes=.8)),
('e1-1.3','v3',dict(rev=1)),('e2-.4','v1',{}),('e3-.4','v2',{}),('e4-.6','v3',{}),('e5-.4','v1',dict(rev=1)),
('f1-1.2','l1',dict(span=(0,.7))),('f2-.4','sk12',{}),('f3-.4','l1',dict(span=(.55,1))),('f4-.4','s3',{}),
('g1-1.2','sk3',{}),('g2-.4','u4',{}),('g4-.4','sk9',{}),('g5-.4','g5',{}),('g6-.4','sk9',dict(rev=1)),
('h1-1.2','h1',{}),('h3-.4','h2',{}),('h5-.4','u2',dict(rev=1)),('h6-.4','h3',{}),
('i1-1.2','sk10',{}),('i2-.4','i1',{}),('i4-.4','i2',{}),
('j1-1.2','sk4',{}),('j2-.4','j2',{}),('j3-.4','j3',{}),('j4-.4','j2',dict(rev=1)),
('k1-1.2','sk8',dict(rev=1)),('k2-.4','sk5',{}),('k3-.4','k3',{}),('k4-.4','k4',{}),('k5-.4','k3',dict(rev=1)),
('l1-1.2','s2',dict(rev=1)),('l3-.5','l3',dict(fog=(.028,6,(.62,.67,.74),.93))),('l4-.4','sk6',{}),('l6-.4','p1',dict(rev=1)),('l7-.4','sk7',dict(span=(0,.5))),
('m1-1.2','sk7',dict(span=(.4,1))),('m2-.6','t1',{}),('m3-.4','t2',{}),('m4-.4','sk1',dict(rev=1)),('m5-.4','t1',dict(rev=1)),
('n1-1.2','s1',{}),('n2-.4','sk1',{}),('n3-.4','sk7',{}),('n4-.4','m1',dict(rev=1)),('n4+1.7','l1',dict(span=(.4,1))),('n4+3.9','i1',{}),('n4+6.3','k3',{}),('n5-.4','sk2',dict(rev=1)),('n6-.4','s2',{}),('n7-.4','s1',dict(rev=1))]
TI=[('a4+.4','a4$+1.6','いちばん古い光','今夜の空の、どこにある？','c'),('b3+2.6','b3$+.8','1等星の 約半分','日本から見えるもののうち、冬の星座にある数','l'),
('c2+1.2','c2$+.8','約1.3秒前','月','r'),('c5+.3','c5$+1.0','アスファルト','月の表面と、同じくらいの暗さ','l'),
('d1+1.0','d1$+.8','約8分前','太陽','l'),('d4+1.2','d4$+.9','数万年〜数十万年','中心から表面まで（推定の幅があります）','l'),
('e2+.4','e2$+.6','ボイジャー1号','1977年 打ち上げ','r'),('e4+.2','e4$+1.2','光で 1日','2026年11月 到達（約259億km）','l'),
('f2+2.6','f3$+.6','約8.6年前','シリウス','r'),('g2+1.2','g2$+.8','約700年前','ベテルギウス（鎌倉時代）','l'),('g3+1.0','g3$+1.0','太陽の 約700倍','右の小さな点が、太陽の大きさ','l'),
('g6+.6','g6$+1.0','約3300度 と 1万度以上','ベテルギウス と リゲル','c'),('h4+.4','h4$+.7','黄色い線','地球で見つかっていなかった元素','r'),('h5+1.8','h5$+.8','ヘリウム','「太陽」を意味するヘリオスから','l'),
('i2+1.0','i2$+.7','約440年前','すばる（戦国時代）','l'),('i3+1.8','i3$+.8','約1億歳','星としては、とても若い','l'),('i4+1.0','i4$+.9','2億年以上前','恐竜が現れたころ','r'),
('j2+1.0','j2$+.8','約1300年前','オリオン大星雲','l'),('k3+1.0','k3$+1.0','約250万年前','アンドロメダ銀河','l'),
('l4+.2','l4$-1','夜は、なぜ暗い？','','c'),('m3+4.0','m3$+.9','約1%','砂嵐のうち、宇宙から来ていた分','r'),
('n3+2.4','n3$+1.6','約138億年前','星と星のあいだの、暗闇','c')]
MU=[(0,'gentle'),('a4-.3','wonder'),('b1-1.4','bright'),('b4-.4','hush'),('c1-1.4','open'),('c3-.2','mystery'),('d1-1.4','grand'),('d3-.4','mystery'),('d5-.4','gentle'),('e1-1.4','wonder'),('e3-.4','open'),('e4-.4','hush'),('f1-1.3','gentle'),('g1-1.3','mystery'),('g4-.4','bright'),('h1-1.3','wonder'),('h6-.4','bright'),('i1-1.3','gentle'),('i4-.4','mystery'),('j1-1.3','grand'),('k1-1.3','wonder'),('k3-.4','open'),('l1-1.3','dark'),('l4-.3','grand'),('l6-.3','hush'),('m1-1.3','dark'),('m2-.5','mystery'),('m4-.3','wonder'),('n1-1.3','hush'),('n3-.2','finale'),('n5-.3','gentle')]
AM=[('wind',0,'c1-1',.7),('sea','c1-1.3','d5-.6',.30),('birds','d5-.5','e1-1.3',.6),('room','d5-.5','e1-1.3',1),('sea','e1-1.5','f1-1.2',.45),('wind','f1-1.3','g1-1.2',.7),('sea','g1-1.3','g5-.4',.30),('fire','g5-.5','g6-.3',.05),('room','h1-1.3','i1-1.2',1),('wind','i4-.6','j1-1.2',.8),('sea','j1-1.3','l1-1.2',.40),('wind','l1-1.3','l4-.4',.9),('sea','l4-.4','m2-.6',.4),('static','m2-.6','m4-.4',.030),('static','m5-.4','n1-1.2',.022),('wind','n1-1.3','n7$+3',.7)]
FX=[('a4+.4','sparkle',.7),('b3+2.6','ping',.6),('c2+1.2','ping',.6),('c3-.1','whoosh',.6),('d1-1.2','dive',.8),('e4+.2','hit',.5),('f2+2.6','ping',.6),('g2+1.2','hit',.45),('h4+.4','ping',.7),('h5+1.8','ping',.6),('i2+1.0','ping',.6),('i4+1.0','hit',.45),('j2-.3','whoosh',.6),('k3+1.0','hit',.45),('l4+4.','dive',.9),('m2-.6','knock',.5),('m3+4.0','ping',.7),('n3+2.4','bell',.5)]
by={l[0]:l for l in L+X}
def re_(i,new,after,cap=None):l=by[i];return(new,l[1],cap or l[2] or l[1],after,i)
def x_(i,after=None):l=by[i];return(i,l[1],l[2],l[3] if after is None else after)
_tkm=[('0.2','q1$+.3','砂嵐の中の 宇宙','昔のテレビに、映っていたもの','c'),('t2+1.0','t2$+.8','約1%','砂嵐のうち、宇宙から来ていた分','c'),('q2+2.6','q2$+.6','約138億年前','いちばん古い光','c')]
CUTS=dict(
 long=dict(lines=L,edl=E,titles=TI,pause=1.5,music=MU,amb=AM,sfx=FX),
 # 12:00 月の色
 short3=dict(start=.5,pause=1,tail=1.6,lines=[x_('o1'),x_('o2'),re_('c4','o4',.6,'月の表面は、実は|とても暗い色をしています。|はね返すのは、|届いた光の、|わずか1割ほど。'),re_('c6','o5',.6,'まわりの空が|真っ暗だから、|あんなに白く、|明るく見えるんですね。'),x_('o3')],
  edl=[(0,'m1v',{}),('o2-.3','m3v',{}),('o4-.3','m4v',{}),('o5-.3','m1v',dict(rev=1)),('o3-.3','m2v',{})],
  titles=[('0.2','o1$','満月の、本当の色','知っていますか？','c'),('o2+.1','o2$+.4','アスファルト','と同じくらいの暗さ','c'),('o4+4.0','o4$+.5','約1割','はね返す光','c')],
  music=[(0,'wonder'),('o2-.2','hush'),('o4-.3','open'),('o3-.3','gentle')],amb=[('wind',0,'o2',.6),('sea','o2','o3$+1',.3)],sfx=[('o2+.1','hit',.5),('o4+4.0','ping',.6)]),
 # 19:05 すばると恐竜
 short=dict(start=.5,pause=1,tail=1.6,lines=[x_('p1'),re_('i3','p5',.6,'すばるは、星としては、|とても若いんです。|生まれたのは、|およそ1億年前。'),re_('i4','p6',.6,'恐竜が地球に現れたのは、|2億年より、もっと前。'),x_('p2'),x_('p3')],
  edl=[(0,'i1v',{}),('p1+3.2','i2v',{}),('p5-.3','i1v',dict(rev=1)),('p6-.3','i2v',dict(rev=1)),('p3-.3','sk10v',{})],
  titles=[('0.2','p1$+.2','すばる と 恐竜','どっちが、先にいた？','c'),('p5+2.6','p5$+.5','約1億歳','すばるの年齢','c'),('p6+1.2','p6$+.5','2億年以上前','恐竜が現れたころ','c')],
  music=[(0,'mystery'),('p5-.2','wonder'),('p6-.2','hush'),('p3-.3','open')],amb=[('wind',0,'p3$+1.4',.7)],sfx=[('p1+3.2','hit',.4),('p5+2.6','ping',.6),('p6+1.2','ping',.6)]),
 # 21:00 砂嵐
 short2=dict(start=.6,pause=1,tail=1.8,lines=[x_('q1'),re_('m3','t2',.6,'ほとんどは、機械や、|身のまわりの電波による|もの。でも、そのうちの|およそ1%は、|宇宙から来ていました。'),re_('m4','t3',.6,'宇宙が始まって、|およそ38万年後。|初めて、まっすぐ|進めるようになった光です。'),x_('q2')],
  edl=[(0,'t1v',{}),('t2-.3','t2v',{}),('t3-.3','sk7v',{}),('q2-.3','t1v',dict(rev=1)),('q2+2.4','s1v',{})],titles=_tkm,
  music=[(0,'hush'),('t2-.2','mystery'),('t3-.3','wonder'),('q2-.3','finale')],amb=[('static',0,'t3',.030),('static','q2-.3','q2+2.6',.022),('wind','q2+2.4','q2$+1.4',.6)],sfx=[('q1+.2','knock',.4),('t2+1.0','ping',.6),('q2+2.6','bell',.5)]),
 # TikTok（1分以上）
 tiktok=dict(start=.6,pause=1.15,tail=1.4,lines=[x_('q1'),re_('m3','t2',.6,'ほとんどは、機械や、|身のまわりの電波による|もの。でも、そのうちの|およそ1%は、|宇宙から来ていました。'),re_('m4','t3',.7,'宇宙が始まって、|およそ38万年後。|初めて、まっすぐ|進めるようになった光です。'),re_('m5','t4',.7,'長い旅のあいだに|引き伸ばされて、|いまでは目に見えない|電波になり、|空のあらゆる方向から、|降りそそいでいます。'),re_('n2','t5',.6,'いちばん古い光は、|どの星でもありません。'),re_('n3','t6',.8,'星と星のあいだの、|暗闇。そこから届く、|およそ138億年前の|光です。'),x_('q2',.6),x_('q4')],
  edl=[(0,'t1v',{}),('t2-.3','t2v',{}),('t3-.3','j2v',{}),('t4-.3','s1v',{}),('t5-.3','sk1v',{}),('t6-.3','sk7v',{}),('q2-.3','t1v',dict(rev=1)),('q4-.4','s3v',{})],titles=_tkm,
  music=[(0,'hush'),('t2-.2','mystery'),('t3-.3','wonder'),('t5-.3','grand'),('q2-.3','hush'),('q4-.4','finale')],amb=[('static',0,'t3',.030),('wind','t4-.3','q2',.6),('static','q2-.3','q4-.3',.022),('wind','q4-.4','q4$+1.4',.6)],sfx=[('q1+.2','knock',.4),('t2+1.0','ping',.6),('t6+2.0','bell',.4)]),
)
# ---- 星空 ----
STARS=dict(s1=dict(az=142,mw=.75,amt=1.35,mlim=7.0),s2=dict(az=142,mw=.75,amt=1.35,mlim=7.0),s3=dict(az=142,mw=.55,amt=1.),p1=dict(az=135,mw=.6,tw=.75,amt=1.35,mlim=7.0),l1=dict(az=135,mw=.7,amt=1.35,mlim=7.0),i2=dict(az=60,ls=250,mw=.8,amt=1.6,tw=.2,ext=.10,mlim=7.2),v1=dict(az=20,flat=True,tw=0,mw=.28,amt=1.35),v2=dict(az=20,flat=True,tw=0,mw=.28,amt=1.35),v3=dict(az=20,flat=True,tw=0,mw=.28,amt=1.35))
e_=lambda u:u*u*(3-2*u);li=lambda a,b,u:a+(b-a)*u
def tele(p,q,l0,l1,r=0):   # 寄っていく
    return lambda u:(li(p[0],q[0],e_(u)),li(p[1],q[1],e_(u)),l0*(l1/l0)**e_(u),r)
K=dict(az=150,mw=1.15,gain=1.35,mlim=7.1)
BG=((.050,.072,.120),(.018,.027,.054))
SKY=dict(
 sk1=dict(cam=lambda u:(152-8*u,41+5*u,23+2*u,0),vcam=lambda u:(148-6*u,43+3*u,27+2*u,0),sky=K,bg=BG),
 sk2=dict(cam=lambda u:(142-12*u,55+3*u,16.5+1.5*u,0),sky=K,bg=BG),
 sk8=dict(cam=lambda u:(95+16*u,42+4*u,22,0),sky=dict(K,mw=1.),bg=BG),
 sk3=dict(cam=tele((143,46.5),(129.5,49.6),46,170),sky=K,bg=BG),
 sk9=dict(cam=lambda u:(142.5,46.2,58+8*u,4*u-2),sky=dict(K,size=1.35,gain=1.3),bg=BG),
 sk4=dict(cam=tele((142,46),(144.9,42.6),52,300),sky=dict(K,size=1.2),bg=BG),
 sk5=dict(cam=tele((300,48),(293.1,52.7),32,260),sky=dict(K,gain=1.2),bg=BG),
 sk6=dict(cam=lambda u:(150+8*u,44,22,0),sky=K,bg=BG),
 sk7=dict(cam=tele((168,40),(186,47),30,85),sky=dict(K,mw=.3),bg=((.016,.022,.040),(.006,.008,.018))),
 sk10=dict(cam=tele((184,66),(188.3,77.6),30,230),sky=dict(K,size=1.2),bg=BG),
 sk11=dict(cam=lambda u:(134.9+.6*(u-.5),23.6+.3*(u-.5),420,0),sky=dict(K,mw=0,tw=1.3,size=3.0,gain=1.25),bg=BG),
 sk12=dict(cam=tele((141,34),(135.2,25.5),30,62),sky=dict(K,size=1.3,tw=.6),bg=BG),
)
def proj(q,az,alt,az0=150):
    a,h=math.radians(az-az0),math.radians(alt);d=np.array([math.sin(a)*math.cos(h),math.cos(a)*math.cos(h),math.sin(h)])@np.asarray(q['M'],float)[:3,:3];f=q['lens']/36*max(q['W'],q['H']);return (q['W']/2-f*d[0]/d[2],q['H']/2+f*d[1]/d[2],f) if d[2]<-.05 else None
def fuzz(az,alt,parts):   # 星雲・銀河のにじみ: parts=(大きさ度,明るさ,色,つぶれ,向き)
    def g(I,q):
        p=proj(q,az,alt)
        if not p:return I
        y,x=np.mgrid[0:q['H'],0:q['W']].astype(np.float32);x-=p[0];y-=p[1]
        for s,b,c,e,a in parts:
            r=math.radians(s)*p[2];X,Y=x*math.cos(a)+y*math.sin(a),(-x*math.sin(a)+y*math.cos(a))/e;v=np.exp(-(np.hypot(X,Y)/r)**1.1)*b*min(1.,.35+p[2]/9000);I=I+v[...,None]*np.array(c,np.float32)
        return I
    return g
_f={}
def fill(I,q):   # 星がどんどん増えて、空がうまっていく
    if 'n' not in _f:
        g=np.random.default_rng(3);n=260000;_f['n']=(g.uniform(-.75,.75,n),g.uniform(-.55,.55,n),g.random(n),g.random(n))
    x,y,k,m=_f['n'];W,H=q['W'],q['H'];t=q['u'];a=max(0,(t-.18)/.72);f=(a**2.3)*1.0;s=k<f;z=1+.10*t;X=((x[s]*z)+.5)*W;Y=((y[s]*z)+.5)*H;o=(X>1)&(X<W-2)&(Y>1)&(Y<H-2);X,Y,b=X[o],Y[o],(.10+.75*m[s][o]**3)*np.clip((f-k[s][o])/.02,0,1)
    P=np.zeros((H,W),np.float32);i,j=X.astype(int),Y.astype(int);u,v=X-i,Y-j
    for di,dj,w in((0,0,(1-u)*(1-v)),(1,0,u*(1-v)),(0,1,(1-u)*v),(1,1,u*v)):P+=np.bincount((j+dj)*W+i+di,b*w,W*H).reshape(H,W).astype(np.float32)
    G=cv2.GaussianBlur(P,(0,0),.85)*2.6+cv2.GaussianBlur(P,(0,0),6)*.5*a;w=max(0,(t-.66)/.34)**1.25*.93;return 1-(1-np.minimum(I,1))*np.exp(-G)[...,None]*(1-w)
import json as _j
_q=os.path.dirname(os.path.abspath(__file__))+'/tvq.json';TVQ=_j.load(open(_q)) if os.path.exists(_q) else None
def tvscreen(I,q):   # 砂嵐を画面の面にはる（毎コマ変わる）
    H,W=q['H'],q['W'];fr=int(q['t']*30);r=np.random.default_rng(fr);h,w=232,310;N=r.random((h,w)).astype(np.float32);N=cv2.GaussianBlur(N,(3,1),.8);N=np.clip((N-.5)*2.1+.44,0,1)**1.5;y=np.linspace(0,1,h)[:,None];N*=1+.16*np.sin(2*np.pi*(y*1.3-q['t']*.45));b=(q['t']*.21)%1.4-.2;N+=.16*np.exp(-((y-b)/.05)**2);N=cv2.resize(N,(1240,928),interpolation=cv2.INTER_LINEAR);N*=(.80+.20*np.cos(np.arange(928)*2*np.pi/4))[:,None];gx,gy=np.meshgrid(np.linspace(-1,1,1240),np.linspace(-1,1,928));N*=1-.32*(gx**2+gy**2)*.7
    m=np.asarray(q['M'],float);R,c=m[:3,:3],m[:3,3];f=q['lens']/36*max(W,H);P=[]
    for p in TVQ:d=(np.array(p)-c)@R;P.append((W/2-f*d[0]/d[2],H/2+f*d[1]/d[2]))
    A=cv2.getPerspectiveTransform(np.float32([(0,0),(1239,0),(1239,927),(0,927)]),np.float32(P));S=cv2.warpPerspective(N,A,(W,H),flags=cv2.INTER_AREA)
    k=np.clip((I[...,1]-.30)/.25,0,1)[...,None];k=k*(cv2.warpPerspective(np.ones((928,1240),np.float32),A,(W,H))[...,None]);S=cv2.GaussianBlur(S,(0,0),.7)
    fl=1+.05*(r.random()-.5);col=np.array((.86,.94,1.04),np.float32);return I*fl*(1-k)+(S[...,None]*col*1.02+.03)*k
OVER=dict(sk4=fuzz(145.05,42.42,((.30,.34,(1,.62,.66),.8,.5),(.09,.45,(.95,.95,1),.9,0))),sk5=fuzz(293.1,52.7,((.85,.16,(.92,.93,1),.30,1.0),(.22,.36,(1,.94,.84),.55,1.0),(.05,.40,(1,.93,.82),.8,1.0))),sk6=fill,t1=tvscreen,t2=tvscreen)
EDGE=dict(v1=9,v2=9,v3=7,u4=9,m2=9,m5=9,s1=7,s2=7,h3=9,l3=5)
SMOOTH={}
SKYCLIP=('m2','m5','u1','u4')
ONE=dict(h1=(1.02,1.13,.02),h2=(1.02,1.14,-.02),h3=(1.12,1.02,.02),g5=(1.02,1.14,-.015),i1=(1.02,1.14,.02),k3=(1.03,1.15,-.02),j2=(1.02,1.14,.02),j3=(1.03,1.18,-.02))
TIME={}
