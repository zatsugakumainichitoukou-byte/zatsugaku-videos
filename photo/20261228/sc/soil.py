import sys,os;sys.path.insert(0,os.environ['PHOTO_LIB'])
from mz import *
import numpy as np
s=reset();hdri('kloppenheim_06_puresky','4k',.8,rot=60);random.seed(2)
def H(x,y):return noise.fractal(Vector((x*9,y*9,2)),1,2,5)*.007+noise.fractal(Vector((x*60,y*60,5)),1,2,3)*.0011
hh0=H(0,0)
m=pbr('brown_mud_dry',sc=.34,disp=.012,nor=1.2);t=m.node_tree;p=t.nodes[m['p']]
# ぬれた跡（半径を毎コマ変える）
g=N(t,'NewGeometry');d=N(t,'VectorMath',operation='DISTANCE');d.inputs[1].default_value=(0,0,hh0);t.links.new(g.outputs['Position'],d.inputs[0]);nz=N(t,'TexNoise',Scale=260,Detail=5);co=N(t,'TexCoord');t.links.new(co.outputs['Object'],nz.inputs['Vector'])
a=N(t,'Math',operation='MULTIPLY_ADD');a.inputs[1].default_value=.006;t.links.new(nz.outputs[0],a.inputs[0]);t.links.new(d.outputs['Value'],a.inputs[2]);R=N(t,'Value');R.outputs[0].default_value=0
w=N(t,'MapRange');w.inputs[1].default_value=0;t.links.new(R.outputs[0],w.inputs[2]);w.inputs[3].default_value=1;w.inputs[4].default_value=0;sb=N(t,'Math',operation='SUBTRACT');t.links.new(a.outputs[0],sb.inputs[0]);sb.inputs[1].default_value=.003
lt=N(t,'Math',operation='SUBTRACT');t.links.new(R.outputs[0],lt.inputs[0]);t.links.new(sb.outputs[0],lt.inputs[1]);ml=N(t,'Math',operation='MULTIPLY');t.links.new(lt.outputs[0],ml.inputs[0]);ml.inputs[1].default_value=700;ml.use_clamp=True
c0=p.inputs['Base Color'].links[0].from_socket;hs=N(t,'HueSaturation');hs.inputs['Value'].default_value=.42;hs.inputs['Saturation'].default_value=1.2;t.links.new(c0,hs.inputs['Color']);mx=N(t,'Mix',data_type='RGBA');t.links.new(ml.outputs[0],mx.inputs[0]);t.links.new(c0,mx.inputs[6]);t.links.new(hs.outputs[0],mx.inputs[7]);t.links.new(mx.outputs[2],p.inputs['Base Color'])
r0=p.inputs['Roughness'].links[0].from_socket;q=N(t,'Mix');t.links.new(ml.outputs[0],q.inputs[0]);t.links.new(r0,q.inputs[2]);q.inputs[3].default_value=.22;t.links.new(q.outputs[0],p.inputs['Roughness'])
grid('soil',.5,.5,560,560,m,H);grid('far',8,8,60,60,pbr('brown_mud_dry',sc=.7),lambda x,y:-.012+noise.noise(Vector((x*2,y*2,0)))*.03-(.03 if abs(x)<.25 and abs(y)<.25 else 0))
st=imp('stone_01')
for i in range(170):
    x,y=random.uniform(-.2,.2),random.uniform(-.08,.24);q_=random.uniform(.006,.035)*(1+2*(random.random()<.07))
    if math.hypot(x,y)<.024 or(abs(x)<.03 and y<0):continue
    put(st,(x,y,H(x,y)-.0004),random.random()*6.28,q_,(random.random()*6,random.random()*6),center=True)
