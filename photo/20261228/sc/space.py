import sys,os;sys.path.insert(0,os.environ['PHOTO_LIB'])
from mz import *
which=sys.argv[1];s=reset();random.seed(4);nf=lambda x,y,z,o=5:noise.fractal(Vector((x,y,z)),1,2.1,o)
w=C.scene.world.node_tree;w.nodes.clear();o=w.nodes.new('ShaderNodeOutputWorld');b=w.nodes.new('ShaderNodeBackground')
c=w.nodes.new('ShaderNodeTexCoord');acc=None
for sc,th,st in((150,.085,2.2),(330,.13,.5)):
    v=w.nodes.new('ShaderNodeTexVoronoi');v.inputs['Scale'].default_value=sc;w.links.new(c.outputs['Generated'],v.inputs['Vector']);l=w.nodes.new('ShaderNodeMapRange');l.inputs[1].default_value=th;l.inputs[2].default_value=0;l.inputs[3].default_value=0;l.inputs[4].default_value=1;w.links.new(v.outputs['Distance'],l.inputs[0]);n=w.nodes.new('ShaderNodeSeparateColor');w.links.new(v.outputs['Color'],n.inputs[0]);p=w.nodes.new('ShaderNodeMath');p.operation='POWER';w.links.new(n.outputs[0],p.inputs[0]);p.inputs[1].default_value=9;m=w.nodes.new('ShaderNodeMath');m.operation='MULTIPLY';w.links.new(l.outputs[0],m.inputs[0]);w.links.new(p.outputs[0],m.inputs[1]);k=w.nodes.new('ShaderNodeMath');k.operation='MULTIPLY';k.inputs[1].default_value=st*6;w.links.new(m.outputs[0],k.inputs[0])
    if acc is None:acc=k.outputs[0]
    else:a=w.nodes.new('ShaderNodeMath');w.links.new(acc,a.inputs[0]);w.links.new(k.outputs[0],a.inputs[1]);acc=a.outputs[0]
