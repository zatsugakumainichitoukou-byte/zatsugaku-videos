import sys,os;sys.path.insert(0,os.environ['PHOTO_LIB'])
from mz import *
s=reset();hdri('brown_photostudio_02','1k',.003);random.seed(15);nf=lambda x,y,z,o=5:noise.fractal(Vector((x,y,z)),1,2.1,o)
R=pbr('rock_wall_13',sc=2.2,box=True,wet=.6,nor=1.6);G=pbr('dry_riverbed_rock',sc=1.6,disp=.05,wet=.75)
def tun(a,y):
    c,q=math.cos(a),math.sin(a);k=(abs(c)**2.7+abs(q)**2.7)**(-1/2.7);v=nf(c*1.6+3,q*1.6,y*.55,6)*.30+.12*abs(nf(c*4,q*4,y*1.6,4));r=k*(1+v);x=1.9*r*c+.5*math.sin(y*.16);return x,1.35+1.55*r*q
V=[];F=[];ny,na=360,260
for j in range(ny):
    y=-3+27*j/(ny-1)
    for i in range(na):x,z=tun(2*math.pi*i/na,y);V.append((x,y,z))
for j in range(ny-1):
    for i in range(na):k=(i+1)%na;F.append((j*na+i,j*na+k,(j+1)*na+k,(j+1)*na+i))
mesh('t',V,F,R)
grid('fl',6,28,160,620,G,lambda x,y:.02+.05*nf(x*.8,y*.8,1),(0,10.5,0))
W=glass('w',1.333,(.93,.96,.95));grid('pd',4.6,26,2,2,W,None,(0,10.5,.045))
for x in(-.5,.5): # レール
    m,t,o=nt('st');p=prin(t,Metallic=1,Roughness=.42);p.inputs['Base Color'].default_value=(.24,.17,.12,1);t.links.new(p.outputs[0],o.inputs[0])
    V=[];pr=[(-.03,0),(.03,0),(.03,.012),(.008,.02),(.008,.06),(.025,.068),(.025,.09),(-.025,.09),(-.025,.068),(-.008,.06),(-.008,.02),(-.03,.012)]
    for j in range(100):
        y=-3+27*j/99;V+=[(x+.5*math.sin(y*.16)+a,y,.07+b) for a,b in pr]
    mesh('r',V,[(j*12+i,j*12+(i+1)%12,(j+1)*12+(i+1)%12,(j+1)*12+i) for j in range(99) for i in range(12)],m,False)
wd=pbr('brown_planks_03',sc=.9,box=True) if os.path.exists(AS+'brown_planks_03') else pbr('wood_table_001',sc=.9,box=True,rough=.5)
def beam(a,b,w):
    a,b=Vector(a),Vector(b);d=(b-a);o=mesh('bm',[(x*w/2,y*w/2,z*d.length) for z in(0,1) for x,y in((-1,-1),(1,-1),(1,1),(-1,1))],[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7),(3,2,1,0)],wd,False);o.matrix_world=Matrix.Translation(a)@d.to_track_quat('Z','Y').to_matrix().to_4x4();md=o.modifiers.new('b','BEVEL');md.width=.012
for j in range(32):y=-2+j*.8;c=.5*math.sin(y*.16);beam((c-.85,y,.05),(c+.85,y,.05),.13)
for y in(3.5,7.5,11.5,15.5,19.5):c=.5*math.sin(y*.16);beam((c-1.45,y,0),(c-1.3,y,2.5),.2);beam((c+1.45,y,0),(c+1.3,y,2.5),.2);beam((c-1.6,y,2.55),(c+1.6,y,2.55),.2)
def lamp(y,e):
    c=.5*math.sin(y*.16);l=light('POINT',(c+.9,y,2.25),(0,0,0),e,.05,(1,.70,.38));m,t,o=nt('lm');x=N(t,'Emission',Strength=60);x.inputs[0].default_value=(1,.72,.40,1);t.links.new(x.outputs[0],o.inputs[0]);ico('b',.035,3,m,None,(c+.9,y,2.25))
