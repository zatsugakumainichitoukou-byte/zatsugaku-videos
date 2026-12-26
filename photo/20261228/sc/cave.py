import sys,os;sys.path.insert(0,os.environ['PHOTO_LIB'])
from mz import *
import numpy as np
s=reset();hdri('brown_photostudio_02','1k',.004);random.seed(8);nf=lambda x,y,z,o=5:noise.fractal(Vector((x,y,z)),1,2.1,o)
def stone():
    m,t,o=nt('lime');p=prin(t,Roughness=.35);s.cycles.max_bounces=5;s.cycles.diffuse_bounces=2;s.cycles.glossy_bounces=2;s.cycles.transmission_bounces=5;s.cycles.use_light_tree=True
    g=N(t,'NewGeometry');mp=N(t,'Mapping');mp.inputs['Scale'].default_value=(1,1,.28);t.links.new(g.outputs['Position'],mp.inputs[0])
    a=N(t,'TexNoise',Scale=1.7,Detail=9,Roughness=.62);t.links.new(mp.outputs[0],a.inputs['Vector']);r=ramp(t,(.30,(.10,.055,.030)),(.44,(.33,.20,.11)),(.56,(.55,.40,.25)),(.70,(.78,.68,.53)));t.links.new(a.outputs[0],r.inputs[0]);tx=N(t,'TexImage');tx.image=D.images.load(AS+'rock_wall_10/diff.jpg');tx.projection='BOX';tx.projection_blend=.35;ms=N(t,'Mapping');ms.inputs['Scale'].default_value=(.75,.75,.75);t.links.new(g.outputs['Position'],ms.inputs[0]);t.links.new(ms.outputs[0],tx.inputs[0]);bw=N(t,'RGBToBW');t.links.new(tx.outputs[0],bw.inputs[0]);cr=ramp(t,(.05,(.35,.33,.30)),(.42,(1.25,1.25,1.25)));t.links.new(bw.outputs[0],cr.inputs[0]);ml=N(t,'Mix',data_type='RGBA',blend_type='MULTIPLY');ml.inputs[0].default_value=.9;t.links.new(r.outputs[0],ml.inputs[6]);t.links.new(cr.outputs[0],ml.inputs[7]);t.links.new(ml.outputs[2],p.inputs['Base Color'])
    b=N(t,'TexNoise',Scale=26,Detail=8,Roughness=.65);mp2=N(t,'Mapping');mp2.inputs['Scale'].default_value=(1,1,.5);t.links.new(g.outputs['Position'],mp2.inputs[0]);t.links.new(mp2.outputs[0],b.inputs['Vector']);w=N(t,'TexNoise',Scale=230,Detail=4);t.links.new(g.outputs['Position'],w.inputs['Vector'])
    bu=N(t,'Bump');bu.inputs['Strength'].default_value=.55;bu.inputs['Distance'].default_value=.03;dx=N(t,'TexImage');dx.image=D.images.load(AS+'rock_wall_10/disp.'+('jpg' if os.path.exists(AS+'rock_wall_10/disp.jpg') else 'png'));dx.image.colorspace_settings.name='Non-Color';dx.projection='BOX';dx.projection_blend=.35;t.links.new(ms.outputs[0],dx.inputs[0]);mh=N(t,'Math',operation='MULTIPLY_ADD');mh.inputs[1].default_value=1.4;t.links.new(dx.outputs[0],mh.inputs[0]);t.links.new(b.outputs[0],mh.inputs[2]);t.links.new(mh.outputs[0],bu.inputs['Height']);b2=N(t,'Bump');b2.inputs['Strength'].default_value=.35;b2.inputs['Distance'].default_value=.0025;t.links.new(w.outputs[0],b2.inputs['Height']);t.links.new(bu.outputs[0],b2.inputs['Normal']);t.links.new(b2.outputs[0],p.inputs['Normal'])
    rr=ramp(t,(.42,(.10,.10,.10)),(.60,(.50,.50,.50)));t.links.new(b.outputs[0],rr.inputs[0]);t.links.new(rr.outputs[0],p.inputs['Roughness']);t.links.new(p.outputs[0],o.inputs[0]);return m
M=stone()
# 洞くつの管
def tube(a,y):
    w=2.6+1.1*nf(.2,y*.16,0,3)+(1.6 if y>5 else 0)*min(1,max(0,(y-5)/4));r=w*(1+.24*nf(math.cos(a)*1.3,math.sin(a)*1.3+7,y*.32,6)+.05*nf(math.cos(a)*6,math.sin(a)*6,y*1.7,5));x=r*math.cos(a)*1.15;z=1.1+r*math.sin(a)*.78
    if z<-.12:z=-.12+(z+.12)*.18+.16*nf(x*.8,y*.8,4,5)
    return x,z
ny,na=330,300;V=[];F=[]
for j in range(ny):
    y=-6+30*j/(ny-1)
    for i in range(na):x,z=tube(2*math.pi*i/na,y);V.append((x,y,z))
