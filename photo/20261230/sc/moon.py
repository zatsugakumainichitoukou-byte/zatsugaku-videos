from common import *
which=sys.argv[1];s=reset();random.seed(2);S=AS+'sky/'
def black(st=.0):
    w=C.scene.world.node_tree;w.nodes.clear();o=w.nodes.new('ShaderNodeOutputWorld');b=N(w,'Background');b.inputs[0].default_value=(st,st,st*1.2,1);w.links.new(b.outputs[0],o.inputs[0])
def prep():   # 16bit tif → 使いやすい形
    import cv2,numpy as np
    if not os.path.exists(S+'moon_c.png'):
        I=cv2.imread(S+'lroc_color_16bit_srgb_8k.tif',-1);cv2.imwrite(S+'moon_c.png',(I>>8).astype('uint8') if I.dtype!='uint8' else I)
        h=cv2.imread(S+'ldem_16_uint.tif',-1);print(h.shape,h.dtype,h.min(),h.max());cv2.imwrite(S+'moon_h.png',h)
def sphere(r,su,sv,lat=(-90,90),lon=(-180,180),H=None):
    V=[];F=[];U=[]
    for i in range(su+1):
        la=lat[1]+(lat[0]-lat[1])*i/su
        for j in range(sv+1):
            lo=lon[0]+(lon[1]-lon[0])*j/sv;a,b=math.radians(la),math.radians(lo);q=r+(H(la,lo) if H else 0);V.append((q*math.cos(a)*math.sin(b),-q*math.cos(a)*math.cos(b),q*math.sin(a)));U.append(((lo+180)/360,(la+90)/180))
    for i in range(su):
        for j in range(sv):a=i*(sv+1)+j;F.append((a,a+sv+1,a+sv+2,a+1))
    o=mesh('moon',V,F);uv=o.data.uv_layers.new()
    for l in o.data.loops:uv.data[l.index].uv=U[l.vertex_index]
    return o
def moonmat(bump=0,val=1.,gam=1.,fine=0):
    m,t,o=nt('moon');d=N(t,'BsdfDiffuse',Roughness=1.);i=N(t,'TexImage');i.image=D.images.load(S+'moon_c.png');i.interpolation='Cubic';h=N(t,'HueSaturation');h.inputs['Value'].default_value=val;h.inputs['Saturation'].default_value=.55;g=N(t,'Gamma');g.inputs[1].default_value=gam;t.links.new(i.outputs[0],g.inputs[0]);t.links.new(g.outputs[0],h.inputs['Color']);t.links.new(h.outputs[0],d.inputs[0])
    if bump:
        k=N(t,'TexImage');k.image=D.images.load(S+'moon_h.png');k.image.colorspace_settings.name='Non-Color';k.interpolation='Cubic';b=N(t,'Bump');b.inputs['Strength'].default_value=1;b.inputs['Distance'].default_value=bump;t.links.new(k.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],d.inputs['Normal'])
        if fine:   # 地図より細かいクレーター
            c=N(t,'NewGeometry');last=b
            for sc,am in((.045,.55),(.11,.24),(.27,.10)):
                v=N(t,'TexVoronoi',Scale=sc);t.links.new(c.outputs['Position'],v.inputs['Vector']);r=ramp(t,(.0,(.25,)*3),(.16,(.18,)*3),(.27,(1,)*3),(.42,(.55,)*3),(.6,(.5,)*3));t.links.new(v.outputs['Distance'],r.inputs[0]);w=N(t,'SeparateColor');t.links.new(v.outputs['Color'],w.inputs[0]);q=ramp(t,(.45,(0,0,0)),(.8,(1,1,1)));t.links.new(w.outputs[0],q.inputs[0]);x=N(t,'Mix');t.links.new(q.outputs[0],x.inputs[0]);x.inputs[2].default_value=.5;t.links.new(r.outputs[0],x.inputs[3]);z=N(t,'Bump');z.inputs['Strength'].default_value=.55;z.inputs['Distance'].default_value=fine*am;t.links.new(x.outputs[0],z.inputs['Height']);t.links.new(last.outputs[0],z.inputs['Normal']);last=z
            t.links.new(last.outputs[0],d.inputs['Normal'])
    if which=='tele':e=N(t,'Emission');e.inputs[0].default_value=(.014,.019,.036,1);a=N(t,'AddShader');t.links.new(d.outputs[0],a.inputs[0]);t.links.new(e.outputs[0],a.inputs[1]);t.links.new(a.outputs[0],o.inputs[0])
    else:t.links.new(d.outputs[0],o.inputs[0])
    return m