w.links.new(acc,b.inputs['Strength']);b.inputs[0].default_value=(1,.96,.92,1);w.links.new(b.outputs[0],o.inputs[0])
if which in('earth','dry','cres'):
    E=AS+'earth/';dry=which=='dry'
    def img(t,f,nc=True):i=N(t,'TexImage');i.image=D.images.load(E+f,check_existing=True);i.image.colorspace_settings.name='Non-Color' if nc else 'sRGB';i.interpolation='Cubic';return i
    def sph(r,m,su=200,sv=400):
        V=[];F=[];U=[]
        for i in range(su+1):
            la=math.pi*(.5-i/su)
            for j in range(sv+1):lo=2*math.pi*j/sv-math.pi;V.append((r*math.cos(la)*math.cos(lo),r*math.cos(la)*math.sin(lo),r*math.sin(la)));U.append((j/sv,1-i/su))
        for i in range(su):
            for j in range(sv):a=i*(sv+1)+j;F.append((a,a+sv+1,a+sv+2,a+1))
        o=mesh('s',V,F,m);uv=o.data.uv_layers.new()
        for l in o.data.loops:uv.data[l.index].uv=U[l.vertex_index]
        o.data.normals_split_custom_set_from_vertices([Vector(v).normalized() for v in V]);return o
    m,t,o=nt('earth');p=prin(t,Roughness=.8);d=img(t,'2_no_clouds_4k.jpg',False);wa=img(t,'water_4k.png');bu=img(t,'elev_bump_4k.jpg');g=N(t,'NewGeometry')
    if dry:
        n=N(t,'TexNoise',Scale=2.6,Detail=14,Roughness=.62);t.links.new(g.outputs['Position'],n.inputs['Vector']);n3=N(t,'TexNoise',Scale=14,Detail=10,Roughness=.7);t.links.new(g.outputs['Position'],n3.inputs['Vector']);ad=N(t,'Mix');ad.inputs[0].default_value=.35;t.links.new(n.outputs[0],ad.inputs[2]);t.links.new(n3.outputs[0],ad.inputs[3]);r=ramp(t,(.30,(.055,.040,.030)),(.48,(.16,.115,.078)),(.62,(.30,.225,.155)),(.75,(.42,.34,.25)));t.links.new(ad.outputs[0],r.inputs[0])
        land=N(t,'HueSaturation');land.inputs['Saturation'].default_value=.62;land.inputs['Value'].default_value=1.25;t.links.new(d.outputs[0],land.inputs['Color']);mx=N(t,'Mix',data_type='RGBA');t.links.new(wa.outputs[0],mx.inputs[0]);t.links.new(land.outputs[0],mx.inputs[6]);t.links.new(r.outputs[0],mx.inputs[7]);t.links.new(mx.outputs[2],p.inputs['Base Color'])
        h=N(t,'Mix');t.links.new(wa.outputs[0],h.inputs[0]);q=N(t,'Math',operation='MULTIPLY_ADD');t.links.new(bu.outputs[0],q.inputs[0]);q.inputs[1].default_value=.6;q.inputs[2].default_value=.62;t.links.new(q.outputs[0],h.inputs[2]);q2=N(t,'Math',operation='MULTIPLY');t.links.new(ad.outputs[0],q2.inputs[0]);q2.inputs[1].default_value=.75;t.links.new(q2.outputs[0],h.inputs[3]);bb=N(t,'Bump');bb.inputs['Strength'].default_value=.85;bb.inputs['Distance'].default_value=.035;t.links.new(h.outputs[0],bb.inputs['Height']);t.links.new(bb.outputs[0],p.inputs['Normal'])
    else:
        h=N(t,'HueSaturation');h.inputs['Value'].default_value=.85;h.inputs['Saturation'].default_value=1.05;t.links.new(d.outputs[0],h.inputs['Color']);mx=N(t,'Mix',data_type='RGBA');t.links.new(wa.outputs[0],mx.inputs[0]);t.links.new(h.outputs[0],mx.inputs[6]);mx.inputs[7].default_value=(.006,.026,.075,1);t.links.new(mx.outputs[2],p.inputs['Base Color']);r=ramp(t,(0,(.85,)*3),(1,(.27,)*3));t.links.new(wa.outputs[0],r.inputs[0]);t.links.new(r.outputs[0],p.inputs['Roughness']);bb=N(t,'Bump');bb.inputs['Strength'].default_value=.6;bb.inputs['Distance'].default_value=.012;t.links.new(bu.outputs[0],bb.inputs['Height']);t.links.new(bb.outputs[0],p.inputs['Normal'])
    t.links.new(p.outputs[0],o.inputs[0]);GL=sph(1,m)
    if not dry:
        m,t,o=nt('cloud');q=prin(t,Roughness=1);q.inputs['Base Color'].default_value=(.93,.94,.96,1);tr=N(t,'BsdfTransparent');mx=N(t,'MixShader');c_=img(t,'fair_clouds_4k.png');r=ramp(t,(.06,(0,0,0)),(.75,(1,1,1)));t.links.new(c_.outputs['Alpha'],r.inputs[0]);t.links.new(r.outputs[0],mx.inputs[0]);t.links.new(tr.outputs[0],mx.inputs[1]);t.links.new(q.outputs[0],mx.inputs[2]);bb=N(t,'Bump');bb.inputs['Strength'].default_value=.5;bb.inputs['Distance'].default_value=.01;t.links.new(c_.outputs['Alpha'],bb.inputs['Height']);t.links.new(bb.outputs[0],q.inputs['Normal']);t.links.new(mx.outputs[0],o.inputs[0]);CL=sph(1.0045,m)
    # 大気（ふちの青い光）
    m,t,o=nt('atm');lw=N(t,'NewGeometry');dt=N(t,'VectorMath',operation='DOT_PRODUCT');t.links.new(lw.outputs['Incoming'],dt.inputs[0]);t.links.new(lw.outputs['Normal'],dt.inputs[1]);SU=Vector((-3,-5,2.2)) if which!='cres' else Vector((4.6,4.4,1.0));SU.normalize();sd=N(t,'VectorMath',operation='DOT_PRODUCT');sd.inputs[1].default_value=SU;t.links.new(lw.outputs['Normal'],sd.inputs[0]);mr=N(t,'MapRange');mr.inputs[1].default_value=(-.5 if which=='cres' else -.28);mr.inputs[2].default_value=.45;t.links.new(sd.outputs['Value'],mr.inputs[0])
    ab=N(t,'Math',operation='ABSOLUTE');t.links.new(dt.outputs['Value'],ab.inputs[0]);AR=1.022;ed=math.sqrt(1-1/AR**2);r=ramp(t,(0,(0,0,0)),(ed*.45,(.16,.16,.16)),(ed*.98,(1,1,1)),(min(1,ed*1.9),(.22,.22,.22)),(1,(.03,.03,.03)));t.links.new(ab.outputs[0],r.inputs[0]);mu=N(t,'Math',operation='MULTIPLY');t.links.new(r.outputs[0],mu.inputs[0]);t.links.new(mr.outputs[0],mu.inputs[1]);st=N(t,'Math',operation='MULTIPLY');st.inputs[1].default_value=(3.0 if which=='cres' else .55 if not dry else .10);t.links.new(mu.outputs[0],st.inputs[0]);e=N(t,'Emission');e.inputs[0].default_value=(.22,.50,1,1);t.links.new(st.outputs[0],e.inputs['Strength']);tr=N(t,'BsdfTransparent');bf=N(t,'MixShader');t.links.new(lw.outputs['Backfacing'],bf.inputs[0]);ad=N(t,'AddShader');t.links.new(e.outputs[0],ad.inputs[0]);t.links.new(tr.outputs[0],ad.inputs[1]);t.links.new(ad.outputs[0],bf.inputs[1]);t.links.new(tr.outputs[0],bf.inputs[2]);t.links.new(bf.outputs[0],o.inputs[0]);sph(AR,m,120,240)
    light('SUN',SU*10,(0,0,0),3.6,.5,(1,.97,.92))
    def ll(la,lo,r=1):la,lo=math.radians(la),math.radians(lo);return Vector((r*math.cos(la)*math.cos(lo),r*math.cos(la)*math.sin(lo),r*math.sin(la)))
    # 日本が手前に来るように回す: 経度150を -y 方向へ
    rot=math.radians(-90-150)
    for x in[GL]+([] if dry else [CL]):x.rotation_euler=(0,0,rot)
    R=Matrix.Rotation(rot,3,'Z')
    if which=='earth':
        def spin(u,k):CL.rotation_euler=(0,0,rot+.02*u)
        shoot('j',dict(j1=dict(vcam=move(dict(loc=(.9,-4.7,.75),to=(0,0,0),lens=42),dict(loc=(.2,-4.2,.95),to=(0,0,0),lens=42)),cam=move(dict(loc=(.9,-3.5,.75),to=(.12,0,.02),lens=42),dict(loc=(.15,-3.0,.95),to=(.0,0,.05),lens=42)),keys=4),
          j2=dict(cam=move(dict(loc=(-.55,-1.42,.72),to=(-.12,-.2,.50),lens=35),dict(loc=(-.15,-1.5,.74),to=(.12,-.2,.50),lens=35)),keys=4)),spp=40)
    elif which=='dry':
        bl=R@ll(22,158,1+.1087+.004);sm=R@ll(37.5,143,1+.0044+.002)
        m,t,o=nt('ball');p=prin(t,Roughness=.06,IOR=1.333);n=N(t,'TexNoise',Scale=60,Detail=6);g=N(t,'NewGeometry');t.links.new(g.outputs['Position'],n.inputs['Vector']);bb=N(t,'Bump');bb.inputs['Strength'].default_value=.12;bb.inputs['Distance'].default_value=.004;t.links.new(n.outputs[0],bb.inputs['Height']);t.links.new(bb.outputs[0],p.inputs['Normal']);lw=N(t,'LayerWeight');lw.inputs[0].default_value=.35;r=ramp(t,(0,(.004,.035,.095)),(.7,(.012,.10,.21)),(1,(.22,.45,.62)));t.links.new(lw.outputs['Facing'],r.inputs[0]);t.links.new(r.outputs[0],p.inputs['Base Color']);t.links.new(p.outputs[0],o.inputs[0]);p.inputs['Coat Weight'].default_value=1;p.inputs['Coat Roughness'].default_value=.02
        ico('B',.1087,6,m,None,bl);ico('S',.0044,5,m,None,sm)
        shoot('j',dict(j3=dict(cam=move(dict(loc=(.75,-3.3,.85),to=(.05,0,.08),lens=42),dict(loc=(.35,-2.75,.95),to=(.06,-.2,.14),lens=42)),keys=4),
          j4=dict(cam=move(dict(loc=(.62,-1.86,.92),to=(bl.x-.05,bl.y,bl.z+.05),lens=46),dict(loc=(.36,-1.82,.96),to=(bl.x-.07,bl.y,bl.z+.06),lens=46)),keys=4),
          j5=dict(cam=move(dict(loc=(sm.x+.02,sm.y-.20,sm.z+.085),to=tuple(sm+Vector((.018,.0,.004))),lens=50),dict(loc=(sm.x-.035,sm.y-.165,sm.z+.075),to=tuple(sm+Vector((.012,.0,.004))),lens=50)),keys=4)),spp=40)
    else:
        f=light('SUN',(3,-9,3),(0,0,0),.012,5,(.6,.75,1))
        sg=ico('sun',.055,4,None,None,tuple(SU*13));mm,t,o=nt('sm');e=N(t,'Emission',Strength=160);e.inputs[0].default_value=(1,.93,.82,1);t.links.new(e.outputs[0],o.inputs[0]);sg.data.materials.append(mm)
        shoot('k',dict(k8=dict(vcam=move(dict(loc=(-1.05,-2.25,.40),to=(.95,.25,.18),lens=30),dict(loc=(-.86,-2.35,.40),to=(1.05,.25,.20),lens=30)),cam=move(dict(loc=(-1.05,-2.25,.40),to=(.38,.25,.16),lens=36),dict(loc=(-.86,-2.35,.40),to=(.62,.25,.18),lens=36)),keys=4)),spp=40)
