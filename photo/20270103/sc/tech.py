# 人の使う砂: wafer=シリコンの柱と円盤 l3 / chip=基板とチップ l4 / phone=砂の上のスマホ m2,m3,m4 / conc=コンクリート k1 / heap=砂と砂利の山 k2
from common import *;from common import _m
which=sys.argv[1];s=reset();random.seed(6);rg=np.random.default_rng(6)
def rbox(w,d,h,r,mat,loc=(0,0,0),rot=(0,0,0),seg=8,eb=None):   # 角の丸い板
    P=[]
    for cx,cy,a0 in((w/2-r,d/2-r,0),(-w/2+r,d/2-r,90),(-w/2+r,-d/2+r,180),(w/2-r,-d/2+r,270)):
        for k in range(seg+1):a=math.radians(a0+90*k/seg);P.append((cx+r*math.cos(a),cy+r*math.sin(a)))
    n=len(P);V=[(x,y,-h/2) for x,y in P]+[(x,y,h/2) for x,y in P];F=[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)];o=mesh('rb',V,F,mat,False);b=o.modifiers.new('b','BEVEL');b.width=eb or h*.25;b.segments=4;b.limit_method='ANGLE';b.angle_limit=math.radians(50);o.data.shade_smooth();o.modifiers.new('wn','WEIGHTED_NORMAL');o.location=loc;o.rotation_euler=rot;return o
