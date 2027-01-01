# 砂粒のアップ: which = mix(浜の砂) star(星砂) green(かんらん石) white(サンゴの砂) ash(汚れた砂) desert(丸い砂漠の砂)。単位 1=1cm
from common import *
which=sys.argv[1];s=reset();rg=np.random.default_rng(11);random.seed(5);d=.062
hdri('studio_small_09','2k',.35,rot=40);s.cycles.max_bounces=10;s.cycles.transmission_bounces=8;s.cycles.sample_clamp_indirect=4
Q=lambda a,b,tr=.9:gmat('qz',((0,a),(1,b)),trans=tr,rough=.07,bump=.12,ior=1.54,mk=.36)
h0=lambda x,y:.10*np.sin(x*1.1+.6)*np.cos(y*.9)+.05*np.sin(x*2.7+y*1.7)+.06*y*.5
if which in('mix','ash'):
    mats=[(Q((.93,.90,.84),(.88,.70,.46)),.42),(gmat('fel',((0,(.80,.70,.56)),(.6,(.78,.52,.34)),(1,(.86,.82,.76))),rough=.45,sss=.1),.29),(gmat('dk',((0,(.018,.016,.016)),(1,(.10,.055,.035))),rough=.28),.05),(gmat('wh',((0,(.88,.86,.82)),(1,(.93,.90,.86))),rough=.5,sss=.15),.16)]
    G=[grain(i*7+j,m,.35+.4*random.random(),4,(random.uniform(1,1.35),1,random.uniform(.7,1))) for i,(m,w) in enumerate(mats) for j in range(5)];W=[w/5 for m,w in mats for j in range(5)]
if which=='green':
    mats=[(gmat('ol',((0,(.20,.36,.03)),(.5,(.42,.56,.07)),(1,(.60,.66,.16))),trans=.82,rough=.07,bump=.10,ior=1.67,mk=.28),.86),(gmat('dk',((0,(.014,.013,.014)),(1,(.07,.05,.04))),rough=.3),.10),(gmat('wh',((0,(.80,.76,.66)),(1,(.86,.84,.78))),rough=.5),.04)]
    G=[grain(i*9+j+40,m,.3+.4*random.random(),4,(random.uniform(1,1.3),1,random.uniform(.75,1))) for i,(m,w) in enumerate(mats) for j in range(6)];W=[w/6 for m,w in mats for j in range(6)]
if which=='desert':
    mats=[(Q((.90,.52,.22),(.86,.66,.40),.55),.6),(gmat('fe',((0,(.66,.30,.10)),(1,(.80,.52,.28))),rough=.5,sss=.1),.4)]
    G=[grain(i*9+j+70,m,.97,4,(random.uniform(1,1.12),1,random.uniform(.88,1))) for i,(m,w) in enumerate(mats) for j in range(6)];W=[w/6 for m,w in mats for j in range(6)];d=.050
if which=='star':d=.050
if which in('white','star'):
    cm=gmat('co',((0,(.90,.84,.72)),(.5,(.93,.89,.80)),(1,(.90,.74,.60))),rough=.55,bump=.5,sss=.25);c2=gmat('co2',((0,(.94,.92,.87)),(1,(.90,.86,.78))),rough=.35,sss=.25)
    G=[grain(j+90,cm if j%2 else c2,.55+.4*random.random(),4,(random.uniform(1,1.7),1,random.uniform(.55,1))) for j in range(10)];W=[1]*10
def star(seed,m):   # 星砂: ふくらんだ円盤＋5〜7本のとげ
    r=random.Random(seed);k=r.choice((5,5,6,6,7));A=[(2*math.pi*(i+r.uniform(-.13,.13))/k,r.uniform(.78,1.08),r.uniform(-.18,.18)) for i in range(k)];sd=seed*1.9
    def f(v):
        d_=v.normalized();a=math.atan2(d_.y,d_.x);e=math.hypot(d_.x,d_.y);R=.40
        for a0,l,tz in A:
            z_=d_.z-tz*.5;c=math.cos(a-a0)*e;sn=math.sqrt(max(0,(math.sin(a-a0)*e)**2+z_*z_)) if c>0 else 9
            R=max(R,.40+(l-.40)*math.exp(-(sn/.19)**2)**1.15)
        R*=1+.035*nf(d_.x*5+sd,d_.y*5,d_.z*5,3);z=d_.z*R*(.78 if R<.45 else .78+.25*(R-.45));return Vector((d_.x*R,d_.y*R,z))*.62
    o=ico('st',1,6,m,f);o.hide_render=True;return o