for j in range(ny-1):
    for i in range(na):k=(i+1)%na;F.append((j*na+i,j*na+k,(j+1)*na+k,(j+1)*na+i))
mesh('tube',V,F,M);grid('end',14,14,2,2,M).matrix_world=Matrix.Translation((0,23.5,0))@Matrix.Rotation(math.pi/2,4,'X')
def tite(L,r,seed,up=False,seg=48):
    n=int(40+L*40);P=[]
    for i in range(n+1):
        t=i/n;q=r*((1-t)**.75*.92+.05)*(1+.025*math.sin(t*L*31+seed)+.16*nf(seed,t*L*4,1,5))+ (r*.9*math.exp(-t*9))
        if up:q=r*(1-t**2.6)**.5*(1+.05*math.sin(t*L*17+seed)+.15*nf(seed,t*L*4,2,4))+r*.6*math.exp(-t*7)
        P.append((max(.0006,q),(t*L if up else -t*L)))
    P.append((0,(L+.002 if up else -L-.003)));o=lathe('tite',P,M,seg)
    for v in o.data.vertices:
        a=math.atan2(v.co.y,v.co.x);q=1+.24*nf(math.cos(a)*1.5+seed,math.sin(a)*1.5,v.co.z*2.2,5);v.co.x*=q;v.co.y*=q
    o.hide_render=True;return o
T=[tite(random.uniform(.35,1.5),random.uniform(.05,.15),i*3.1) for i in range(12)];S=[tite(random.uniform(.3,1.1),random.uniform(.09,.2),50+i*3.1,True) for i in range(7)]
def ceil(x,y):
    b=None
    for i in range(20,130):
        X,Z=tube(math.pi*i/150,y)
        if b is None or abs(X-x)<abs(b[0]-x):b=(X,Z)
    return b[1]
for i in range(210):
    y=random.uniform(3.2,20);x=random.gauss(0,1.7)
    if abs(x)<.45 and y<6:continue
    z=ceil(x,y);k=random.choice((1,1,2,3))
    for j in range(k):put(random.choice(T),(x+random.gauss(0,.12),y+random.gauss(0,.12),z+.08),random.random()*6,random.uniform(.25,1.0)*(1.15 if y>8 else .75))
for i in range(60):
    y=random.uniform(4,20);x=random.choice((-1,1))*random.uniform(1.1,3.2);put(random.choice(S),(x,y,-.15),random.random()*6,random.uniform(.4,1.2))
for x,y in((-1.9,8.2),(2.3,10.5),(-2.6,13)):
    z=ceil(x,y);o=tite(z+.4,.17,x);o.hide_render=False;o.location=(x,y,z+.1);put(S[2],(x,y,-.2),0,1.6)
HER=tite(1.02,.105,77);HER.hide_render=False;HER.location=(.35,6.6,ceil(.35,6.6)+.05);hz_=HER.location.z-1.02
# 地底湖
W=glass('w',1.333,(.86,.95,.94),abs_=(.45,.80,.78),dens=.35);pool=grid('pool',12,18,260,390,W,None,(0,12,-.02));PV=np.empty(len(pool.data.vertices)*3,np.float32);pool.data.vertices.foreach_get('co',PV);PV=PV.reshape(-1,3)
RC=(.3,7.0)
def ripple(u,k):
    t=u*4.4;r=np.hypot(PV[:,0]-RC[0],PV[:,1]-RC[1]);z=np.zeros(len(r),np.float32)
    for t0 in(-1.4,.5,3.0):
        T_=t-t0
        if T_>0:c=.42;z+=.0085*np.sin(30*(r-c*T_))*np.exp(-((r-c*T_*.86)/(.10+.10*T_))**2)*np.exp(-T_*.42)*np.minimum(1,T_*6)
    V_=PV.copy();V_[:,2]=-.02+z;pool.data.vertices.foreach_set('co',V_.ravel());pool.data.update()