if which=='grain': # ちりの表面の氷 / 氷をまとった小天体
    m,t,o=nt('dust');p=prin(t,Roughness=.85);g=N(t,'NewGeometry');n=N(t,'TexNoise',Scale=5,Detail=12,Roughness=.7);t.links.new(g.outputs['Position'],n.inputs['Vector']);r=ramp(t,(.35,(.012,.010,.009)),(.65,(.075,.058,.046)));t.links.new(n.outputs[0],r.inputs[0])
    ic=N(t,'TexNoise',Scale=1.7,Detail=9,Roughness=.72);t.links.new(g.outputs['Position'],ic.inputs['Vector']);ir=ramp(t,(.47,(0,0,0)),(.56,(1,1,1)));t.links.new(ic.outputs[0],ir.inputs[0]);mx=N(t,'Mix',data_type='RGBA');t.links.new(ir.outputs[0],mx.inputs[0]);t.links.new(r.outputs[0],mx.inputs[6]);mx.inputs[7].default_value=(.62,.78,.90,1);t.links.new(mx.outputs[2],p.inputs['Base Color']);rr=ramp(t,(0,(.9,)*3),(1,(.18,)*3));t.links.new(ir.outputs[0],rr.inputs[0]);t.links.new(rr.outputs[0],p.inputs['Roughness']);b=N(t,'Bump');b.inputs['Strength'].default_value=.8;b.inputs['Distance'].default_value=.05;t.links.new(n.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal']);t.links.new(p.outputs[0],o.inputs[0])
    def rock(sd,q=.5):
        PL=[(Vector((random.gauss(0,1),random.gauss(0,1),random.gauss(0,1))).normalized(),random.uniform(.72,1.05)) for _ in range(16)]
        def f(v):
            d=v.normalized();r=1.1+q*nf(d.x*1.2+sd,d.y*1.2,d.z*1.2,3)
            for a,h in PL:
                if d.dot(a)>.05:r=min(r,h/d.dot(a))
            r*=1+.07*nf(d.x*4+sd,d.y*4,d.z*4,6);return Vector((d.x*r*1.2,d.y*r*.95,d.z*r*.85))
        return f
    A=ico('A',1,7,m,rock(3));Rk=[ico('r',1,5,m,rock(10+i)) for i in range(5)]
    for x in Rk:x.hide_render=True
    I=glass('ig',1.31,(.80,.93,1.),rough=.03);xs=[]
    for i in range(4): # 霜の結晶
        n_=6;V=[(math.cos(k*math.pi/3)*.10,math.sin(k*math.pi/3)*.10,0) for k in range(6)]+[(math.cos(k*math.pi/3)*.075,math.sin(k*math.pi/3)*.075,.75) for k in range(6)]+[(0,0,1),(0,0,0)];F=[(k,(k+1)%6,6+(k+1)%6,6+k) for k in range(6)]+[(6+k,6+(k+1)%6,12) for k in range(6)]+[((k+1)%6,k,13) for k in range(6)];x=mesh('x',V,F,I,False);x.hide_render=True;xs.append(x)
    vs=[(v.co.copy(),v.normal.copy()) for v in A.data.vertices]
    for i in range(1500):
        p_,n_=random.choice(vs)
        if nf(p_.x*1.6,p_.y*1.6,p_.z*1.6,3)<.02:continue
        q=random.uniform(.03,.11);o_=put(xs[0],(0,0,0))[0];d=(n_+Vector((random.gauss(0,.35),random.gauss(0,.35),random.gauss(0,.35)))).normalized();o_.matrix_world=Matrix.Translation(p_)@d.to_track_quat('Z','Y').to_matrix().to_4x4()@Matrix.Scale(q,4)
    for i in range(150):
        r=random.uniform(5,60);a=random.gauss(math.pi/2,.55);z=random.gauss(0,.13)*r;put(random.choice(Rk),(r*math.cos(a),r*math.sin(a),z),random.random()*6,random.uniform(.05,.75)*(r/22)**.4,(random.random()*6,random.random()*6))
    light('SUN',(5,3.0,2.2),(0,0,0),9,.6,(1,.90,.76));light('SUN',(-4,-3,-1),(0,0,0),1.1,10,(.45,.65,1))
    shoot('k',dict(k5=dict(cam=move(dict(loc=(.6,-2.15,.62),to=(.12,-.35,.18),lens=52,fstop=.55,focus=1.62),dict(loc=(-.1,-2.1,.55),to=(.0,-.35,.18),lens=52,fstop=.55,focus=1.58)),keys=4),
      k7=dict(vcam=move(dict(loc=(2.0,-7.6,1.1),to=(.25,0,.1),lens=36),dict(loc=(1.0,-7.0,1.0),to=(.25,0,.1),lens=36)),cam=move(dict(loc=(2.4,-6.4,1.1),to=(.7,3,.35),lens=34),dict(loc=(1.3,-5.9,1.0),to=(.8,3,.35),lens=34)),keys=4)),spp=40)