if which!='road':prep()
if which=='tele':   # 森のむこうの満月（望遠）
    night(hor=(.020,.028,.050),zen=(.010,.015,.032),amb=.6);o=sphere(52,240,480);o.data.materials.append(moonmat(.35,1.9,1.25));o.location=(0,9000,0);o.rotation_euler=(0,math.radians(-32),0)
    for x in D.objects:x.select_set(False)
    l=light('SUN',(-2,-9,1.2),(0,0,0),3.0,.5,(1,.97,.90));o.light_linking if 0 else 0
    import bpy as b_;c=D.collections.new('m');c.objects.link(o);l.light_linking.receiver_collection=c
    T=firs(1);hl=lambda x:-45.5+5*nf(x*.012,3,1,3)
    grid('h',900,300,200,60,snowmat(3,.0),lambda x,y:hl(x)-6+4*nf(y*.02,x*.02,5,3),(0,1500,0))
    for i in range(170):x=random.uniform(-130,130);y=random.uniform(1380,1560);put(random.choice(T),(x,y,hl(x)-7+4*nf(y*.02,x*.02,5,3)),random.random()*6.28,random.uniform(1.6,2.7),center=True)
    light('SUN',(-3,5,3),(0,0,0),.05,1,(.7,.8,1))
    shoot('m',dict(m1=dict(exp=.2,cam=move(dict(loc=(0,0,0),to=(14,9000,-24),lens=1250),dict(loc=(9,0,3),to=(-8,9000,-12),lens=1340)),vcam=move(dict(loc=(0,0,0),to=(4,9000,-22),lens=1900),dict(loc=(5,0,3),to=(-2,9000,-14),lens=1990)),keys=4)),spp=40)
elif which=='orbit':
    black();import numpy as np,cv2;h=cv2.imread(S+'moon_h.png',-1).astype(np.float32);h=(h-h.mean())*.0005*2.2
    def Hh(la,lo):
        y=(90-la)/180*h.shape[0]-.5;x=(lo+180)/360*h.shape[1]-.5;i,j=int(max(0,min(h.shape[0]-2,y))),int(max(0,min(h.shape[1]-2,x)));a,b=y-i,x-j;return float((h[i,j]*(1-b)+h[i,j+1]*b)*(1-a)+(h[i+1,j]*(1-b)+h[i+1,j+1]*b)*a)
    o=sphere(1737.4,900,1300,(-52,22),(-58,50),Hh);o.data.materials.append(moonmat(4.,1.15,1.1,fine=5.))
    light('SUN',(-6.5,-3.2,1.2),(0,0,0),5.0,.5)
    RL=float(os.environ.get('RL','-1.35'))
    def cm(la,lo,al,la2,lo2,l):a,b=math.radians(la),math.radians(lo);c,d=math.radians(la2),math.radians(lo2);r=1737.4+al;return dict(roll=RL,loc=(r*math.cos(a)*math.sin(b),-r*math.cos(a)*math.cos(b),r*math.sin(a)),to=(1737*math.cos(c)*math.sin(d),-1737*math.cos(c)*math.cos(d),1737*math.sin(c)),lens=l)
    shoot('m',dict(m2=dict(cam=move(cm(-46,-12,620,-20,-3,34),cm(-40,-5,430,-12,2,34)),vcam=move(cm(-44,-12,700,-22,-6,34),cm(-38,-6,520,-16,-2,34)),keys=5),
      m5=dict(cam=move(cm(-30,-30,360,-8,-16,38),cm(-24,-26,330,-3,-14,38)),keys=5)),spp=40)