# 灯り
gloss(True)
def L_(loc,e,col,r=.05):return light('POINT',loc,(0,0,0),e,r,col)
L_((-1.75,4.6,.25),70,(1,.70,.40));L_((2.3,8.6,.25),120,(1,.76,.48));L_((-2.5,12.2,.35),150,(.50,.75,1),.1);L_((1.5,16.5,.5),190,(.58,.80,1),.1);L_((-.2,20.5,1.2),160,(1,.78,.5),.1);L_((1.2,6.1,.9),10,(1,.86,.66));L_((-.55,8.0,2.0),16,(.65,.84,1))
hl=light('SPOT',(0,-5,1.2),(0,3,1),150,55,(1,.93,.82));hl.data.shadow_soft_size=.03
gloss(True) # しずくのアップ（別の場所）
ox=60.;tp=tite(.5,.022,5,seg=128);tp.hide_render=False;tp.location=(ox,0,.5);grid('bk',6,4,120,80,M,lambda x,y:.4*nf(x,y,3,5)).matrix_world=Matrix.Translation((ox,2.2,.4))@Matrix.Rotation(math.pi/2,4,'X')
for i in range(9):put(random.choice(T),(ox+random.uniform(-.7,.7),random.uniform(.5,1.6),.9),random.random()*6,random.uniform(.5,.9))
light('AREA',(ox-.35,-.1,.12),(ox,0,0),1.7,.12,(1,.84,.6));light('AREA',(ox+.4,.5,-.1),(ox,0,.03),6,.2,(.6,.8,1));light('AREA',(ox-1,1.0,.3),(ox,2.2,.4),20,.4,(1,.7,.42))
nz=70;Q=[(.004*(1-i/nz),-.01*i/nz) for i in range(nz+1)];dp=lathe('dp',[(max(1e-5,r) if i<nz else 0,z) for i,(r,z) in enumerate(Q)],W,72);base=np.empty(len(dp.data.vertices)*3,np.float32);dp.data.vertices.foreach_get('co',base);base=base.reshape(-1,3);idx=np.clip(np.round(-base[:,2]/.01*nz),0,nz).astype(int);ang=np.arctan2(base[:,1],base[:,0]);dp.location=(ox,0,-.0025)
fb=ico('fb',1,4,W)
def prof(q,c,r0,h=.006):
    i=np.arange(nz+1)/nz;z=-h+(h+c+q)*np.sin(i*np.pi/2)**1.12;sp=np.sqrt(np.clip(q*q-(z-c)**2,0,None));nk=.0011+(r0-.0021)*np.clip((z+h)/h,0,1)+(q-.0011-(r0-.0021))*np.clip((z+h)/(c+h),0,1)**2.6;return np.where(z<c,np.maximum(nk,sp*(z>c-q*.75)*np.clip((z-c+q*.75)/(q*.75),0,1)**.5),sp),-z
def dripf(u,k):
    if u<.70:
        e=u/.70;q=.0017+.0017*e**.8;c=.0002+.0036*e**2.2;r0=.0023;fb.location=(ox,0,-9);fb.scale=(.001,)*3
    else:
        e=(u-.70)/.30;q=.0017-.0002*math.sin(e*26)*math.exp(-e*4);c=.0006+.0011*math.exp(-e*7)*math.cos(e*24);r0=.0023;T_=e*1.0;z=-.0064-.0032*(T_*2.2)-.0135*(T_*2.2)**2;w=.10*math.sin(e*30)*math.exp(-e*3);fb.location=(ox,0,z);fb.scale=(.0030*(1-w/2),.0030*(1-w/2),.0030*(1+w))
    c=max(c,.0003);r,z=prof(q,c,r0);V_=np.stack([r[idx]*np.cos(ang),r[idx]*np.sin(ang),z[idx]],-1).astype(np.float32);dp.data.vertices.foreach_set('co',V_.ravel());dp.data.update()
dripf(.5,0)
cuts=dict(
 e1=dict(cam=move(dict(loc=(.0,-4.6,.95),to=(.0,3,1.05),lens=24,fstop=8,focus=5),dict(loc=(.1,-1.0,.85),to=(.1,6,1.15),lens=24,fstop=8,focus=5)),keys=4),
 e2=dict(cam=move(dict(loc=(-.7,3.3,.75),to=(.2,12,1.5),lens=23,fstop=8,focus=6),dict(loc=(.55,3.9,.8),to=(.1,12,1.45),lens=23,fstop=8,focus=6)),keys=4),
 e3=dict(cam=move(dict(loc=(-1.0,7.3,1.3),to=(-2.3,9.2,2.2),lens=40,fstop=4,focus=2.2),dict(loc=(-.7,7.6,1.5),to=(-2.1,9.6,2.5),lens=40,fstop=4,focus=2.2)),keys=4,exp=1.9),
 e4=dict(cam=move(dict(loc=(ox+.012,-.085,.004),to=(ox,0,.0015),lens=72,fstop=11,focus=.085),dict(loc=(ox+.006,-.078,-.001),to=(ox,0,-.002),lens=72,fstop=11,focus=.078)),nk=90,exp=0,um=lambda k:k/30*.7 if k<30 else .7+(k-30)/59*.3,anim=True,pre=dripf,res=.6,spp=28),
 e5=dict(cam=move(dict(loc=(.1,5.3,.42),to=(.3,7.4,-.05),lens=38,fstop=5.6,focus=1.8),dict(loc=(.3,5.35,.40),to=(.3,7.4,-.02),lens=38,fstop=5.6,focus=1.75)),nk=46,anim=True,pre=ripple,res=.6,spp=24),
 e6=dict(cam=move(dict(loc=(-.55,4.6,.9),to=(.35,6.6,1.65),lens=36,fstop=3.2,focus=2.2),dict(loc=(.0,4.5,.95),to=(.35,6.6,1.65),lens=36,fstop=3.2,focus=2.15)),keys=4),
)
shoot('e',cuts,spp=36,exposure=.75)
