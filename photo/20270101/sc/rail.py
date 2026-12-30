import sys,os;sys.path.insert(0,os.environ['PHOTO_LIB'])
from mz import *
s=reset();hdri('qwantani_sunrise_puresky','4k',.8,rot=float(os.environ.get('ROT','0')));random.seed(5);nf=lambda x,y,z,o=5:noise.fractal(Vector((x,y,z)),1,2.1,o)
gv=pbr('gravel_stones',sc=1.6,disp=.05,nor=1.2,tint=(.8,.78,.76));H=lambda x,y:-.16-.32*max(0,min(1,(abs(x)-1.7)/1.4))+.02*nf(x*2,y*2,1,3)
grid('bal',7,46,300,1500,gv,H,(0,21,0));grid('bal2',7,900,60,2000,gv,H,(0,490,0))
gd=pbr('rocks_ground_05',sc=3,tint=(.36,.33,.22));grid('gd',1400,1500,300,300,gd,lambda x,y:-.62+(.35*nf(x*.03,y*.03,2,4)+2.6*max(0,(abs(x)-40)/160)*(1+nf(x*.01,y*.01,5,4)) if abs(x)>5 else -.2),(0,700,0))
wd=pbr('weathered_planks',sc=1.1,box=True,tint=(.55,.47,.42))
def bx(n,sz,mat,bev=.01):
    x,y,z=[a/2 for a in sz];o=mesh(n,[(a*x,b*y,c*z) for c in(-1,1) for a,b in((-1,-1),(1,-1),(1,1),(-1,1))],[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7),(3,2,1,0)],mat,False);d=o.modifiers.new('b','BEVEL');d.width=bev;d.segments=2;return o
SL=[bx('sl',(2.3,.22,.16),wd,.012) for _ in range(3)]
for i,o in enumerate(SL):
    for v in o.data.vertices:v.co.x*=1+.02*i
    o.hide_render=True
for i in range(1100):
    y=-2+i*.62;put(SL[i%3],(random.uniform(-.02,.02),y,-.115),random.uniform(-.012,.012))
rs=pbr('rust_coarse_01',sc=.5,box=True,tint=(.75,.6,.5));m,t,o=nt('st');p=prin(t,Metallic=1,Roughness=.16);p.inputs['Base Color'].default_value=(.62,.60,.58,1);n=N(t,'TexNoise',Scale=60,Detail=6);g=N(t,'NewGeometry');mp=N(t,'Mapping');mp.inputs['Scale'].default_value=(1,.03,1);t.links.new(g.outputs['Position'],mp.inputs[0]);t.links.new(mp.outputs[0],n.inputs['Vector']);r=ramp(t,(.35,(.10,)*3),(.7,(.34,)*3));t.links.new(n.outputs[0],r.inputs[0]);t.links.new(r.outputs[0],p.inputs['Roughness']);t.links.new(p.outputs[0],o.inputs[0])
P=[(-.065,0),(.065,0),(.065,.012),(.012,.03),(.010,.098),(.034,.108),(.034,.136),(.028,.142),(-.028,.142),(-.034,.136),(-.034,.108),(-.010,.098),(-.012,.03),(-.065,.012)]
for x in(-.55,.55):
    Y=[-3,3,12,40,120,400,700];V=[(x+a,y,b-.035) for y in Y for a,b in P];k=len(P);F=[(j*k+i,j*k+(i+1)%k,(j+1)*k+(i+1)%k,(j+1)*k+i) for j in range(len(Y)-1) for i in range(k)];o=mesh('rail',V,F,rs,False);o.data.materials.append(m)
    for q in o.data.polygons:
        if q.index%k in(6,7,8):q.material_index=1
gr=imp('grass_medium_01')[:10]
for i in range(5200):
    x=random.choice((-1,1))*(2.5+abs(random.gauss(0,7)));y=1+110*random.random()**1.7;put(random.choice(gr),(x,y,min(H(min(3,abs(x)),y),-.42)),random.random()*6,random.uniform(.8,2.0),center=True)
light('SUN',(3,20,2.2),(0,0,0),4.0,.6,(1,.62,.34))
shoot('g',dict(g5=dict(exp=.1,cam=move(dict(loc=(0,-1.0,.95),to=(0,20,.62),lens=32,fstop=8,focus=6),dict(loc=(0,1.6,.80),to=(0,22,.66),lens=32,fstop=8,focus=6)),vcam=move(dict(loc=(0,-1.0,1.15),to=(0,14,1.1),lens=30,fstop=8,focus=6),dict(loc=(0,1.0,1.0),to=(0,16,1.05),lens=30,fstop=8,focus=6)),keys=6)),spp=40)