elif which=='ground':   # 月の地面
    black();g=pbr('moon_01',sc=5,disp=.10,tint=(.62,.61,.60),nor=1.3);CR=[(random.uniform(-30,30),random.uniform(6,70),random.uniform(.6,1)**6*7+.5) for _ in range(130)]+[(4.5,16,3.4),(-9,24,5)]
    def H(x,y):
        v=.5*nf(x*.04,y*.04,1,4)+.05*nf(x*.4,y*.4,2,4)+max(0,(y-90)/60)**1.6*9*(1+.6*nf(x*.012,1,5,4))
        for a,b,r in CR:
            d=math.hypot(x-a,y-b)/r
            if d<1.9:v+=r*.17*((d*d-1) if d<1 else 0)+r*.055*math.exp(-((d-1)/.28)**2)
        return v
    grid('g',220,200,760,690,g,H,(0,95,0));grid('g2',11,12,460,500,g,lambda x,y:H(x,y)+.003,(0,5,0));R=[]
    for n in('moon_rock_01','moon_rock_02','moon_rock_03','moon_rock_05','moon_rock_07'):R+=imp(n)
    print([(r.name,[round(q,2) for q in r.dimensions]) for r in R])
    for i in range(520):
        x=random.gauss(0,11);y=random.uniform(1.2,48);r=random.choice(R);q=(random.random()**5*1.1+.05)/max(r.dimensions)
        if abs(x)<.5 and y<4:continue
        put(r,(x,y,H(x,y)-.02),random.random()*6.28,q,center=True)
    for x,y,q in((-2.3,5.2,1.1),(2.6,8.4,1.7),(-5.5,12,2.4)):r=random.choice(R);put(r,(x,y,H(x,y)-.1),random.random()*6,q/max(r.dimensions),center=True)
    light('SUN',(-7,1.2,3.2),(0,0,0),6,.5)
    z0=H(0,0)
    shoot('m',dict(m4=dict(exp=.75,cam=move(dict(loc=(-.6,-.2,z0+.95),to=(.6,14,z0+1.5),lens=26,fstop=8,focus=5),dict(loc=(.5,1.0,z0+.85),to=(.9,15,z0+1.6),lens=26,fstop=8,focus=5)),vcam=move(dict(loc=(-.4,-.2,z0+1.0),to=(.2,14,z0+1.9),lens=28),dict(loc=(.3,.6,z0+.95),to=(.5,14,z0+2.),lens=28)),keys=4)),spp=40)
else:   # 古いアスファルトの道（夕暮れ）
    hdri('snowy_field','2k',.62,rot=200);a=pbr('worn_asphalt',sc=2.4,disp=.02,wet=.05,nor=1.5);H=lambda x,y:-.05*(abs(x)/3)**2+.03*nf(x*.2,y*.2,1,3);grid('r',7.2,90,300,1800,a,H,(0,42,0))
    def B(x,y):e=max(0,abs(x)-3.4);return -.12+.30*min(1,e/.7)+.35*min(1,e/3)+.16*nf(x*.5,y*.5,3,4)*min(1,e/.8)
    sm=snowmat(1.7,.05)
    for q in(-1,1):grid('s',18,90,220,900,sm,B,(q*12.3,42,0))
    T=firs(1)
    for i in range(110):x=random.choice((-1,1))*random.uniform(8,30);y=random.uniform(6,85);put(random.choice(T),(x,y,B(x,y)-.1),random.random()*6.28,random.uniform(.6,1.2),center=True)
    light('SUN',(9,30,7),(0,0,0),1.2,3,(1,.88,.74))
    shoot('r',dict(m3=dict(exp=1.45,cam=move(dict(loc=(-.7,-.3,.62),to=(.1,4,-.15),lens=30,fstop=4,focus=1.6),dict(loc=(.5,1.2,.52),to=(.3,5.4,-.05),lens=30,fstop=4,focus=1.6)),vcam=move(dict(loc=(-.3,-.3,.55),to=(.0,3.4,.0),lens=36,fstop=3.2,focus=1.9),dict(loc=(.2,.8,.45),to=(.1,4.6,.02),lens=36,fstop=3.2,focus=1.9)),keys=4)),spp=40)
