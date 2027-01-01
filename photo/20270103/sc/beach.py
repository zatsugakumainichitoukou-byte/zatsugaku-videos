# 浜辺: white=南の島の白い浜 c3,c4 / green=緑の浜 c7 / quartz=鳴き砂の浜 e1,e2 / dawn=朝の浜 m5
from common import *;from common import _m
which=sys.argv[1];s=reset();s.view_settings.look='AgX - Punchy' if which in('white','quartz') else s.view_settings.look;s.cycles.max_bounces=8;s.cycles.transmission_bounces=6;s.cycles.diffuse_bounces=2;random.seed(7);rg=np.random.default_rng(7)
def h(X,Y):   # 岸は y=10 あたり。奥（+y）が海
    e=8.5+.9*vnoise(X,0*X+3,.06,1,2)+.5*np.sin(X*.16+1)+.25*np.sin(X*.55);d=Y-e;z=np.where(d<0,-.055*d*(1+.25*np.tanh(-d*.15)),-.055*d-.0045*np.clip(d,0,30)**1.5);z=np.where(d<-7,z+.10*np.maximum(0,-d-7)**1.1*.35,z);return z+.018*vnoise(X,Y,.5,4,3)*np.clip(-d/2+.3,.1,1)+np.where(d>0,.10*vnoise(X,Y,.10,6,3)*np.clip(d/5,0,1),0)
SKY={'white':('kloofendal_48d_partly_cloudy_puresky',1.0,120),'green':('kloofendal_43d_clear_puresky',.9,120),'quartz':('kloofendal_43d_clear_puresky',.9,0),'dawn':('qwantani_sunset_puresky',.9,float(os.environ.get('ROT','0')))}[which];sv=Vector({'white':(-.45,-.25,.75),'green':(-.6,-.1,.7),'quartz':(-.85,.35,.50),'dawn':(-.25,1,.16)}[which]);hdri(SKY[0],'4k',SKY[1],sun=sv)
c1,c2={'white':((.86,.80,.69),(.80,.73,.61)),'green':((.215,.200,.085),(.140,.135,.055)),'quartz':((.80,.61,.40),(.70,.51,.32)),'dawn':((.50,.37,.25),(.42,.30,.20))}[which]
M=sandmat(c1,c2,rip=.11,ramt={'white':.22,'green':.25}.get(which,.45),rdir=1.45,tex='sand_03',ts=1.8,wet=(.015,.085),slip=False)
field(h,-26,26,-3,24,1300,1300,M,1.6);field(lambda X,Y:h(X,Y)-np.where((np.abs(X)<25.5)&(Y<23.5),.6,0),-260,260,-3,200,400,300,M,1.5)
# 海: 浅いほど明るい水色（水の色は深さで濃くなる）
ab,den={'white':((.16,.84,.90),1.15),'green':((.12,.55,.66),.9),'quartz':((.25,.68,.72),.8),'dawn':((.25,.55,.62),.8)}[which]
W=glass('w',1.333,(1,1,1),rough=.0,abs_=ab,dens=den);nd=W.node_tree;gl=next(n for n in nd.nodes if n.type=='BSDF_GLASS');g=N(nd,'NewGeometry');b0=None
for sc,st,di in((.9,.5,.10),(3.2,.45,.03),(11,.4,.008)):
    n=N(nd,'TexNoise',Scale=sc,Detail=3,Roughness=.5);mp=N(nd,'Mapping');mp.inputs['Scale'].default_value=(.55,1.5,1);nd.links.new(g.outputs['Position'],mp.inputs[0]);nd.links.new(mp.outputs[0],n.inputs['Vector']);b=N(nd,'Bump');b.inputs['Strength'].default_value=st;b.inputs['Distance'].default_value=di;nd.links.new(n.outputs[0],b.inputs['Height'])
    if b0:nd.links.new(b0.outputs[0],b.inputs['Normal'])
    b0=b