gr=imp('grass_medium_01')
for i in range(14):x,y=random.uniform(-.24,.24),random.uniform(.1,.5);put(random.choice(gr),(x,y,-.004),random.random()*6,random.uniform(.25,.5),center=True)
W=glass('w',1.333,(.97,.98,.985));nr,na=40,96
V=[(0,0,0)]*((nr*2)*na);F=[((i+1)*na+j,(i+1)*na+(j+1)%na,i*na+(j+1)%na,i*na+j) for i in range(nr*2-1) for j in range(na)]
D0=mesh('drop',[(math.cos(j)*.001*i,math.sin(j)*.001*i,0) for i in range(nr*2) for j in range(na)],F,W)
bl=ico('sp',1,2,W);bl.hide_render=True;SP=[]
for i in range(130):
    a=random.random()*6.283;v=random.uniform(.05,.20);el=random.uniform(.45,1.25);SP.append((a,v*math.cos(el),v*math.sin(el),random.uniform(.00012,.00055)*(1 if random.random()<.8 else 1.6),random.uniform(0,.05),put(bl,(0,0,-1))[0]))
r0=.0026
def st_(u,k):
    ti=.27;aa=np.linspace(0,2*np.pi,na,endpoint=False)
    if u<ti:
        f=u/ti;z=hh0+r0+.034*(1-f**1.25);th=np.linspace(0,np.pi,nr*2)[:,None];r=r0*np.sin(th)*1.04;zz=z+r0*.95*np.cos(th)*(1+.0*th);co=np.stack([r*np.cos(aa),r*np.sin(aa),np.broadcast_to(zz,(nr*2,na))],-1);R.outputs[0].default_value=0
    else:
        e=min(1,(u-ti)/.34);Rt=r0*(1+2.6*(1-(1-e)**2.6));vol=4/3*r0**3*(1-.75*max(0,(u-.5)/.5));h=vol/(Rt*Rt)*1.25+.00005;rr=np.linspace(0,1,nr)[:,None];lob=1+.09*e*np.sin(aa*9+1)+.05*e*np.sin(aa*17+2.);cr=.0034*math.exp(-((e-.35)/.28)**2)
        top=h*(.45+.75*rr**5)*np.sqrt(np.clip(1-rr**14,0,1))+cr*rr**7*(1+.45*np.sin(aa*9+1))*np.sqrt(np.clip(1-rr**30,0,1));bot=-.0008*np.ones_like(rr)*np.ones(na)
        r=Rt*rr*lob*(1+.12*(cr/.0034)*rr**7);T_=np.stack([r*np.cos(aa),r*np.sin(aa),hh0+top],-1);B=np.stack([r*np.cos(aa),r*np.sin(aa),hh0+bot],-1)[::-1];co=np.concatenate([T_,B]);R.outputs[0].default_value=Rt*1.25*min(1,e*1.3)+.004*max(0,(u-.55))
    D0.data.vertices.foreach_set('co',co.astype(np.float32).ravel());D0.data.update()
    for a,vh,vz,q,dl,o in SP:
        T=(u-ti-dl*.5)*.62
        if T<=0:o.location=(0,0,-1);o.scale=(0,0,0);continue
        x=.003+vh*T;z=hh0+.0012+vz*T-.5*.72*T*T
        if z<hh0:z=-1
        o.location=(x*math.cos(a),x*math.sin(a),z);o.scale=(q,q,q)
def wet(u,k):
    st_(1.0,0);R.outputs[0].default_value=.6;D0.hide_render=True
    for q in SP:q[5].hide_render=True
light('SUN',(-3,2.4,1.7),(0,0,0),3.6,1.2,(1,.92,.8))
cuts=dict(
 d2=dict(cam=move(dict(loc=(.012,-.105,.034),to=(0,0,hh0+.009),lens=62,fstop=9,focus=.108),dict(loc=(.0,-.092,.030),to=(0,0,hh0+.007),lens=62,fstop=9,focus=.096)),nk=84,anim=True,pre=st_,res=.6,spp=24),
 d3=dict(cam=move(dict(loc=(-.06,-.13,.10),to=(-.01,.03,.0),lens=50,fstop=5.6,focus=.185),dict(loc=(.035,-.11,.085),to=(.005,.035,.0),lens=50,fstop=5.6,focus=.165)),keys=4,exp=.7,pre=wet),
)
shoot('d',cuts,spp=40)