if which=='wafer':   # 単位 1=10cm
    hdri('studio_small_09','2k',.55,rot=20);import cv2
    si,t,o=nt('ingot');p=prin(t,Metallic=1,Roughness=.16);p.inputs['Base Color'].default_value=(.34,.35,.38,1);g=N(t,'TexCoord');w=N(t,'TexWave',Scale=6,Distortion=.6,Detail=3);w.bands_direction='Z';t.links.new(g.outputs['Object'],w.inputs['Vector']);b=N(t,'Bump');b.inputs['Strength'].default_value=.06;b.inputs['Distance'].default_value=.02;t.links.new(w.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal']);t.links.new(p.outputs[0],o.inputs[0])
    nz=80;P=[(0,0),(1.0,0)]+[(1.0+.006*math.sin(k*.9)+.004*nf(k*.5,1,2),.0+3.4*k/nz) for k in range(1,nz+1)]+[(1.0*math.cos(k/20*math.pi/2)**.8*.95+.05*(1-k/20)+.0,3.4+1.35*math.sin(k/20*math.pi/2)**1.3) for k in range(1,20)]+[(.05,4.75),(.045,5.4),(0,5.4)];ig=lathe('ig',P,si,160);ig.rotation_euler=(0,math.radians(90),math.radians(24));ig.location=(-3.0,1.1,1.01)
    # 円盤: 四角いチップの並び＋虹色
    n=2048;y,x=np.mgrid[0:n,0:n].astype(np.float32);u=(x/n-.5)*2;v=(y/n-.5)*2;cw,ch=.118,.155;fx=np.mod(u+cw/2,cw)/cw;fy=np.mod(v+ch/2,ch)/ch;st=(fx<.035)|(fy<.028);A=np.zeros((n,n),np.float32);r=np.random.default_rng(2)
    K=[(r.uniform(.05,.75),r.uniform(.05,.8),r.uniform(.08,.45),r.uniform(.05,.35),r.uniform(.1,1)) for _ in range(26)]
    for a,b_,c,d_,e in K:A[(fx>a)&(fx<a+c)&(fy>b_)&(fy<b_+d_)]=e
    A+=.12*((np.mod(fx*46,1)<.5)*(fy>.5)+(np.mod(fy*60,1)<.5)*(fy<=.5));A=np.clip(A,0,1);A[st]=1.;cx=np.floor((u+cw/2)/cw)*cw;cy=np.floor((v+ch/2)/ch)*ch;out=np.hypot(np.abs(cx)+cw/2,np.abs(cy)+ch/2)>.985;A[out&~st]=.35;cv2.imwrite(PROJ+'t/wafer.png',(A*255).astype(np.uint8))
    wm,t,o=nt('waf');p=prin(t,Metallic=1,Roughness=.08);i=N(t,'TexImage');i.image=D.images.load(PROJ+'t/wafer.png');i.image.colorspace_settings.name='Non-Color';g=N(t,'TexCoord');mp=N(t,'Mapping');mp.inputs['Scale'].default_value=(.5/1.5,.5/1.5,1);mp.inputs['Location'].default_value=(.5,.5,0);t.links.new(g.outputs['Object'],mp.inputs[0]);t.links.new(mp.outputs[0],i.inputs[0])
    lw=N(t,'LayerWeight');lw.inputs[0].default_value=.5;ph=_m(t,'FRACT',_m(t,'ADD',_m(t,'MULTIPLY',lw.outputs['Facing'],2.3),_m(t,'MULTIPLY',i.outputs[0],.55)),0);r=ramp(t,(0,(.62,.42,.20)),(.2,(.60,.22,.34)),(.42,(.25,.24,.62)),(.62,(.12,.50,.52)),(.8,(.40,.58,.22)),(1,(.62,.42,.20)));t.links.new(ph,r.inputs[0]);m2=N(t,'Mix',data_type='RGBA');m2.inputs[0].default_value=.55;t.links.new(r.outputs[0],m2.inputs[6]);m2.inputs[7].default_value=(.45,.46,.50,1);t.links.new(m2.outputs[2],p.inputs['Base Color']);rr=ramp(t,(0,(.05,)*3),(1,(.22,)*3));t.links.new(i.outputs[0],rr.inputs[0]);t.links.new(rr.outputs[0],p.inputs['Roughness']);b=N(t,'Bump');b.inputs['Strength'].default_value=.25;b.inputs['Distance'].default_value=.004;t.links.new(i.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal']);t.links.new(p.outputs[0],o.inputs[0])
    w1=lathe('w1',[(0,-.008),(1.492,-.008),(1.5,-.004),(1.5,.004),(1.492,.008),(0,.008)],wm,200);w1.location=(.75,-.75,.10);w1.rotation_euler=(math.radians(4),math.radians(-3),.35)
    pl=lathe('pl',[(0,-.006),(1.494,-.006),(1.5,0),(1.494,.006),(0,.006)],si,200);pl.location=(-1.15,-1.0,.03)
    fl,t,o=nt('fl');p=prin(t,Roughness=.32);p.inputs['Base Color'].default_value=(.045,.05,.058,1);t.links.new(p.outputs[0],o.inputs[0]);grid('f',60,60,1,1,fl,None,(0,0,0))
    light('AREA',(-3,4.5,4.5),(0,0,0),420,2.4,(1,.96,.92));light('AREA',(5,-1,3.5),(0,0,0),160,1.6,(.68,.82,1));light('AREA',(0,-5,5),(0,0,0),70,3)
    shoot('l',dict(l3=dict(vcam=move(dict(loc=(-.8,-8.4,5.4),to=(.1,0,.2),lens=40,fstop=.9,focus=9.5),dict(loc=(.6,-8.2,5.0),to=(.1,0,.2),lens=40,fstop=.9,focus=9)),cam=move(dict(loc=(-1.9,-6.3,2.7),to=(.0,.0,.45),lens=42,fstop=.9,focus=6.3),dict(loc=(.5,-6.3,2.5),to=(.15,0,.42),lens=42,fstop=.9,focus=6.1)),keys=4)),spp=56)
if which=='chip':
    hdri('studio_small_09','2k',.6,rot=60);L=imp('circuit_board');bb=max(max(o.dimensions) for o in L);print('T size',bb,len(L),[tuple(round(v,3) for v in o.dimensions) for o in L][:6]);k=.20/bb
    put(L,(0,0,0),0,k);light('AREA',(-.25,.25,.25),(0,0,0),3.2,.14,(1,.94,.86));light('AREA',(.3,-.05,.2),(0,0,0),1.6,.16,(.65,.82,1))
    shoot('l',dict(l4=dict(cam=move(dict(loc=(-.06,-.15,.085),to=(.0,.0,.0),lens=60,fstop=13,focus=.165),dict(loc=(.03,-.145,.075),to=(.005,0,.0),lens=60,fstop=13,focus=.155)),keys=4)),spp=50)
if which=='phone':   # 単位 1=10cm。画面には、さいしょの砂の画が映る
    sv=Vector((-.75,.62,.30));hdri('qwantani_sunset_puresky','4k',.55,sun=sv);light('SUN',sv*50,(0,0,0),3.2,.8,(1,.74,.48))
    hs=lambda X,Y:.16*vnoise(X,Y,.30,81,4)+.03*vnoise(X,Y,1.9,82,4)+.35*np.exp(-((X-.1)**2+(Y-.75)**2)/.55)-.05
    M=sandmat((.64,.44,.27),(.54,.35,.20),rip=.8,ramt=.25,ts=6,slip=False,fine=.5);field(hs,-14,14,-6,40,1300,1000,M,1.8)
    G=[grain(i+400,mm,.6,3) for i,mm in enumerate([gmat('a',((0,(.92,.76,.54)),(.6,(.76,.56,.36)),(1,(.52,.38,.26))),rough=.5,sss=.1)]*4+[gmat('q',((0,(.97,.9,.78)),(1,(.95,.8,.6))),trans=.9,rough=.1,mk=.45)]*3)];n=230000;x,y=rg.uniform(-3.0,3.0,n),rg.uniform(-4.2,3.2,n);P=np.c_[x,y,hs(x.astype(np.float32),y.astype(np.float32))+.001]
    w,h_,th=.76,1.60,.082;M_=Matrix.Translation((0,.12,.40))@Matrix.Rotation(math.radians(8),4,'Z')@Matrix.Rotation(math.radians(38),4,'X');Mi=np.array(M_.inverted());q=(Mi[:3,:3]@P.T).T+Mi[:3,3];ins=(np.abs(q[:,0])<w/2+.01)&(np.abs(q[:,1])<h_/2+.01)&(np.abs(q[:,2])<th);scatter(G,P[~ins],rg.lognormal(-4.35,.35,(~ins).sum()),rg)
    fr,t,o=nt('fr');p=prin(t,Metallic=1,Roughness=.24);p.inputs['Base Color'].default_value=(.10,.10,.11,1);t.links.new(p.outputs[0],o.inputs[0]);bd=rbox(w,h_,th,.115,fr,eb=.022);bd.matrix_world=M_
    gl_,t,o=nt('bez');p=prin(t,Roughness=.03);p.inputs['Base Color'].default_value=(.003,.003,.004,1);t.links.new(p.outputs[0],o.inputs[0]);bz=rbox(w-.022,h_-.022,.008,.105,gl_,eb=.003);bz.matrix_world=M_@Matrix.Translation((0,0,th/2+.002))
    SC=os.environ.get('SCREEN',PROJ+'t/screen.jpg');sm,t,o=nt('scr');e=N(t,'Emission',Strength=1.25);i=N(t,'TexImage');i.image=D.images.load(SC);u=N(t,'UVMap');t.links.new(u.outputs[0],i.inputs[0]);t.links.new(i.outputs[0],e.inputs[0]);gg=N(t,'BsdfGlossy',Roughness=.03);f=N(t,'Fresnel',IOR=1.5);mx=N(t,'MixShader');t.links.new(f.outputs[0],mx.inputs[0]);t.links.new(e.outputs[0],mx.inputs[1]);t.links.new(gg.outputs[0],mx.inputs[2]);t.links.new(mx.outputs[0],o.inputs[0])
    sc=rbox(w-.060,h_-.060,.001,.088,sm,eb=.0001);sc.modifiers.clear();uv=sc.data.uv_layers.new()
    for l in sc.data.loops:c=sc.data.vertices[l.vertex_index].co;uv.data[l.index].uv=((c.x/(w-.06)+.5),(c.y/(h_-.06)+.5))
    sc.matrix_world=M_@Matrix.Translation((0,0,th/2+.0072));cm=ico('cam',.018,4,gl_);cm.matrix_world=M_@Matrix.Translation((0,h_/2-.085,th/2+.006))@Matrix.Diagonal((1,1,.25,1))
    shoot('m',dict(
     m2=dict(vcam=move(dict(loc=(-.9,-4.6,2.5),to=(0,.15,.42),lens=50,fstop=.9,focus=5.1),dict(loc=(-.1,-3.5,2.0),to=(0,.14,.42),lens=50,fstop=.9,focus=3.9)),cam=move(dict(loc=(-1.5,-4.4,1.9),to=(.05,.25,.40),lens=42,fstop=.9,focus=4.9),dict(loc=(-.3,-3.0,1.75),to=(0,.16,.42),lens=42,fstop=.9,focus=3.4)),keys=5),
     m3=dict(cam=move(dict(loc=(.9,-1.35,1.15),to=(.06,.05,.36),lens=58,fstop=1.1,focus=1.72),dict(loc=(.45,-1.45,1.2),to=(.0,.10,.38),lens=58,fstop=1.1,focus=1.75)),keys=5)),spp=50,exposure=-.3)
if which=='conc':
    sv=Vector((-.62,-.45,.62));hdri('kloofendal_43d_clear_puresky','4k',.8,sun=sv);light('SUN',sv*100,(0,0,0),4.6,.5,(1,.93,.82))
    M=pbr('concrete_wall_008',sc=2.4,box=True,nor=1,tint=(1.35,1.34,1.42));F=pbr('concrete_floor_02',sc=3,nor=.8,tint=(1.5,1.5,1.55))
    def bx(x,y,z,w,d,h):
        V=[(sx*w/2,sy*d/2,z_) for z_ in(0,h) for sx,sy in((-1,-1),(1,-1),(1,1),(-1,1))];o=mesh('b',V,[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7),(3,2,1,0)],M,False);b=o.modifiers.new('b','BEVEL');b.width=.012;b.segments=2;o.location=(x,y,z);return o
    grid('f',80,80,1,1,F,None,(0,20,0))
    for i in range(9):bx(-2.6,1+i*3.0,0,.5,.9,4.2)
    for i in range(14):bx(2.1+i*.34,9.5,0,.34,5.0,.17*(i+1))
    bx(0,13,4.2,7.2,27,.55);bx(7.2,13.5,0,.4,26,6.5);bx(-.5,27,0,16,.5,7.5)
    for i in range(9):bx(.55,1+i*3.0,3.75,6.4,.35,.45)
    shoot('k',dict(k1=dict(cam=move(dict(loc=(-1.1,-3.2,1.65),to=(1.0,12,1.9),lens=26,fstop=8,focus=8),dict(loc=(.1,-1.6,1.65),to=(1.1,13,1.95),lens=26,fstop=8,focus=8)),keys=4)),spp=40,exposure=.35)
if which=='heap':
    sv=Vector((-.8,-.25,.42));hdri('kloofendal_48d_partly_cloudy_puresky','4k',.85,sun=sv);light('SUN',sv*100,(0,0,0),4.6,.5,(1,.90,.74))
    cn=lambda X,Y,x0,y0,H,sd:H*(1-.05*np.exp(-((X-x0)**2+(Y-y0)**2)/.6))-T34*np.sqrt((X-x0)**2+(Y-y0)**2+.15)*(1+.06*vnoise(X,Y,.25,sd,3))
    A=[(-7,20,6.2,91),(6.5,24,7.6,92),(20,31,7.0,93),(-22,30,7.4,94),(0,42,9,95)]
    def hp(X,Y):
        Z=.10*vnoise(X,Y,.12,90,4)
        for x0,y0,H,sd in A:Z=np.maximum(Z,cn(X,Y,x0,y0,H,sd)+.05*vnoise(X,Y,.9,sd+10,4))
        return Z
    M=sandmat((.60,.48,.34),(.50,.39,.26),rip=.5,ramt=0,ts=4,slip=False,fine=.5);field(hp,-50,50,-4,70,1300,1000,M,1.5)
    st=gmat('gv',((0,(.20,.195,.19)),(.4,(.30,.28,.26)),(.7,(.14,.135,.135)),(1,(.38,.33,.28))),rough=.75);G=[grain(i+500,st,.25,3,(random.uniform(1,1.4),1,random.uniform(.6,1))) for i in range(9)];P=[]
    n=90000;x=rg.normal(6.5,4.6,n);y=rg.normal(20.5,4.0,n);z=cn(x.astype(np.float32),y.astype(np.float32),6.5,24,7.6,92);zz=hp(x.astype(np.float32),y.astype(np.float32));k=(z>-.9)&(y<25);scatter(G,np.c_[x,y,zz+.03][k],rg.lognormal(-2.1,.28,k.sum()),rg)
    n=900;x=rg.uniform(-14,16,n);y=rg.uniform(-1,18,n);scatter(G,np.c_[x,y,hp(x.astype(np.float32),y.astype(np.float32))+.02],rg.lognormal(-2.7,.45,n),rg)
    shoot('k',dict(k2=dict(cam=move(dict(loc=(-4.5,-1.5,2.3),to=(2.2,22,2.7),lens=32,fstop=8,focus=18),dict(loc=(-1.5,.5,2.6),to=(2.8,24,2.9),lens=32,fstop=8,focus=18)),keys=4)),spp=36)
