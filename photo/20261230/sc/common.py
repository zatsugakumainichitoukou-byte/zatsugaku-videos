import sys,os;sys.path.insert(0,os.environ['PHOTO_LIB'])
from mz import *
nf=lambda x,y,z,o=5:noise.fractal(Vector((x,y,z)),1,2.1,o)
def night(hor=(.011,.019,.038),zen=(.0028,.0050,.0125),amb=2.6,stars=None,gl=1.0):
    """夜の空。カメラには暗いグラデーションだけ（星は合成で足す）。stars=反射にだけ写す全天図"""
    w=C.scene.world.node_tree;w.nodes.clear();o=w.nodes.new('ShaderNodeOutputWorld');g=N(w,'TexCoord');s=N(w,'SeparateXYZ');w.links.new(g.outputs['Generated'],s.inputs[0]);r=ramp(w,(0,hor),(.18,lp(hor,zen,.45)),(.75,zen));w.links.new(s.outputs[2],r.inputs[0]);b=N(w,'Background');b.inputs['Strength'].default_value=1;w.links.new(r.outputs[0],b.inputs[0]);q=N(w,'Background');q.inputs['Strength'].default_value=amb;w.links.new(r.outputs[0],q.inputs[0])
    l=N(w,'LightPath');m=N(w,'MixShader');w.links.new(l.outputs['Is Camera Ray'],m.inputs[0]);w.links.new(q.outputs[0],m.inputs[1]);w.links.new(b.outputs[0],m.inputs[2]);u=m
    if stars:
        e=N(w,'TexEnvironment');e.image=D.images.load(stars,check_existing=True);e2=N(w,'Background');e2.inputs['Strength'].default_value=gl;w.links.new(g.outputs['Generated'],e.inputs[0]);w.links.new(e.outputs[0],e2.inputs[0]);a=N(w,'AddShader');w.links.new(e2.outputs[0],a.inputs[0]);w.links.new(b.outputs[0],a.inputs[1]);m2=N(w,'MixShader');w.links.new(l.outputs['Is Glossy Ray'],m2.inputs[0]);w.links.new(m.outputs[0],m2.inputs[1]);w.links.new(a.outputs[0],m2.inputs[2]);u=m2
    w.links.new(u.outputs[0],o.inputs[0])
def starhdr(az,**k):
    f=AS+f'sky/env_{int(az)}.hdr'
    if not os.path.exists(f):
        import stars;stars.equirect(f,stars.Sky(az=az,**k))
    return f
def snowmat(sc=2.2,disp=.05,spark=1.,tint=(1,1,1),tex='snow_02'):
    m=pbr(tex,sc=sc,disp=disp,tint=tint,nor=1.2);t=m.node_tree;p=t.nodes[m['p']]
    if spark:   # 雪の結晶のきらめき
        g=N(t,'NewGeometry');v=N(t,'TexVoronoi',Scale=420);t.links.new(g.outputs['Position'],v.inputs['Vector']);b=N(t,'Bump');b.inputs['Strength'].default_value=.0;c=N(t,'SeparateColor');t.links.new(v.outputs['Color'],c.inputs[0]);r=ramp(t,(.93,(0,0,0)),(.96,(1,1,1)));t.links.new(c.outputs[0],r.inputs[0]);q=N(t,'Math',operation='MULTIPLY');q.inputs[1].default_value=spark;t.links.new(r.outputs[0],q.inputs[0]);t.links.new(q.outputs[0],p.inputs['Coat Weight']);p.inputs['Coat Roughness'].default_value=.12
        nn=N(t,'VectorMath',operation='SUBTRACT');t.links.new(v.outputs['Color'],nn.inputs[0]);nn.inputs[1].default_value=(.5,.5,.5);sc_=N(t,'VectorMath',operation='SCALE');sc_.inputs['Scale'].default_value=1.4;t.links.new(nn.outputs[0],sc_.inputs[0]);ad=N(t,'VectorMath',operation='ADD');t.links.new(sc_.outputs[0],ad.inputs[0]);t.links.new(g.outputs['Normal'],ad.inputs[1]);no=N(t,'VectorMath',operation='NORMALIZE');t.links.new(ad.outputs[0],no.inputs[0]);t.links.new(no.outputs[0],p.inputs['Coat Normal'])
    return m