nd.links.new(b0.outputs[0],gl.inputs['Normal'])
sw=lambda X,Y:-.005+.030*np.sin(Y*.9+.5*np.sin(X*.15)+.3*X*.1)*np.clip((Y-7)/8,0,1)+.05*vnoise(X,Y,.16,9,3)*np.clip((Y-8)/10,0,1)
sw0=sw;sw=lambda X,Y:np.where(Y>45,sw0(X,Y)*np.clip((75-Y)/30,0,1)-.004*np.clip((Y-45)/30,0,1),sw0(X,Y))
field(lambda X,Y:sw(X,Y),-26,26,3,80,600,900,W,1.7)
field(lambda X,Y:sw(X,Y),-260,-26,3,80,300,120,W);field(lambda X,Y:sw(X,Y),26,260,3,80,300,120,W)
# 沖の海: 水平線まで
m,t,o=nt('far');p=prin(t,Roughness=.06,IOR=1.333);p.inputs['Base Color'].default_value=(*{'white':(.006,.16,.20),'green':(.004,.035,.07),'quartz':(.008,.055,.075),'dawn':(.01,.03,.04)}[which],1);g=N(t,'NewGeometry');n=N(t,'TexNoise',Scale=.9,Detail=7,Roughness=.62);mp=N(t,'Mapping');mp.inputs['Scale'].default_value=(.45,1.4,1);t.links.new(g.outputs['Position'],mp.inputs[0]);t.links.new(mp.outputs[0],n.inputs['Vector']);b=N(t,'Bump');b.inputs['Strength'].default_value=.55;b.inputs['Distance'].default_value=.16;t.links.new(n.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal']);t.links.new(p.outputs[0],o.inputs[0]);far=grid('far',9000,6000,2,2,m,None,(0,3079.5,-.006))
# 波打ち際の泡
fm,t,o=nt('foam');df=prin(t,Roughness=.9);df.inputs['Base Color'].default_value=(.92,.94,.94,1);tr=N(t,'BsdfTransparent');mx=N(t,'MixShader');g=N(t,'NewGeometry');v=N(t,'TexVoronoi',Scale=21);v.feature='DISTANCE_TO_EDGE';n=N(t,'TexNoise',Scale=2.2,Detail=7,Roughness=.7);n2=N(t,'TexNoise',Scale=6,Detail=4);va=N(t,'VectorMath',operation='MULTIPLY_ADD');va.inputs[1].default_value=(.55,.55,0);t.links.new(n2.outputs['Color'],va.inputs[0]);t.links.new(g.outputs['Position'],va.inputs[2]);t.links.new(va.outputs[0],v.inputs['Vector']);t.links.new(g.outputs['Position'],n.inputs['Vector']);at=N(t,'Attribute',attribute_name='fo')
ce=ramp(t,(0,(1,)*3),(.10,(0,)*3));t.links.new(v.outputs['Distance'],ce.inputs[0]);a=_m(t,'ADD',_m(t,'MULTIPLY',ce.outputs[0],.42),_m(t,'SUBTRACT',_m(t,'MULTIPLY',n.outputs[0],2.5),1.08));a=_m(t,'MULTIPLY',a,at.outputs['Fac']);cl_=N(t,'Clamp');t.links.new(a,cl_.inputs[0]);t.links.new(cl_.outputs[0],mx.inputs[0]);t.links.new(tr.outputs[0],mx.inputs[1]);t.links.new(df.outputs[0],mx.inputs[2]);t.links.new(mx.outputs[0],o.inputs[0])
fo=field(lambda X,Y:np.maximum(sw(X,Y),h(X,Y))+.006,-26,26,5,16,900,500,fm);co=np.empty(len(fo.data.vertices)*3,np.float32);fo.data.vertices.foreach_get('co',co);co=co.reshape(-1,3);hh=h(co[:,0],co[:,1]);k=np.exp(-((hh-.012)/.020)**2)*1.5+np.exp(-((hh+.075+.03*vnoise(co[:,0],co[:,1],.12,3,2))/.018)**2)*1.0;at=fo.data.attributes.new('fo','FLOAT','POINT');at.data.foreach_set('value',np.clip(k,0,1.5).astype(np.float32))
if which=='green':
    L=imp('coast_land_rocks_02')+imp('coastal_cliff_01')+imp('namaqualand_boulder_02')+imp('namaqualand_boulder_05')
    for x in L:
        for m_ in x.data.materials:
            for nd_ in list(m_.node_tree.nodes):
                if nd_.type=='BSDF_PRINCIPLED':
                    bc=nd_.inputs['Base Color'];lk=bc.links[0].from_socket if bc.links else None
                    if lk:hs=m_.node_tree.nodes.new('ShaderNodeHueSaturation');hs.inputs['Value'].default_value=.45;hs.inputs['Saturation'].default_value=.7;m_.node_tree.links.new(lk,hs.inputs['Color']);m_.node_tree.links.new(hs.outputs[0],bc)
    bb=lambda x:max(x.dimensions);rk=L[:1]
    for i in range(70):
        x=random.choice((-1,1))*random.uniform(3.5,16) if i>8 else random.uniform(-9,9);y=random.uniform(6.5,15);o_=random.choice(rk);put(o_,(x,y,float(h(np.array([x]),np.array([y]))[0])-.06),random.random()*6,random.uniform(.15,.9)/bb(o_)*(1.6 if abs(x)>7 else .7),center=True)
    for x,y,q,r in((-15,13,11,0.4),(-22,18,15,2.),(17,15,10,3.),(25,20,16,1.)):o_=L[0];put(o_,(x,y,-.3),r,q/bb(o_),center=True)
if which in('white','quartz','dawn'):   # 小さな貝がら・サンゴのかけら
    cm=gmat('bit',((0,(.90,.86,.80)),(.7,(.84,.74,.64)),(1,(.55,.42,.34))),rough=.6);G=[grain(i+200,cm,.5,4,(random.uniform(1,2.2),1,random.uniform(.3,.8))) for i in range(7)];n=dict(quartz=130,dawn=420).get(which,420);x,y=rg.uniform(-7,7,n),rg.uniform(-2,8.2,n);P=np.c_[x,y,h(x,y)+.004];scatter(G,P,rg.lognormal(-4.1,.5,n),rg,flat=.5)
light('SUN',sv*50,(0,0,0),{'white':4.6,'green':4.2,'quartz':4.0,'dawn':2.6}[which],.55,{'dawn':(1,.62,.36),'quartz':(1,.88,.70)}.get(which,(1,.95,.86)))
Z=lambda x,y:float(h(np.array([x]),np.array([y]))[0])
c={'white':dict(c3=dict(cam=move(dict(loc=(-4,-1.5,2.3),to=(4,18,-.4),lens=28),dict(loc=(-1.5,.5,2.1),to=(5,20,-.3),lens=28)),vcam=move(dict(loc=(-2,-2,2.3),to=(1.5,18,-.6),lens=28),dict(loc=(-.5,.2,2.1),to=(2,20,-.5),lens=28)),keys=4),
  c4=dict(cam=move(dict(loc=(-9,7.2,.62),to=(8,11.5,-.1),lens=38,fstop=5.6,focus=6),dict(loc=(-7,7.0,.58),to=(9,12,-.1),lens=38,fstop=5.6,focus=6)),vcam=move(dict(loc=(-7,7.1,.72),to=(6,12,-.5),lens=32,fstop=5.6,focus=6),dict(loc=(-5,7.0,.66),to=(8,12,-.4),lens=32,fstop=5.6,focus=6)),keys=4)),
 'green':dict(c7=dict(cam=move(dict(loc=(3.5,-.5,2.0),to=(-5,16,-.3),lens=30),dict(loc=(1,1,1.8),to=(-6,18,-.2),lens=30)),vcam=move(dict(loc=(2,-1,2.2),to=(-3,16,-.6),lens=27),dict(loc=(.5,.6,2.0),to=(-4,18,-.5),lens=27)),keys=4)),
 'quartz':dict(e1=dict(cam=move(dict(loc=(-3,0,Z(-3,0)+.55),to=(5,12,.1),lens=30,fstop=5.6,focus=4),dict(loc=(-1.2,1.0,Z(-1.2,1)+.55),to=(6,13,.1),lens=30,fstop=5.6,focus=4)),keys=4),
  e2=dict(cam=move(dict(loc=(1,2,Z(1,2)+.30),to=(1.6,3.6,Z(1.6,3.6)),lens=45,fstop=4,focus=1.6),dict(loc=(.6,2.3,Z(.6,2.3)+.28),to=(1.5,3.9,Z(1.5,3.9)),lens=45,fstop=4,focus=1.6)),keys=4)),
 'dawn':dict(m5=dict(cam=move(dict(loc=(-4,2,Z(-4,2)+.8),to=(0,20,.5),lens=30),dict(loc=(-2,3.5,Z(-2,3.5)+.75),to=(-1,22,.6),lens=30)),vcam=move(dict(loc=(-2,1,Z(-2,1)+1.0),to=(0,20,.2),lens=27),dict(loc=(-1,2.6,Z(-1,2.6)+.9),to=(-.5,22,.3),lens=27)),keys=4))}[which]
shoot('b',c,spp=36,exposure=dict(dawn=-1.25,white=.75,quartz=.45).get(which,0))
