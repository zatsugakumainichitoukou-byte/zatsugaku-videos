import sys,os;sys.path.insert(0,os.environ['PHOTO_LIB'])
from mz import *
import numpy as np
which=sys.argv[1]
nf=lambda x,y,z,o=5:noise.fractal(Vector((x,y,z)),1,2.1,o)
def oceanmat(deep=(.004,.022,.032),rough=.035,fine=.25,fs=9):
    m,t,o=nt('sea');p=prin(t,Roughness=rough,IOR=1.333);p.inputs['Base Color'].default_value=(*deep,1);g=N(t,'NewGeometry');n=N(t,'TexNoise',Scale=fs,Detail=7,Roughness=.6);n.noise_dimensions='4D';t.links.new(g.outputs['Position'],n.inputs['Vector']);b=N(t,'Bump');b.inputs['Strength'].default_value=fine;b.inputs['Distance'].default_value=.06;t.links.new(n.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal']);t.links.new(p.outputs[0],o.inputs[0]);m['n']=n.name;return m
def ocean(size=140,wave=1.1,wind=11,res=13,chop=1.1,rep=(3,4),mat=None,small=.05,seed=1,align=.3):
    me=D.meshes.new('oc');o=D.objects.new('oc',me);C.scene.collection.objects.link(o);q=o.modifiers.new('o','OCEAN');q.spatial_size=size;q.size=1;q.resolution=res;q.viewport_resolution=res;q.wave_scale=wave;q.wind_velocity=wind;q.choppiness=chop;q.repeat_x,q.repeat_y=rep;q.wave_scale_min=small;q.random_seed=seed;q.wave_alignment=align;me.materials.append(mat);o.modifiers.new('n','SMOOTH_BY_ANGLE') if False else 0;return o,q
def ownmat(o,m):
    if not o.data.materials:o.data.materials.append(m)
s=reset()
if which=='river':
    hdri('lauter_waterfall','2k',1.05,rot=160);random.seed(4)
    bed=lambda x,y:-.34+.30*min(1,(abs(x+.35*math.sin(y*.35))/2.7)**2.6)+.30*max(0,abs(x)-2.5)**1.1*.6+.09*nf(x*.5,y*.5,1)+.02*y*.3
    grid('bed',26,34,420,560,pbr('ganges_river_pebbles',sc=1.7,disp=.05,wet=.55),bed,(0,11,0))
    rk=imp('namaqualand_boulder_02')+imp('namaqualand_boulder_05')+imp('rock_moss_set_02')+imp('rock_moss_set_01');BR=[]
    for i in range(110):
        y=random.uniform(.8,24);x=random.choice((-1,1))*random.uniform(1.1,6) if random.random()<.75 else random.uniform(-1.6,1.6);q=random.uniform(.12,.5)*(1 if abs(x)<2.4 else 1.5)
        if abs(x)<.9 and y<4:continue
        put(random.choice(rk),(x,y,bed(x,y)-.05),random.random()*6.28,q,center=True);BR.append((x,y,q*.8))
    st=imp('stone_01')
    for i in range(700):x,y=random.uniform(-3,3),random.uniform(.2,12);put(st,(x,y,bed(x,y)+.01),random.random()*6,random.uniform(.5,2.2),(random.random(),random.random()),center=True)
    gr=imp('grass_medium_01')[:10]+imp('fern_02')
    for i in range(1500):
        x=random.choice((-1,1))*random.uniform(2.6,8);y=random.uniform(.5,24);put(random.choice(gr),(x,y,bed(x,y)),random.random()*6,random.uniform(1,2.4),center=True)
    fir=sorted(imp('fir_tree_01'),key=lambda o:len(o.data.polygons))[:1]
    for i in range(16):x=random.choice((-1,1))*random.uniform(6,12);y=random.uniform(9,30);put(fir[0],(x,y,bed(x,y)-.3),random.random()*6,random.uniform(.8,1.2),center=True)
    W=glass('w',1.333,(.90,.965,.94),rough=.0);nd=W.node_tree;gl=next(n for n in nd.nodes if n.type=='BSDF_GLASS');g=N(nd,'TexCoord');mp=N(nd,'Mapping');nz=N(nd,'TexNoise',Scale=7,Detail=5);nz.noise_dimensions='4D';mp.inputs['Scale'].default_value=(1,.45,1);b=N(nd,'Bump');b.inputs['Strength'].default_value=.5;b.inputs['Distance'].default_value=.03;nd.links.new(g.outputs['Object'],mp.inputs[0]);nd.links.new(mp.outputs[0],nz.inputs['Vector']);nd.links.new(nz.outputs[0],b.inputs['Height']);nd.links.new(b.outputs[0],gl.inputs['Normal'])
    P=grid('riv',7,26,280,1040,W,None,(0,12.4,-.06));PV=np.empty(len(P.data.vertices)*3,np.float32);P.data.vertices.foreach_get('co',PV);PV=PV.reshape(-1,3);X,Y=PV[:,0],PV[:,1];rg=np.random.default_rng(3);WV=[(rg.uniform(2,16),rg.normal(0,.7),rg.uniform(0,6.28),rg.uniform(.7,1.4)) for _ in range(34)]
    Bz=np.zeros(len(X),np.float32)
    for x,y,q in BR:
        d=((X-x)**2+((Y-y)*.75)**2)/(q*q+.03);Bz+=.030*np.exp(-d*1.1)*np.clip((Y-y)/q+.3,-.9,1)
    def flow(u,k):
        t=u*4.4;z=np.zeros(len(X),np.float32)
        for f,a,p,v in WV:kx,ky=f*math.sin(a),f*math.cos(a);z+=(.024/f**.95)*np.sin(kx*X+ky*Y+p+ (math.sqrt(9.8*f*.55)*v+.8*f)*t)
        z+=Bz*(1+.25*np.sin(Y*9+t*7));V=PV.copy();V[:,2]=-.06+z+.012*(Y-2)*.5;P.data.vertices.foreach_set('co',V.ravel());P.data.update();mp.inputs['Location'].default_value=(0,t*.42,0);nz.inputs['W'].default_value=t*.55
    light('SUN',(5,14,11),(0,3,0),3.0,1,(1,.94,.82))
    shoot('g',dict(g1=dict(cam=move(dict(loc=(-.3,-.35,.42),to=(.1,6,-.02),lens=26,fstop=8,focus=2.6),dict(loc=(.25,-.05,.40),to=(.1,6,.02),lens=26,fstop=8,focus=2.6)),nk=52,anim=True,pre=flow,res=.6,spp=26),
     g2=dict(cam=move(dict(loc=(.75,.55,.10),to=(-.35,3.4,-.02),lens=42,fstop=3.2,focus=1.9),dict(loc=(.55,.75,.10),to=(-.35,3.4,-.02),lens=42,fstop=3.2,focus=1.8)),nk=52,anim=True,pre=flow,res=.6,spp=26)))
if which=='bath':
    hdri('modern_bathroom','2k',.8,rot=70);random.seed(6)
    P,tt,oo=nt('porc');p=prin(tt,Roughness=.07);p.inputs['Base Color'].default_value=(.86,.86,.84,1);p.inputs['Coat Weight'].default_value=.6;tt.links.new(p.outputs[0],oo.inputs[0])
    def tub(a,rx,ry,z,n=3.2):c,q=math.cos(a),math.sin(a);k=(abs(c)**n+abs(q)**n)**(-1/n);return(rx*k*c,ry*k*q,z)
    pr=[(.62,.27,.0),(.70,.33,.05),(.755,.365,.30),(.775,.38,.53),(.80,.402,.555),(.812,.412,.572),(.808,.409,.583),(.80,.402,.586),(.765,.367,.587),(.755,.357,.585),(.747,.349,.578),(.735,.339,.55),(.70,.315,.30),(.64,.27,.13),(.52,.20,.10),(.2,.08,.10),(.001,.001,.10)]
    PR=[]
    for i in range(len(pr)-1):
        for j in range(6):PR.append(tuple(pr[i][k]+(pr[i+1][k]-pr[i][k])*j/6 for k in range(3)))
    PR.append(pr[-1]);na=200;V=[tub(2*math.pi*j/na,*q) for q in PR for j in range(na)];F=[(i*na+j,i*na+(j+1)%na,(i+1)*na+(j+1)%na,(i+1)*na+j) for i in range(len(PR)-1) for j in range(na)];mesh('tub',V,F,P)
    W=glass('w',1.333,(.93,.985,.985),abs_=(.55,.88,.93),dens=1.1);wl=.50;f=lambda x,y:.0009*nf(x*3.5,y*3.5,1,2)+.0007*math.sin(38*math.hypot(x-.35,y-.05))*math.exp(-3.5*math.hypot(x-.35,y-.05))
    nr=130;V=[];F=[]
    for i in range(nr+1):
        for j in range(na):x,y,_=tub(2*math.pi*j/na,.7285*max(.0005,i/nr),.3335*max(.0005,i/nr),0);V.append((x,y,wl+f(x,y)+(.0025*max(0,(i/nr-.985)/.015)**2)))
    F=[((i+1)*na+j,(i+1)*na+(j+1)%na,i*na+(j+1)%na,i*na+j) for i in range(nr) for j in range(na)];mesh('wat',V,F,W)
    tl=pbr('long_white_tiles',sc=1.0,nor=1);fl=pbr('grey_tiles',sc=1.2) if os.path.exists(AS+'grey_tiles') else pbr('wood_table_001',sc=1.2)
    grid('wall',8,4,1,1,tl).matrix_world=Matrix.Translation((0,.72,1.6))@Matrix.Rotation(math.pi/2,4,'X');grid('wall2',8,4,1,1,tl).matrix_world=Matrix.Translation((-1.5,0,1.6))@Matrix.Rotation(math.pi/2,4,'Z')@Matrix.Rotation(math.pi/2,4,'X');grid('fl',8,8,1,1,fl)
    ch,t2,o2=nt('chrome');q=prin(t2,Metallic=1,Roughness=.06);q.inputs['Base Color'].default_value=(.8,.8,.82,1);t2.links.new(q.outputs[0],o2.inputs[0])
    cu=D.curves.new('f','CURVE');cu.dimensions='3D';cu.bevel_depth=.013;cu.bevel_resolution=8;sp=cu.splines.new('BEZIER');sp.bezier_points.add(2)
    for b,(c,l,r) in zip(sp.bezier_points,(((-.62,.50,.5),(-.62,.50,.4),(-.62,.50,.85)),((-.50,.40,.92),(-.58,.46,.93),(-.42,.34,.91)),((-.40,.30,.80),(-.40,.30,.86),(-.40,.30,.78)))):b.co=c;b.handle_left=l;b.handle_right=r
    fo=D.objects.new('f',cu);C.scene.collection.objects.link(fo);cu.materials.append(ch);cy=lathe('b',[(0,0),(.034,0),(.034,.02),(.02,.03),(.02,.12),(.026,.13),(.026,.16),(0,.165)],ch);cy.location=(-.62,.50,.585);grid('shelf',.5,.3,1,1,P,None,(-.62,.56,.585))
    put(imp('wooden_stool_01'),(1.05,-.05,0),.4,.85,center=True)
    light('AREA',(1.6,-1.2,2.1),(0,.1,.5),46,1.1,(1,.96,.9));light('AREA',(-.2,-.4,2.6),(0,0,.5),16,1.4,(.9,.95,1))
    dw=ico('d',1,5,glass('dw',1.333,(.985,.995,1)));dw.hide_render=True
    for i in range(6):
        x=.13+i*.0135+random.uniform(-.0012,.0012);y=-.387+random.uniform(-.0025,.0025);q=.0040*random.uniform(.93,1.07);o=put(dw,(0,0,0))[0];o.matrix_world=Matrix.Translation((x,y,.5868))@Matrix.Diagonal((q,q*.97,q*.56,1))
    shoot('b',dict(g3=dict(vcam=move(dict(loc=(2.1,-1.9,1.75),to=(0,.08,.42),lens=30,fstop=8,focus=2.8),dict(loc=(1.7,-1.95,1.6),to=(0,.08,.44),lens=30,fstop=8,focus=2.6)),cam=move(dict(loc=(1.55,-1.55,1.35),to=(-.05,.08,.56),lens=34,fstop=8,focus=2.0),dict(loc=(1.05,-1.55,1.25),to=(-.05,.08,.58),lens=34,fstop=8,focus=1.9)),keys=4),
      g4=dict(cam=move(dict(loc=(.95,-.42,.80),to=(-.2,.08,.50),lens=40,fstop=5.6,focus=.85),dict(loc=(.72,-.42,.76),to=(-.2,.08,.51),lens=40,fstop=5.6,focus=.75)),keys=4)),spp=44)
if which=='six':
    hdri('modern_bathroom','2k',.5,rot=70);random.seed(6);sl=pbr('dark_rock',sc=.5,wet=.2,nor=.25);t=sl.node_tree;grid('t',2,2,1,1,sl);dw=ico('d',1,6,glass('dw',1.333,(.985,.995,1)));dw.hide_render=True
    for i in range(6):
        x=-.0375+i*.015+random.uniform(-.0012,.0012);y=random.uniform(-.0025,.0025);q=.0043*random.uniform(.93,1.07);o=put(dw,(0,0,0))[0];o.matrix_world=Matrix.Translation((x,y,.0006))@Matrix.Diagonal((q,q*.97,q*.60,1))
    light('AREA',(-.10,.42,.20),(0,0,0),3.2,.22,(1,.96,.9));light('AREA',(.35,.12,.18),(0,0,0),1.2,.14,(.7,.85,1))
    shoot('b',dict(g5=dict(vcam=move(dict(loc=(.03,-.24,.14),to=(0,0,0),lens=52,fstop=9,focus=.272),dict(loc=(-.02,-.225,.115),to=(0,0,.0005),lens=52,fstop=9,focus=.25)),cam=move(dict(loc=(.035,-.155,.075),to=(.002,0,.0),lens=52,fstop=9,focus=.170),dict(loc=(-.02,-.145,.062),to=(0,0,.0005),lens=52,fstop=9,focus=.158)),keys=4)),spp=52)
if which=='ocean':
    hdri('table_mountain_2_puresky','4k',1.15,rot=float(os.environ.get('ROT','-38')));m=oceanmat();n=m.node_tree.nodes[m['n']];o,q=ocean(size=90,wave=1.0,wind=9,res=20,rep=(5,8),mat=m,small=.03,seed=3);o.location=(-225,-20,0)
    def wv(u,k):q.time=2+u*5.2;ownmat(o,m);n.inputs['W'].default_value=u*3
    shoot('h',dict(h1=dict(cam=move(dict(loc=(0,0,3.1),to=(0,60,1.2),lens=28),dict(loc=(0,7,2.9),to=(0,67,1.7),lens=28)),nk=46,anim=True,pre=wv,res=.6,spp=20),
      h2=dict(exp=.7,cam=move(dict(loc=(20,10,17),to=(20,75,0),lens=30),dict(loc=(20,20,15),to=(20,90,0),lens=30)),nk=46,anim=True,pre=wv,res=.6,spp=20)))
if which=='salt':
    hdri('brown_photostudio_02','1k',1.5);random.seed(9);import bmesh
    m,t,o=nt('salt');p=prin(t,Roughness=.12,IOR=1.54);p.inputs['Base Color'].default_value=(.93,.95,.97,1);p.inputs['Transmission Weight'].default_value=.55;g=N(t,'TexCoord');v=N(t,'TexNoise',Scale=2.2,Detail=6);t.links.new(g.outputs['Object'],v.inputs['Vector']);r=ramp(t,(.42,(.05,.05,.05)),(.7,(.55,.55,.55)));t.links.new(v.outputs[0],r.inputs[0]);t.links.new(r.outputs[0],p.inputs['Roughness']);b=N(t,'Bump');b.inputs['Strength'].default_value=.25;b.inputs['Distance'].default_value=.05;t.links.new(v.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal']);t.links.new(p.outputs[0],o.inputs[0]);K=[]
    for i in range(7):
        b=bmesh.new();bmesh.ops.create_cube(b,size=1);bmesh.ops.subdivide_edges(b,edges=b.edges,cuts=3,use_grid_fill=True)
        for w in b.verts:
            e=sum(abs(abs(c)-.5)<1e-4 for c in w.co);w.co*=1-.018*(e-1)**2-.03*max(0,noise.noise(w.co*3+Vector((i*7,0,0)))) 
        e=D.meshes.new('k');b.to_mesh(e);b.free();c=D.objects.new('k',e);C.scene.collection.objects.link(c);e.materials.append(m);c.hide_render=True;K.append(c)
        z=c.modifiers.new('b','BEVEL');z.width=.03;z.segments=2
    H=lambda x,y:.012*math.exp(-(x*x+(y-.02)**2)/.0011)+.0016*nf(x*70,y*70,1,3)
    for i in range(5200):
        a=random.random()*6.283;r=random.random()**.62*.085;x,y=r*math.cos(a),r*math.sin(a)+.02;q=random.uniform(.0011,.0025)*(1.5 if random.random()<.05 else 1);o_=put(random.choice(K),(0,0,0))[0];o_.matrix_world=Matrix.Translation((x,y,H(x,y)+random.uniform(-.001,.0009)))@Euler((random.random()*6,random.random()*6,random.random()*6)).to_matrix().to_4x4()@Matrix.Diagonal((q,q*random.uniform(.8,1.15),q*random.uniform(.7,1.1),1))
    bk,t,o=nt('bk');p=prin(t,Roughness=.3);p.inputs['Base Color'].default_value=(.008,.010,.014,1);t.links.new(p.outputs[0],o.inputs[0]);grid('b',3,3,1,1,bk,None,(0,0,-.0008))
    light('AREA',(-.22,.24,.16),(0,.02,0),7,.12,(1,.96,.9));light('AREA',(.26,-.12,.16),(0,.02,0),5,.10,(.6,.8,1))
    shoot('s',dict(h3=dict(cam=move(dict(loc=(-.045,-.092,.040),to=(0,.012,.007),lens=58,fstop=10,focus=.104),dict(loc=(.012,-.082,.034),to=(.002,.014,.008),lens=58,fstop=10,focus=.094)),keys=4)),spp=56)
if which=='city':
    hdri('kloppenheim_06_puresky','4k',.95,rot=150);random.seed(21)
    def fac(col,gl,fw,fh,mw):
        m,t,o=nt('f');g=N(t,'NewGeometry');sx=N(t,'SeparateXYZ');t.links.new(g.outputs['Position'],sx.inputs[0]);nx=N(t,'SeparateXYZ');t.links.new(g.outputs['Normal'],nx.inputs[0]);ab=N(t,'Math',operation='ABSOLUTE');t.links.new(nx.outputs[0],ab.inputs[0]);gt=N(t,'Math',operation='GREATER_THAN');t.links.new(ab.outputs[0],gt.inputs[0]);mxx=N(t,'Mix');t.links.new(gt.outputs[0],mxx.inputs[0]);t.links.new(sx.outputs[0],mxx.inputs[2]);t.links.new(sx.outputs[1],mxx.inputs[3])
        def per(sock,w,k):
            d=N(t,'Math',operation='DIVIDE');t.links.new(sock,d.inputs[0]);d.inputs[1].default_value=w;f=N(t,'Math',operation='FRACT');t.links.new(d.outputs[0],f.inputs[0]);q=N(t,'Math',operation='LESS_THAN');t.links.new(f.outputs[0],q.inputs[0]);q.inputs[1].default_value=k;fl=N(t,'Math',operation='FLOOR');t.links.new(d.outputs[0],fl.inputs[0]);return q.outputs[0],fl.outputs[0]
        a,fa=per(mxx.outputs[0],fw,1-mw);b,fb=per(sx.outputs[2],fh,.62);mu=N(t,'Math',operation='MULTIPLY');t.links.new(a,mu.inputs[0]);t.links.new(b,mu.inputs[1]);up=N(t,'Math',operation='LESS_THAN');t.links.new(nx.outputs[2],up.inputs[0]);mu2=N(t,'Math',operation='MULTIPLY');t.links.new(mu.outputs[0],mu2.inputs[0]);t.links.new(up.outputs[0],mu2.inputs[1])
        cv=N(t,'CombineXYZ');t.links.new(fa,cv.inputs[0]);t.links.new(fb,cv.inputs[1]);wn=N(t,'TexWhiteNoise');t.links.new(cv.outputs[0],wn.inputs['Vector']);rr=ramp(t,(0,(.010,.016,.022)),(.8,(.03,.045,.06)),(1,(.16,.16,.15)));t.links.new(wn.outputs[0],rr.inputs[0])
        P1=prin(t,Roughness=.75);nz=N(t,'TexNoise',Scale=.12,Detail=8);t.links.new(g.outputs['Position'],nz.inputs['Vector']);r2=ramp(t,(.3,tuple(c*.72 for c in col)),(.7,col));t.links.new(nz.outputs[0],r2.inputs[0]);t.links.new(r2.outputs[0],P1.inputs['Base Color']);P2=prin(t,Roughness=.06);P2.inputs['Specular IOR Level'].default_value=1.;t.links.new(rr.outputs[0],P2.inputs['Base Color'])
        mx=N(t,'MixShader');t.links.new(mu2.outputs[0],mx.inputs[0]);t.links.new(P1.outputs[0],mx.inputs[1]);t.links.new(P2.outputs[0],mx.inputs[2]);bu=N(t,'Bump',invert=True);bu.inputs['Distance'].default_value=.3;t.links.new(mu2.outputs[0],bu.inputs['Height']);t.links.new(bu.outputs[0],P1.inputs['Normal']);t.links.new(mx.outputs[0],o.inputs[0]);return m
    MM=[fac(c,0,fw,3.7,mw) for c,fw,mw in(((.42,.40,.37),3.2,.3),((.30,.31,.33),1.6,.12),((.55,.52,.47),4.2,.45),((.24,.20,.17),2.4,.25),((.62,.62,.62),1.5,.1))]
    SL=150.
    def salt(x,y):return SL+5.5*nf(x*.006,y*.006,1,5)+1.0*nf(x*.05+y*.02,y*.05,3,4)
    m=pbr('snow_02',sc=26,disp=0,nor=.7);g=grid('salt',6000,6000,900,900,m,salt,(0,1500,0))
    def box(x,y,w,d,h,r,mt):
        V=[(sx*w/2,sy*d/2,z) for z in(0,h) for sx,sy in((-1,-1),(1,-1),(1,1),(-1,1))];F=[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7)];o=mesh('b',V,F,mt,False);o.location=(x,y,0);return o
    BB=[]
    for i in range(400):
        x,y=random.gauss(0,330),random.uniform(90,1150);w,d=random.uniform(26,48),random.uniform(26,48)
        if abs(x)<34 and y<330 or any(abs(x-a)<(w+c)/2+14 and abs(y-b)<(d+e)/2+14 for a,b,c,e in BB):continue
        BB.append((x,y,w,d));h=150+max(0,random.gauss(22,34))*(1 if y<800 else .8)+4;mt=random.choice(MM);box(x,y,w,d,h,0,mt)
        for j in range(random.randint(1,4)):box(x+random.uniform(-w/4,w/4),y+random.uniform(-d/4,d/4),random.uniform(4,12),random.uniform(4,12),h+random.uniform(2.5,6),0,MM[2])
        if random.random()<.25:box(x,y,.7,.7,h+random.uniform(12,28),0,MM[1])
        if len(BB)>85:break
    light('SUN',(-260,330,180),(0,0,0),3.4,.6,(1,.86,.68))
    shoot('c',dict(h4=dict(cam=move(dict(loc=(-70,-150,SL+34),to=(10,420,SL+8),lens=30),dict(loc=(45,-80,SL+28),to=(-5,480,SL+10),lens=30)),keys=4),
      h5=dict(cam=move(dict(loc=(6,40,SL+9),to=(-30,340,SL+17),lens=34),dict(loc=(10,95,SL+9),to=(-30,400,SL+19),lens=34)),keys=4)),spp=36)
if which=='berg':
    hdri('kloofendal_48d_partly_cloudy_puresky','4k',.95,rot=100);random.seed(3)
    def shape(v):
        d=v.normalized();a=1.0;z=d.z;r=1+.36*nf(d.x*1.1+4,d.y*1.1,d.z*1.1,3)
        c=1e9
        for k,(q,h) in enumerate(PL):
            c=min(c,h/max(1e-3,d.dot(q))) if d.dot(q)>.05 else c
        r=min(r*1.12,c)*(1+.035*nf(d.x*7,d.y*7,d.z*7,5));p=d*r
        return Vector((p.x*62,p.y*48,(p.z*26 if p.z>0 else p.z*88)-.0))
    PL=[(Vector((random.gauss(0,1),random.gauss(0,1),random.gauss(.15,.8))).normalized(),random.uniform(.74,1.08)) for _ in range(26)]
    m,t,o=nt('ice');p=prin(t,Roughness=.4);p.inputs['Subsurface Weight'].default_value=.0;g=N(t,'NewGeometry');sx=N(t,'SeparateXYZ');t.links.new(g.outputs['Position'],sx.inputs[0]);mp=N(t,'Mapping');mp.inputs['Scale'].default_value=(.05,.05,.13);mp.inputs['Rotation'].default_value=(.25,.12,0);t.links.new(g.outputs['Position'],mp.inputs[0]);nz=N(t,'TexNoise',Scale=1,Detail=11,Roughness=.62);t.links.new(mp.outputs[0],nz.inputs['Vector']);r=ramp(t,(.34,(.20,.50,.66)),(.46,(.62,.80,.88)),(.58,(.88,.92,.95)));t.links.new(nz.outputs[0],r.inputs[0])
    uw=N(t,'MapRange');uw.inputs[1].default_value=-.2;uw.inputs[2].default_value=.4;t.links.new(sx.outputs[2],uw.inputs[0])
    dp=N(t,'MapRange');dp.inputs[1].default_value=0;dp.inputs[2].default_value=-80;t.links.new(sx.outputs[2],dp.inputs[0]);rb=ramp(t,(0,(.20,.55,.62)),(.35,(.055,.25,.36)),(1,(.006,.045,.095)));t.links.new(dp.outputs[0],rb.inputs[0]);mm=N(t,'Mix',data_type='RGBA',blend_type='MULTIPLY');mm.inputs[0].default_value=1;t.links.new(r.outputs[0],mm.inputs[6]);t.links.new(rb.outputs[0],mm.inputs[7]);mx=N(t,'Mix',data_type='RGBA');t.links.new(uw.outputs[0],mx.inputs[0]);t.links.new(mm.outputs[2],mx.inputs[6]);t.links.new(r.outputs[0],mx.inputs[7]);t.links.new(mx.outputs[2],p.inputs['Base Color'])
    b=N(t,'Bump');b.inputs['Strength'].default_value=.6;b.inputs['Distance'].default_value=2.0;t.links.new(nz.outputs[0],b.inputs['Height']);n2=N(t,'TexNoise',Scale=.9,Detail=8,Roughness=.7);t.links.new(g.outputs['Position'],n2.inputs['Vector']);b2=N(t,'Bump');b2.inputs['Strength'].default_value=.45;b2.inputs['Distance'].default_value=.35;t.links.new(n2.outputs[0],b2.inputs['Height']);t.links.new(b.outputs[0],b2.inputs['Normal']);t.links.new(b2.outputs[0],p.inputs['Normal']);t.links.new(p.outputs[0],o.inputs[0])
    B=ico('berg',1,8,m,shape,(0,150,0));m2=oceanmat((.004,.028,.040),.05,.3,1.2);n=m2.node_tree.nodes[m2['n']]
    split=len(sys.argv)>2 and sys.argv[2]=='split'
    oc,q=ocean(size=90,wave=.55,wind=8,res=18,rep=(8,9),mat=m2,small=.03,seed=5);oc.location=(-360,-20 if not split else 28,0);C.view_layer.update();q.time=3
    for i in range(16):
        x,y=random.uniform(-150,150),random.uniform(60 if not split else 90,330)
        if abs(x)<75 and 85<y<215:continue
        c=put(B,(0,0,0))[0];k=random.uniform(.015,.09);c.matrix_world=Matrix.Translation((x,y,-1.0*k))@Matrix.Rotation(random.random()*6,4,'Z')@Matrix.Scale(k,4)
    def wv(u,k):q.time=3+u*5;ownmat(oc,m2);n.inputs['W'].default_value=u*2
    if not split:
        shoot('i',dict(i1=dict(cam=move(dict(loc=(-48,0,6),to=(4,150,12),lens=34),dict(loc=(-26,8,6),to=(2,150,12),lens=34)),nk=46,anim=True,pre=wv,res=.6,spp=20)))
    else:
        e,t,o=nt('deep');g=N(t,'NewGeometry');sx=N(t,'SeparateXYZ');t.links.new(g.outputs['Position'],sx.inputs[0]);mr=N(t,'MapRange');mr.inputs[1].default_value=0;mr.inputs[2].default_value=-150;t.links.new(sx.outputs[2],mr.inputs[0]);r=ramp(t,(0,(.045,.26,.34)),(.25,(.016,.13,.21)),(1,(.0015,.014,.036)));t.links.new(mr.outputs[0],r.inputs[0]);em=N(t,'Emission');t.links.new(r.outputs[0],em.inputs[0]);t.links.new(em.outputs[0],o.inputs[0])
        grid('dp',1400,400,1,1,e).matrix_world=Matrix.Translation((0,300,-200.2))@Matrix.Rotation(math.pi/2,4,'X')
        light('SUN',(-60,-120,220),(0,150,0),1.6,3,(.75,.92,1))
        shoot('i',dict(i2=dict(cam=move(dict(loc=(-16,-122,7),to=(0,150,-27),lens=27),dict(loc=(12,-108,5),to=(0,150,-29),lens=27)),keys=4,pre=wv)),spp=32)
if which=='ice':
    hdri('snowy_field','2k',.5,rot=210);random.seed(12)
    I=glass('ice',1.31,(.90,.97,.99),rough=.01,abs_=(.35,.80,.95),dens=5);nd=I.node_tree;gl=next(n for n in nd.nodes if n.type=='BSDF_GLASS');g=N(nd,'TexCoord');nz=N(nd,'TexNoise',Scale=42,Detail=5);nd.links.new(g.outputs['Object'],nz.inputs['Vector']);b=N(nd,'Bump');b.inputs['Strength'].default_value=.35;b.inputs['Distance'].default_value=.0025;nd.links.new(nz.outputs[0],b.inputs['Height']);nd.links.new(b.outputs[0],gl.inputs['Normal'])
    f=lambda v:Vector((max(-.115,min(.115,v.x*1.35))*(1+.05*nf(v.y*14,v.z*14,1,3)),max(-.06,min(.06,v.y))*(1+.10*nf(v.x*14,v.z*14,3,3)),max(-.07,min(.075,v.z*1.1))*(1+.08*nf(v.x*12,v.y*12,5,3))))
    ico('blk',.13,6,I,f,(0,0,.066));air=glass('air',1/1.31);bb=ico('bb',1,3,air);bb.hide_render=True
    for i in range(900):
        x,y,z=random.uniform(-.095,.095),random.uniform(-.042,.048),random.uniform(.01,.125);q=random.uniform(.0004,.0016)*(1 if random.random()<.93 else 2.1)
        if nf(x*18,y*18,z*18,3)<-.05:continue
        o=put(bb,(0,0,0))[0];o.matrix_world=Matrix.Translation((x,y,z))@Matrix.Diagonal((q,q,q*random.uniform(1,3.2),1))
    grid('sn',4,4,260,260,pbr('snow_02',sc=.8,disp=.03),lambda x,y:.02*nf(x*3,y*3,1)-.002)
    dw=ico('d',1,3,glass('dw',1.333));dw.hide_render=True
    for i in range(60):x=random.uniform(-.1,.1);q=random.uniform(.0008,.002);o=put(dw,(0,0,0))[0];o.matrix_world=Matrix.Translation((x,-.0615+random.uniform(-.001,.001),random.uniform(.02,.12)))@Matrix.Diagonal((q,q*.5,q*1.2,1))
    light('AREA',(.12,.45,.30),(0,0,.06),14,.3,(1,.95,.85))
    shoot('i',dict(i5=dict(cam=move(dict(loc=(-.13,-.31,.13),to=(-.005,0,.066),lens=52,fstop=7,focus=.29),dict(loc=(.02,-.29,.115),to=(.005,0,.068),lens=52,fstop=7,focus=.245)),keys=4),
      i6=dict(cam=move(dict(loc=(-.01,-.135,.085),to=(.0,0,.072),lens=66,fstop=9,focus=.098),dict(loc=(.045,-.13,.08),to=(.012,0,.075),lens=66,fstop=9,focus=.098)),keys=4)),spp=52)
if which=='lake':
    hdri('snowy_field','2k',.8,rot=-20);random.seed(13)
    m,t,o=nt('li');p=prin(t,Roughness=.05,IOR=1.31);g=N(t,'NewGeometry');di=N(t,'TexNoise',Scale=1.2,Detail=5);t.links.new(g.outputs['Position'],di.inputs['Vector']);va=N(t,'VectorMath',operation='MULTIPLY_ADD');va.inputs[1].default_value=(.55,.55,0);t.links.new(di.outputs['Color'],va.inputs[0]);t.links.new(g.outputs['Position'],va.inputs[2]);cs=[]
    for sc,w in((.55,.010),(1.5,.007),(4.2,.005)):
        v=N(t,'TexVoronoi',Scale=sc);v.feature='DISTANCE_TO_EDGE';t.links.new(va.outputs[0],v.inputs['Vector']);r=ramp(t,(0,(1,1,1)),(w,(.35,.35,.35)),(w*6,(0,0,0)));t.links.new(v.outputs[0],r.inputs[0]);cs.append(r.outputs[0])
    ad=N(t,'Mix',data_type='RGBA',blend_type='SCREEN');ad.inputs[0].default_value=1;t.links.new(cs[0],ad.inputs[6]);t.links.new(cs[1],ad.inputs[7]);a2=N(t,'Mix',data_type='RGBA',blend_type='SCREEN');a2.inputs[0].default_value=.45;t.links.new(ad.outputs[2],a2.inputs[6]);t.links.new(cs[2],a2.inputs[7])
    sn=N(t,'TexNoise',Scale=.8,Detail=9,Roughness=.68);t.links.new(g.outputs['Position'],sn.inputs['Vector']);sr=ramp(t,(.55,(0,0,0)),(.64,(1,1,1)));t.links.new(sn.outputs[0],sr.inputs[0])
    cl=N(t,'Mix',data_type='RGBA');t.links.new(a2.outputs[2],cl.inputs[0]);cl.inputs[6].default_value=(.004,.030,.042,1);cl.inputs[7].default_value=(.62,.80,.86,1);c2=N(t,'Mix',data_type='RGBA');t.links.new(sr.outputs[0],c2.inputs[0]);t.links.new(cl.outputs[2],c2.inputs[6]);c2.inputs[7].default_value=(.80,.84,.88,1);t.links.new(c2.outputs[2],p.inputs['Base Color']);ro=ramp(t,(0,(.06,.06,.06)),(1,(.75,.75,.75)));t.links.new(sr.outputs[0],ro.inputs[0]);t.links.new(ro.outputs[0],p.inputs['Roughness']);b=N(t,'Bump');b.inputs['Strength'].default_value=.3;b.inputs['Distance'].default_value=.02;t.links.new(sr.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal']);t.links.new(p.outputs[0],o.inputs[0]);grid('l',160,160,1,1,m)
    light('SUN',(4,20,7),(0,0,0),2.6,.8,(1,.9,.75))
    shoot('i',dict(i4=dict(cam=move(dict(loc=(-.6,0,.62),to=(.3,6,.05),lens=26,fstop=8,focus=2.6),dict(loc=(.1,1.1,.55),to=(.3,7.4,.08),lens=26,fstop=8,focus=2.6)),keys=4)),spp=32)