P=packed(rg,-3.4,3.4,-1.9,6.5,d,h0,3);S=d*rg.lognormal(.10,.22,len(P))*1.18;scatter(G,P,S,rg,wt=W)
bm,t,o=nt('base');p=prin(t,Roughness=.9);p.inputs['Base Color'].default_value=(*{'green':(.10,.13,.03),'desert':(.35,.17,.06)}.get(which,(.40,.30,.19)),1);t.links.new(p.outputs[0],o.inputs[0]);field(lambda X,Y:h0(X,Y)-d*1.9,-5,5,-3,9,60,60,bm)
if which=='star':
    m,t,o=nt('stm');p=prin(t,Roughness=.5);g=N(t,'TexCoord');v=N(t,'TexVoronoi',Scale=17,feature='SMOOTH_F1');v.inputs['Smoothness'].default_value=.5;t.links.new(g.outputs['Object'],v.inputs['Vector']);oi=N(t,'ObjectInfo');r=ramp(t,(0,(.90,.80,.60)),(.5,(.93,.87,.74)),(1,(.90,.66,.44)));t.links.new(oi.outputs['Random'],r.inputs[0]);r2=ramp(t,(0,(.55,.45,.34)),(.35,(1.05,1.03,1)));t.links.new(v.outputs['Distance'],r2.inputs[0]);mx=N(t,'Mix',data_type='RGBA',blend_type='MULTIPLY');mx.inputs[0].default_value=.9;t.links.new(r.outputs[0],mx.inputs[6]);t.links.new(r2.outputs[0],mx.inputs[7]);t.links.new(mx.outputs[2],p.inputs['Base Color']);b=N(t,'Bump');b.inputs['Strength'].default_value=.6;b.inputs['Distance'].default_value=.03;t.links.new(v.outputs['Distance'],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal']);p.inputs['Subsurface Weight'].default_value=.25;p.inputs['Subsurface Radius'].default_value=(.2,.15,.1);t.links.new(p.outputs[0],o.inputs[0])
    ST=[star(i+1,m) for i in range(9)];P=[]
    for _ in range(6000):
        x,y=rg.uniform(-2.3,2.3),rg.uniform(-1.3,4)
        if all((x-a)**2+(y-b)**2>.25**2 for a,b in P):P.append((x,y))
        if len(P)>260:break
    P=np.array(P);P=np.c_[P,h0(P[:,0],P[:,1])+.06+rg.uniform(0,.03,len(P))];scatter(ST,P,rg.uniform(.27,.40,len(P)),rg,flat=.86)
if which=='ash':
    m,t,o=nt('ash');p=prin(t,Roughness=1);oi=N(t,'ObjectInfo');r=ramp(t,(0,(.10,.10,.10)),(.6,(.42,.41,.40)),(1,(.66,.65,.63)));t.links.new(oi.outputs['Random'],r.inputs[0]);t.links.new(r.outputs[0],p.inputs['Base Color']);t.links.new(p.outputs[0],o.inputs[0])
    F=[]
    for i in range(7):
        o=ico('af',1,4,m,lambda v,i=i:Vector((v.x*(1+.5*nf(v.x*2+i,v.y*2,v.z*2)),v.y*(.8+.5*nf(v.x*2,v.y*2+i,v.z*2)),v.z*.16+.16*nf(v.x*2+i*3,v.y*2,0)))*.5);o.hide_render=True;F.append(o)
    n=800;x,y=rg.normal(.1,.8,n),rg.normal(.7,.8,n);P=np.c_[x,y,h0(x,y)+.03+rg.uniform(0,.03,n)];scatter(F,P,rg.lognormal(-2.75,.45,n),rg,flat=.6)
light('AREA',(-2.6,3.4,2.0),(0,.5,0),{'white':170,'star':150,'desert':230}.get(which,300),.8,(1,.84,.62));light('AREA',(2.8,-.6,2.6),(0,.5,0),46,1.4,(.72,.86,1));
A=dict(loc=(-.55,-2.2,1.05),to=(-.05,.35,.02),lens=62,fstop=.9,focus=2.62);B=dict(loc=(.35,-1.95,.86),to=(.10,.40,.04),lens=62,fstop=.9,focus=2.42)
n=dict(mix='b1',star='c1',green='c6',white='c5',ash='e3',desert='k4')[which]
c={n:dict(cam=move(A,B),vcam=move(dict(A,loc=(-.3,-2.5,1.5),to=(0,.25,0),lens=56,focus=3.1),dict(B,loc=(.2,-2.2,1.25),to=(0,.25,.02),lens=56,focus=2.75)),keys=4)}
if which=='mix':c['b2']=dict(cam=move(dict(loc=(.5,-1.25,.62),to=(.15,.2,.05),lens=70,fstop=1.7,focus=1.53),dict(loc=(.1,-1.15,.50),to=(.0,.2,.05),lens=70,fstop=1.7,focus=1.42)),keys=4)
if which=='star':
    c['c1']=dict(cam=move(dict(loc=(-.5,-1.75,2.0),to=(-.05,.25,0),lens=58,fstop=1.5,focus=2.75),dict(loc=(.3,-1.55,1.8),to=(.05,.25,0),lens=58,fstop=1.5,focus=2.5)),vcam=move(dict(loc=(-.3,-1.7,2.5),to=(0,.2,0),lens=52,fstop=1.5,focus=3.1),dict(loc=(.2,-1.5,2.2),to=(0,.2,0),lens=52,fstop=1.5,focus=2.75)),keys=4)
    c['c2']=dict(cam=move(dict(loc=(.5,-.75,1.15),to=(.22,.15,.05),lens=64,fstop=1.8,focus=1.30),dict(loc=(.05,-.70,1.05),to=(.10,.15,.05),lens=64,fstop=1.8,focus=1.20)),vcam=move(dict(loc=(.4,-.8,1.5),to=(.2,.15,.05),lens=56,fstop=1.8,focus=1.66),dict(loc=(.05,-.75,1.35),to=(.10,.15,.05),lens=56,fstop=1.8,focus=1.5)),keys=4)
os.environ['PHOTO_W']='.74';os.environ['PHOTO_SPP']='17'
if VERT:
    for q in c.values():q['keys']=3
shoot('m',c,spp=40,exposure={'star':.35,'green':.35,'mix':.25}.get(which,.1))