def snowtree(objs,amt=.75):
    """枝に雪をのせる（上を向いた面を白く）"""
    for m in {s.material for o in objs for s in o.material_slots if s.material}:
        t=m.node_tree
        for p in [n for n in t.nodes if n.type=='BSDF_PRINCIPLED']:
            i=p.inputs['Base Color'];L=i.links[0].from_socket if i.links else None;g=N(t,'NewGeometry');s=N(t,'SeparateXYZ');t.links.new(g.outputs['Normal'],s.inputs[0]);a=N(t,'Math',operation='ABSOLUTE');t.links.new(s.outputs[2],a.inputs[0]);n=N(t,'TexNoise',Scale=1.6,Detail=5);t.links.new(g.outputs['Position'],n.inputs['Vector']);ad=N(t,'Math',operation='MULTIPLY_ADD');t.links.new(a.outputs[0],ad.inputs[0]);ad.inputs[1].default_value=.7;t.links.new(n.outputs[0],ad.inputs[2]);r=ramp(t,(.62,(0,0,0)),(.88,(amt,)*3));t.links.new(ad.outputs[0],r.inputs[0]);x=N(t,'Mix',data_type='RGBA');t.links.new(r.outputs[0],x.inputs[0])
            if L:t.links.new(L,x.inputs[6])
            x.inputs[7].default_value=(.82,.86,.92,1);t.links.new(x.outputs[2],i);p.inputs['Roughness'].default_value=.7
def firs(n=3):
    f=imp('fir_tree_01');f.sort(key=lambda o:len(o.data.polygons));print([len(o.data.polygons) for o in f]);f=f[:n];snowtree(f);return f
def emis(name,col,st):
    m,t,o=nt(name);e=N(t,'Emission',Strength=st);e.inputs[0].default_value=(*col,1);t.links.new(e.outputs[0],o.inputs[0]);return m
def flat(name,col,rough=.6,metal=0,**k):
    m,t,o=nt(name);p=prin(t,Roughness=rough,Metallic=metal,**k);p.inputs['Base Color'].default_value=(*col,1);t.links.new(p.outputs[0],o.inputs[0]);m['p']=p.name;return m
def box(name,sz,loc,mat,rot=0,bev=.004):
    x,y,z=[a/2 for a in sz];o=mesh(name,[(a*x,b*y,c*z) for c in(-1,1) for a,b in((-1,-1),(1,-1),(1,1),(-1,1))],[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7),(3,2,1,0)],mat,False);o.location=loc;o.rotation_euler=(0,0,rot)
    if bev:d=o.modifiers.new('b','BEVEL');d.width=bev;d.segments=2
    return o
def cyl(name,a,b,r,mat,seg=24,r2=None):
    a,b=Vector(a),Vector(b);d=b-a;L=d.length;r2=r if r2 is None else r2;V=[];F=[]
    for z,q in((0,r),(L,r2)):V+=[(q*math.cos(2*math.pi*i/seg),q*math.sin(2*math.pi*i/seg),z) for i in range(seg)]
    F=[(i,(i+1)%seg,seg+(i+1)%seg,seg+i) for i in range(seg)]+[tuple(range(seg,2*seg)),tuple(range(seg-1,-1,-1))]
    o=mesh(name,V,F,mat);o.data.set_sharp_from_angle(angle=.7) if hasattr(o.data,'set_sharp_from_angle') else 0;o.matrix_world=Matrix.Translation(a)@d.to_track_quat('Z','Y').to_matrix().to_4x4();return o
