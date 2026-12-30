import sys,os;sys.path.insert(0,os.environ['PHOTO_LIB'])
from mz import *
# 溶岩の洞くつと、とけない氷
s=reset();hdri('brown_photostudio_02','1k',.004);random.seed(8);nf=lambda x,y,z,o=5:noise.fractal(Vector((x,y,z)),1,2.1,o);s.cycles.max_bounces=7;s.cycles.use_light_tree=True
M=pbr('dark_rock',sc=1.5,box=True,nor=1.4,wet=.35,tint=(.95,.80,.72));B=pbr('cliff_side',sc=2.2,box=True,nor=1.4,wet=.3,tint=(.38,.32,.30))
def tube(a,y):
    w=2.1+.7*nf(.2,y*.2,0,3)+.6*min(1,max(0,(y-4)/4));r=w*(1+.20*nf(math.cos(a)*1.6,math.sin(a)*1.6+7,y*.42,6)+.07*nf(math.cos(a)*6,math.sin(a)*6,y*2.1,5));x=r*math.cos(a)*1.2;z=1.0+r*math.sin(a)*.72
    if z<-.05:z=-.05+(z+.05)*.2+.14*nf(x*1.1,y*1.1,4,5)
    return x,z
ny,na=320,300;V=[];F=[]
for j in range(ny):
    y=-6+24*j/(ny-1)
    for i in range(na):x,z=tube(2*math.pi*i/na,y);V.append((x,y,z))
for j in range(ny-1):
    for i in range(na):k=(i+1)%na;F.append((j*na+i,j*na+k,(j+1)*na+k,(j+1)*na+i))
mesh('tube',V,F,B);grid('end',14,14,60,60,B,lambda x,y:.6*nf(x*.6,y*.6,3)).matrix_world=Matrix.Translation((0,16.5,0))@Matrix.Rotation(math.pi/2,4,'X')
R=imp('namaqualand_boulder_02')+imp('namaqualand_boulder_05')
for m_ in {q.material for o in R for q in o.material_slots if q.material}:   # 岩を黒い溶岩の色に
    t=m_.node_tree
    for p in [n for n in t.nodes if n.type=='BSDF_PRINCIPLED']:
        i=p.inputs['Base Color']
        if i.links:L=i.links[0].from_socket;h=N(t,'HueSaturation');h.inputs['Value'].default_value=.22;h.inputs['Saturation'].default_value=.45;t.links.new(L,h.inputs['Color']);t.links.new(h.outputs[0],i)
for i in range(70):
    y=random.uniform(1.5,14);x=random.choice((-1,1))*random.uniform(1.0,2.6);put(random.choice(R),(x,y,-.08),random.random()*6,random.uniform(.18,.6),(random.random(),random.random()),center=True)
# 氷
def ice(name,dens=2.2,rough=.04):
    I=glass(name,1.31,(.93,.98,1.),rough=rough,abs_=(.50,.84,.95),dens=dens);nd=I.node_tree;gl=next(n for n in nd.nodes if n.type=='BSDF_GLASS');g=N(nd,'NewGeometry');a=N(nd,'TexNoise',Scale=9,Detail=6);nd.links.new(g.outputs['Position'],a.inputs['Vector']);b=N(nd,'Bump');b.inputs['Strength'].default_value=.35;b.inputs['Distance'].default_value=.02;nd.links.new(a.outputs[0],b.inputs['Height']);nd.links.new(b.outputs[0],gl.inputs['Normal'])
    # 中の白いにごり
    q=prin(nd,Roughness=.5);q.inputs['Base Color'].default_value=(.80,.90,.96,1);c=N(nd,'TexNoise',Scale=5.5,Detail=9,Roughness=.7);nd.links.new(g.outputs['Position'],c.inputs['Vector']);r=ramp(nd,(.50,(0,0,0)),(.72,(.62,.62,.62)));nd.links.new(c.outputs[0],r.inputs[0]);o=next(n for n in nd.nodes if n.type=='OUTPUT_MATERIAL');sr=o.inputs[0].links[0].from_socket;mx=N(nd,'MixShader');nd.links.new(r.outputs[0],mx.inputs[0]);nd.links.new(sr,mx.inputs[1]);nd.links.new(q.outputs[0],mx.inputs[2]);nd.links.new(mx.outputs[0],o.inputs[0]);nd.links.new(b.outputs[0],q.inputs['Normal']);return I
I=ice('ice')
def pil(h,r,sd,seg=96):   # 下からのびる氷の柱（氷筍）
    P=[];n=70
    for i in range(n+1):
        t=i/n;q=r*(.62+.30*math.sin(t*3.0+sd)+.16*math.sin(t*h*13+sd*3))*(1-t**7)**.5+r*.9*math.exp(-t*8);P.append((max(.001,q),h*t))
    P.append((0,h+.004));o=lathe('p',[(0,-.05)]+P,I,seg)
    for v in o.data.vertices:
        a=math.atan2(v.co.y,v.co.x);k=1+.13*nf(math.cos(a)*1.4+sd,math.sin(a)*1.4,v.co.z*2.4,4);v.co.x*=k;v.co.y*=k
    return o
for x,y,h,r,sd in((-.55,4.6,1.15,.15,1),(-.20,5.0,.78,.12,2.2),(.62,5.2,1.35,.17,3.4),(.28,4.3,.50,.10,4.1),(-1.0,5.6,.95,.15,5.3),(1.15,6.2,.85,.15,6.1),(.05,6.3,1.5,.18,7.7),(-.65,7.0,1.25,.17,8.2),(.9,7.8,1.4,.18,9.9),(-.95,3.5,.42,.10,2.9),(1.0,3.8,.36,.10,1.7),(-.15,8.2,1.1,.17,4.6)):pil(h,r,sd).location=(x,y,-.10)
fl=ice('floor',.9,.06);grid('fl',7,15,200,420,fl,lambda x,y:-.055+.030*nf(x*.9,y*.9,2,4)+.004*nf(x*7,y*7,5,3),(0,7,0));grid('fb',7,15,140,300,M,lambda x,y:-.22+.09*nf(x*1.3,y*1.3,2,5),(0,7,0))
def Lp(loc,e,col,r=.06):return light('POINT',loc,(0,0,0),e,r,col)
Lp((-1.5,4.2,.35),46,(.62,.82,1));Lp((1.55,5.0,.35),52,(1,.80,.58));Lp((.2,7.6,.25),85,(.50,.76,1));Lp((-1.4,8.8,.6),80,(.58,.80,1));Lp((.8,11.5,.8),130,(1,.76,.48),.1);Lp((0,2.4,2.0),12,(.9,.95,1))
hl=light('SPOT',(0,-3,1.4),(0,4,.7),60,50,(.92,.96,1));hl.data.shadow_soft_size=.03
W=sys.argv[1] if len(sys.argv)>1 and sys.argv[1][0]!='-' else ''
shoot('j',dict(
 j2=dict(cam=move(dict(loc=(-.25,-.3,1.05),to=(.0,5.5,.72),lens=25,fstop=8,focus=4.5),dict(loc=(.12,1.0,.95),to=(.0,6,.70),lens=25,fstop=8,focus=4)),keys=6),
 j3=dict(cam=move(dict(loc=(-.05,2.9,.62),to=(.05,5.2,.52),lens=45,fstop=4,focus=1.9),dict(loc=(.0,2.9,.62),to=(.05,5.2,.52),lens=45,fstop=4,focus=1.9)),keys=4)),spp=48,exposure=.8)