for y,e in((1.6,110),(5.6,190),(9.6,230),(13.6,260),(17.6,300)):lamp(y,e)
light('SPOT',(-.2,-1.5,1.7),(.2,6,1.2),700,60,(.80,.90,1))
# 割れ目の壁（別の場所）
ox=50.;S=[]
def wal(x,y): # x,z 平面
    c=x-.05*math.sin(y*3.1)-.035*nf(y*2.3,1,1,4);w=.016+.010*nf(y*4,5,5,3);d=.075*math.exp(-(c/w)**2);return .14*nf(x*1.3,y*1.3,2,6)+.05*abs(nf(x*4,y*4,7,5))-d
wm=pbr('dark_rock',sc=1.7,disp=.09,wet=.35,nor=1.5,tint=(1.,.86,.72));t=wm.node_tree;p=t.nodes[wm['p']];p.inputs['Coat Weight'].default_value=.7;p.inputs['Coat Roughness'].default_value=.04
nz=N(t,'TexNoise',Scale=30,Detail=5);co=N(t,'TexCoord');mp=N(t,'Mapping');mp.inputs['Scale'].default_value=(1,.25,1);t.links.new(co.outputs['Object'],mp.inputs[0]);t.links.new(mp.outputs[0],nz.inputs['Vector']);b=N(t,'Bump');b.inputs['Strength'].default_value=.3;b.inputs['Distance'].default_value=.01;t.links.new(nz.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Coat Normal'])
w=grid('wl',3.4,2.6,680,520,wm,wal);w.matrix_world=Matrix.Translation((ox,0,1.1))@Matrix.Rotation(math.pi/2,4,'X')
def wp(x,z):return Vector((ox+x,-wal(x,z-1.1),z))
D1=ico('d',1,4,W);D1.hide_render=True
for i in range(420):
    z=random.uniform(.35,2.0);y=z-1.1;c=.05*math.sin(y*3.1)+.035*nf(y*2.3,1,1,4);x=c+random.gauss(0,.045)+(random.uniform(-.5,.5) if random.random()<.3 else 0);q=random.uniform(.0012,.0036)*(1.5 if random.random()<.1 else 1);o=put(D1,(0,0,0))[0];o.matrix_world=Matrix.Translation(wp(x,z)+Vector((0,-.024,0)))@Matrix.Diagonal((q,q*.6,q*random.uniform(1.1,1.9),1))
light('AREA',(ox-1.1,-.9,1.9),(ox,0,1.1),75,.25,(1,.80,.55));light('AREA',(ox+1.0,-.5,.7),(ox,0,1.1),34,.2,(.6,.8,1))
cuts=dict(
 f1=dict(cam=move(dict(loc=(-.25,-1.9,1.35),to=(.35,6,1.15),lens=26,fstop=5.6,focus=5),dict(loc=(.05,1.2,1.25),to=(.6,9,1.15),lens=26,fstop=5.6,focus=5)),keys=4),
 f2=dict(cam=move(dict(loc=(ox-.35,-1.15,1.25),to=(ox+.02,0,1.12),lens=46,fstop=4,focus=1.12),dict(loc=(ox+.12,-1.0,1.18),to=(ox+.02,0,1.08),lens=46,fstop=4,focus=.95)),keys=4),
 f3=dict(cam=move(dict(loc=(ox-.10,-.34,1.32),to=(ox+.0,0,1.24),lens=60,fstop=6.3,focus=.32),dict(loc=(ox+.06,-.33,1.18),to=(ox+.01,0,1.10),lens=60,fstop=6.3,focus=.30)),keys=4),
 f4=dict(cam=move(dict(loc=(.35,8.2,.30),to=(1.0,15,.9),lens=30,fstop=4,focus=3),dict(loc=(.55,9.6,.34),to=(1.0,16,1.0),lens=30,fstop=4,focus=3)),keys=4),
)
shoot('f',cuts,spp=36,exposure=.5)
