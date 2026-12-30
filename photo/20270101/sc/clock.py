import sys,os;sys.path.insert(0,os.environ['PHOTO_LIB'])
from mz import *
s=reset();hdri('hotel_room','2k',.05,rot=200);random.seed(2)
tb=pbr('wood_table_001',sc=.9,rough=-.05);grid('table',3,3,1,1,tb)
K=imp('alarm_clock_01')
for o in K:print('OBJ',o.name,[round(x,3) for x in o.dimensions],[round(x,3) for x in o.matrix_world.translation],[m.name for m in o.data.materials])
for m in D.materials:
    if 'Glass' in m.name:   # 文字盤のガラスはほぼ透明に
        t=m.node_tree;t.nodes.clear();o=t.nodes.new('ShaderNodeOutputMaterial');a=N(t,'BsdfTransparent');b=N(t,'BsdfGlossy',Roughness=.03);x=N(t,'MixShader');x.inputs[0].default_value=.045;t.links.new(a.outputs[0],x.inputs[1]);t.links.new(b.outputs[0],x.inputs[2]);t.links.new(x.outputs[0],o.inputs[0])
for o in K:print(o.name,[tuple(round(v,3) for v in c) for c in o.matrix_world],'locbb',[tuple(round(x,3) for x in v) for v in (o.bound_box[0],o.bound_box[6])])
for o in K:   # 6時50分にする
    if o.name.startswith('houd'):o.matrix_world=Matrix.Translation((0,0,.065))@Matrix.Rotation(math.radians(60),4,'Y')@Matrix.Translation((0,0,-.065))@o.matrix_world
c=put(K,(0,0,0),math.radians(float(os.environ.get('CR','8'))))
# 窓からの夜明けの青い光と、すこしの暖かい灯り。うしろは窓の外の空
m,t,o=nt('sky');g=N(t,'TexCoord');sp=N(t,'SeparateXYZ');t.links.new(g.outputs['Generated'],sp.inputs[0]);r=ramp(t,(.0,(.95,.42,.20)),(.22,(.72,.45,.42)),(.5,(.20,.28,.52)),(1,(.05,.09,.24)));t.links.new(sp.outputs[1],r.inputs[0]);e=N(t,'Emission',Strength=.42);t.links.new(r.outputs[0],e.inputs[0]);t.links.new(e.outputs[0],o.inputs[0])
w=grid('win',3.2,2.0,1,1,m);w.matrix_world=Matrix.Translation((0,2.3,1.0))@Matrix.Rotation(math.pi/2,4,'X')
wd=None
f,t,o=nt('fr');p=prin(t,Roughness=.5);p.inputs['Base Color'].default_value=(.50,.46,.42,1);t.links.new(p.outputs[0],o.inputs[0])
def bx(sz,loc):
    x,y,z=[a/2 for a in sz];o=mesh('b',[(a*x,b*y,c*z) for c in(-1,1) for a,b in((-1,-1),(1,-1),(1,1),(-1,1))],[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7),(3,2,1,0)],f,False);o.location=loc
for x in(-1.0,-.05,.9):bx((.06,.08,2.2),(x,2.2,1.0))
for z in(.10,1.75):bx((3,.08,.07),(0,2.2,z))
light('AREA',(-.9,.75,.75),(0,0,.05),7,.8,(.55,.70,1));light('AREA',(.8,-.7,.7),(0,0,.05),6.0,.6,(1,.74,.50))
h=max((v.dimensions.z for v in K));z=.066
shoot('b',dict(b2=dict(exp=.25,cam=move(dict(loc=(.12,-.52,.13),to=(-.055,0,z),lens=60,fstop=3.2,focus=.50),dict(loc=(-.03,-.46,.115),to=(-.05,0,z),lens=60,fstop=3.2,focus=.44)),keys=4)),spp=56)
