import sys,os;sys.path.insert(0,os.environ['PHOTO_LIB'])
from mz import *
s=reset();hdri('forest_slope','2k',1.0,rot=200);random.seed(5)
# サトイモの葉。r,a → 葉の形
def leaf_xy(r,a):
    a0=a;k=1-.18*math.cos(a)  # 先(+y)がとがる
    q=math.sin(a);R=.15*(1+.55*max(0,q)**3 +.1*max(0,-q))*(1-.55*math.exp(-((a+math.pi/2)/.23)**2))
    return R*r*math.cos(a),R*r*q*1.05
VEIN=[math.pi/2]+[math.pi/2+sg*b for sg in(-1,1) for b in(.55,1.05,1.6,2.2,2.72)]
def hz(x,y):
    r=math.hypot(x,y);a=math.atan2(y,x);h=-.055*(r/.2)**2+.10*x*x*4
    v=0
    for b in VEIN:
        d=(a-b+math.pi)%(2*math.pi)-math.pi
        if abs(d)<1:v+=math.exp(-(d*r/(.0016+.004*max(0,.2-r)))**2)*(1-r/.3)
    h+=-.0022*min(1,v)+.004*math.sin(a*11+.5)*(r/.2)**2+noise.noise(Vector((x*25,y*25,1)))*.0018
    return h
nr,na=260,900;V=[];F=[];UV=[]
for i in range(nr+1):
    for j in range(na):
        a=-math.pi/2+2*math.pi*j/na;x,y=leaf_xy(max(1e-4,i/nr),a if a<=math.pi else a-2*math.pi);V.append((x,y,hz(x,y)))
for i in range(nr):
    for j in range(na):
        k=(j+1)%na;F.append((i*na+j,(i+1)*na+j,(i+1)*na+k,i*na+k))
