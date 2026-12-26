import sys,os;sys.path.insert(0,os.environ['PHOTO_LIB'])
from mz import *
s=reset();hdri('forest_slope','2k',.9,rot=40);random.seed(11)
def H(x,y):
    v=noise.fractal(Vector((x*.12,y*.12,3)),1,2,4)*.9+noise.fractal(Vector((x*.6,y*.6,9)),1,2,3)*.12
    r=min(1,abs(x+.25*math.sin(y*.5))/1.6);return v*(.25+.75*r)+ (abs(x)*.05)**1.6
gm=pbr('forest_leaves_03',sc=1.8,disp=.05,wet=.45,tint=(.8,.95,.7));g=grid('g',44,60,440,600,gm,H,(0,20,0))
def on(x,y):return H(x,y)
# 木（軽い2種類）
fir=imp('fir_tree_01');fir.sort(key=lambda o:len(o.data.polygons));fir=fir[:2]
for m in D.materials:
    if 'twig' in m.name:
        for n in m.node_tree.nodes:
            if n.type=='BSDF_PRINCIPLED':n.inputs['Roughness'].default_value=.45
P=[]
for i in range(400):
    x=random.uniform(-19,19);y=random.uniform(3,46)
    if abs(x)<1.7+ y*.03 or any((x-a)**2+(y-b)**2<5.5 for a,b in P):continue
    if abs(x)<2.6 and 6<y<14:continue
    P.append((x,y))
    if len(P)>=62:break
P+=[(-2.6,5.2),(3.1,7.6)]
for x,y in P:put(random.choice(fir),(x,y,on(x,y)-.1),random.random()*6.28,random.uniform(.8,1.25),center=True)
rk=imp('rock_moss_set_01')+imp('rock_moss_set_02')
for i in range(26):
    x=random.choice((-1,1))*random.uniform(1.5,9);y=random.uniform(1.6,26);put(random.choice(rk),(x,y,on(x,y)-.12),random.random()*6.28,random.uniform(.25,.75),center=True)
put(rk[8],(1.35,3.6,on(1.35,3.6)-.1),.4,.6,center=True)
fn=imp('fern_02')
for i in range(1500):
    x=random.uniform(-11,11);y=random.uniform(.6,30)
    if abs(x)<.45+.02*y+.3*random.random():continue
    put(random.choice(fn),(x,y,on(x,y)-.02),random.random()*6.28,random.uniform(.7,1.7),(random.uniform(-.15,.15),random.uniform(-.15,.15)),center=True)
gr=imp('grass_medium_01')[:9]+imp('shrub_sorrel_01')[:4]
for i in range(2200):
    x=random.uniform(-6,6);y=random.uniform(.5,14);put(random.choice(gr),(x,y,on(x,y)-.01),random.random()*6.28,random.uniform(.8,1.8),center=True)
db=imp('dry_branches_medium_01')+imp('bark_debris_01')
for i in range(70):
    x=random.uniform(-5,5);y=random.uniform(.8,14);put(random.choice(db),(x,y,on(x,y)+.01),random.random()*6.28,random.uniform(.5,1.1),center=True)
put(imp('dead_tree_trunk'),(1.5,5.6,on(1.5,5.6)+.12),2.6,1.5,center=True);put(imp('tree_stump_01'),(-1.9,7.2,on(-1.9,7.2)-.03),0,.8,center=True)
moss=imp('moss_01')
light('SUN',(9,30,22),(0,8,0),3.2,1.2,(1,.93,.8))
z0=on(0,0)
cuts=dict(
 c1=dict(cam=move(dict(loc=(0,-.6,z0+1.15),to=(.1,8,z0+1.75),lens=30,fstop=5.6,focus=5),dict(loc=(.05,1.0,z0+1.05),to=(.1,9.6,z0+1.75),lens=30,fstop=5.6,focus=5)),keys=4,exp=1.15),
 t1=dict(cam=move(dict(loc=(-.5,8.3,z0+.9),to=(.8,13.5,z0+5.5),lens=22,fstop=8,focus=6),dict(loc=(.5,9.4,z0+1.0),to=(.2,14.2,z0+7.6),lens=22,fstop=8,focus=6)),keys=4),
 t2=dict(cam=move(dict(loc=(-.6,9.5,z0+1.4),to=(-.1,12.2,z0+12),lens=20,fstop=8,focus=9,roll=0.),dict(loc=(-.5,10.0,z0+1.4),to=(.5,12.4,z0+12),lens=20,fstop=8,focus=9,roll=.12)),keys=4),
 d1=dict(cam=move(dict(loc=(-.55,.35,z0+.42),to=(-.95,3.1,z0+.42),lens=48,fstop=2.8,focus=2.3),dict(loc=(-.25,.5,z0+.42),to=(-.95,3.1,z0+.42),lens=48,fstop=2.8,focus=2.3)),keys=4,exp=1.25),
)
shoot('f',cuts,spp=36,exposure=.35)