m,t,o=nt('leaf');p=prin(t,Roughness=.42);tr=N(t,'BsdfTranslucent');mx=N(t,'MixShader');mx.inputs[0].default_value=.33
at=N(t,'Attribute',attribute_name='vein');nz=N(t,'TexNoise',Scale=90,Detail=6);nc=N(t,'TexNoise',Scale=14,Detail=4);vo=N(t,'TexVoronoi',Scale=1100);vo.feature='DISTANCE_TO_EDGE'
co=N(t,'TexCoord')
for q in(nz,nc,vo):t.links.new(co.outputs['Object'],q.inputs['Vector'])
r=ramp(t,(.3,(.018,.075,.016)),(.7,(.05,.15,.03)));t.links.new(nc.outputs[0],r.inputs[0])
a=N(t,'Mix',data_type='RGBA');t.links.new(at.outputs['Fac'],a.inputs[0]);t.links.new(r.outputs[0],a.inputs[6]);a.inputs[7].default_value=(.17,.30,.09,1)
t.links.new(a.outputs[2],p.inputs['Base Color']);hs=N(t,'HueSaturation');hs.inputs['Value'].default_value=2.4;hs.inputs['Saturation'].default_value=1.2;t.links.new(a.outputs[2],hs.inputs['Color']);t.links.new(hs.outputs[0],tr.inputs[0])
b=N(t,'Bump');b.inputs['Strength'].default_value=.16;b.inputs['Distance'].default_value=.0004
ad=N(t,'Math',operation='MULTIPLY_ADD');t.links.new(nz.outputs[0],ad.inputs[0]);ad.inputs[1].default_value=.5;cl=ramp(t,(0,(0,0,0)),(.12,(1,1,1)));t.links.new(vo.outputs[0],cl.inputs[0]);t.links.new(cl.outputs[0],ad.inputs[2]);t.links.new(ad.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal'])
t.links.new(p.outputs[0],mx.inputs[1]);t.links.new(tr.outputs[0],mx.inputs[2]);t.links.new(mx.outputs[0],o.inputs[0])
L=mesh('leaf',V,F,m);va=L.data.attributes.new('vein','FLOAT','POINT')
for i,v in enumerate(V):
    x,y,_=v;rr=math.hypot(x,y);aa=math.atan2(y,x);q=0
    for c in VEIN:
        d=(aa-c+math.pi)%(2*math.pi)-math.pi
        if abs(d)<1:q+=math.exp(-(d*rr/(.0009+.0022*max(0,.2-rr)))**2)
    # 細い脈
    f=math.sin(aa*11);q+=.35*math.exp(-((rr*60+3*abs(math.sin(aa*5.5)))%1-.5)**2/.004)*(.4)
    va.data[i].value=min(1,q)
W=glass('w',1.333,(.985,.995,.99))
def drop(q): # つぶれた水玉（接触角 約150°）
    def f(v):
        v=v.copy();v.z=max(v.z,-.80)*1.0;return Vector((v.x,v.y,v.z*.93))
    return f
dd=ico('d',1,5,W,drop(0));dd.hide_render=True;ds=ico('ds',1,3,W,drop(0));ds.hide_render=True
def nrm(x,y,e=.004):return Vector((hz(x-e,y)-hz(x+e,y),hz(x,y-e)-hz(x,y+e),2*e)).normalized()
def sit(o,x,y,q):
    n=nrm(x,y);R=n.to_track_quat('Z','Y').to_matrix().to_4x4();fl=1-min(.22,q*28);o.matrix_world=Matrix.Translation(Vector((x,y,hz(x,y)))+n*q*.745*fl)@R@Matrix.Diagonal((q*(1+.35*(1-fl)),q*(1+.35*(1-fl)),q*fl,1))
Q=[]
HERO=[(.012,.028,.0078),(-.030,.052,.0052),(.043,.066,.0043),(-.010,.0,.0036),(.030,-.004,.0050),(-.047,.012,.0061),(.005,.078,.0047),(.062,.024,.0036)]
for h in HERO:Q.append(h)
for i in range(4000):
    a=random.uniform(0,6.283);r=random.random()**.5*.95;x,y=leaf_xy(r,a);q=.0006+.0026*random.random()**5+(.0014 if random.random()<.06 else 0)
    if all((x-X)**2+(y-Y)**2>((q+Z)*1.12)**2 for X,Y,Z in Q):Q.append((x,y,q))
    if len(Q)>720:break
hero=[]
for i,(x,y,q) in enumerate(Q):
    o=put(dd if q>.0025 else ds,(0,0,0))[0];sit(o,x,y,q);hero.append(o)
# 茎と、うしろの植物
st=lathe('stem',[(.0045,-.5),(.0045,-.006),(.003,0),(0,0)],m,24);st.location=(0,0,-.003)
an=imp('anthurium_botany_01')+imp('calathea_orbifolia_01');fe=imp('fern_02')
for i in range(60):
    a=random.uniform(0,6.283);r=random.uniform(.28,1.6);put(random.choice(an+fe),(r*math.cos(a),r*math.sin(a),random.uniform(-.75,-.42)),random.random()*6.28,random.uniform(.8,1.4),center=True)
grid('soil',8,8,1,1,pbr('forrest_ground_01',sc=1.5,wet=.5),loc=(0,0,-.8))
light('SUN',(-3,5,4),(0,0,0),3.4,1.5,(1,.95,.85))
# 転がる水玉
def roll(u,k):
    T=max(0,min(1,(u-.12)/.7));e=T*T*(3-2*T)*.55+.45*T*T;x=.012+e*.052+.006*math.sin(e*5);y=.028+e*.085;sit(hero[0],x,y,.0078*(1+.05*math.sin(u*40)*T*(1-T)*4))
cuts=dict(
 c2=dict(cam=move(dict(loc=(-.055,-.13,.105),to=(.004,.028,-.004),lens=70,fstop=5.6,focus=.195),dict(loc=(.02,-.12,.085),to=(.008,.03,-.003),lens=70,fstop=5.6,focus=.172)),keys=4),
 c2b=dict(cam=move(dict(loc=(.03,-.045,.03),to=(.012,.028,.004),lens=60,fstop=8,focus=.072),dict(loc=(.045,-.035,.028),to=(.012,.028,.004),lens=60,fstop=8,focus=.068)),keys=4),
 c4=dict(cam=move(dict(loc=(.0,-.055,.075),to=(.026,.055,-.002),lens=46,fstop=6.3,focus=.128),dict(loc=(.012,-.045,.072),to=(.034,.066,-.004),lens=46,fstop=6.3,focus=.128)),nk=87,anim=True,pre=roll,res=.6,spp=24),
 c5=dict(cam=move(dict(loc=(.2,-.30,.16),to=(0,.04,-.02),lens=50,fstop=4,focus=.40),dict(loc=(.05,-.33,.17),to=(0,.05,-.02),lens=50,fstop=4,focus=.40)),keys=4),
)
shoot('l',cuts,spp=48)
