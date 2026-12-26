import sys,os;sys.path.insert(0,os.environ['PHOTO_LIB'])
from mz import *
s=reset();hdri('lythwood_room','2k',1.1,rot=120)
tb=pbr('wood_table_001',sc=.55,rough=-.12);grid('table',3,3,1,1,tb)
G=glass('g',1.5);W=glass('w',1.333,(.985,.995,1))
H=.125;R=.034;th=.0014
out=[(0,0),(.026,0),(.0278,.0012),(.0285,.004)]+[(.0285+(R-.0285)*t/20,.004+(H-.004)*t/20) for t in range(1,21)]
rim=[(R-th*.25,H+.0007),(R-th*.75,H+.0007)];inn=[(R-th-(R-.0285)*t/20,H-(H-.011)*t/20) for t in range(0,21)]+[(.0255,.0085),(.022,.0074),(0,.007)]
g=lathe('glass',out+rim+inn,G)
wl=.088
def ri(z):return .0285-th+(R-.0285)*(z-.004)/(H-.004)+.0003
ins=[(0,.0068),(.022,.0072),(.0258,.0083)]+[(ri(z),z) for z in [.011+(wl-.0008-.011)*i/16 for i in range(17)]]+[(ri(wl)-.0003,wl+.0008),(ri(wl)-.0014,wl),(ri(wl)-.004,wl-.0004),(0,wl-.0004)]
w=lathe('water',ins,W)
random.seed(3)
# 水の中の小さな泡と、外側の水滴
air=glass('air',1/1.333,shadow=True);b=ico('bub',1,3,air);b.hide_render=True
for i in range(46):
    a=random.random()*6.283;z=.014+random.random()**1.5*.07;r=ri(z)-.0009;put(b,(r*math.cos(a),r*math.sin(a),z),sc=random.uniform(.00022,.0006))
for i in range(14):
    a=random.random()*6.283;r=random.random()**.5*.024;put(b,(r*math.cos(a),r*math.sin(a),wl-.001-random.random()*.0003),sc=random.uniform(.0003,.0008))
dr=ico('dr',1,3,W);dr.hide_render=True
for i in range(150):
    a=random.random()*6.283;z=random.uniform(.01,.112);r=.0285+(R-.0285)*(z-.004)/(H-.004);sc=random.uniform(.0003,.0011)*(1 if random.random()<.85 else 1.6);o=put(dr,(0,0,0))[0];o.matrix_world=Matrix.Translation((r*math.cos(a),r*math.sin(a),z))@Matrix.Rotation(a,4,'Z')@Matrix.Diagonal((sc*.55,sc,sc*1.15,1))
for x,y,q in((.062,-.03,.004),(.07,-.022,.0022),(-.055,-.05,.003),(.05,-.055,.0016),(-.063,-.043,.0014)):
    o=put(dr,(x,y,0))[0];o.matrix_world=Matrix.Translation((x,y,0))@Matrix.Diagonal((q*1.25,q,q*.42,1))
light('AREA',(-.8,.7,.6),(0,0,.05),9,.7,(1,.95,.86))
c=(0,0,.06)
cuts=dict(
 a1=dict(cam=move(dict(loc=(.05,-.52,.14),to=(0,0,.062),lens=58,fstop=4,focus=.50),dict(loc=(-.03,-.40,.115),to=(0,0,.062),lens=58,fstop=4,focus=.375)),keys=4),
 a2=dict(cam=move(dict(loc=(.17,-.20,.105),to=(.004,0,.078),lens=72,fstop=5.6,focus=.232),dict(loc=(.11,-.235,.11),to=(.0,0,.075),lens=72,fstop=5.6,focus=.232)),keys=4),
 a3=dict(cam=move(dict(loc=(-.06,-.21,.235),to=(0,0,.078),lens=62,fstop=6.3,focus=.23),dict(loc=(.03,-.20,.19),to=(0,0,.08),lens=62,fstop=6.3,focus=.20)),keys=4),
)
ICE=len(sys.argv)>1 and sys.argv[1]=='ice';END=len(sys.argv)>1 and sys.argv[1]=='end'
if ICE:
    s.cycles.max_bounces=24;s.cycles.transmission_bounces=24;s.cycles.transparent_max_bounces=24
    I=glass('ice',1.31,(.97,.99,1),rough=.02);nd=I.node_tree;gl=next(n for n in nd.nodes if n.type=='BSDF_GLASS');gg=N(nd,'TexCoord');nz=N(nd,'TexNoise',Scale=90,Detail=4);nd.links.new(gg.outputs['Object'],nz.inputs['Vector']);bp=N(nd,'Bump');bp.inputs['Strength'].default_value=.25;bp.inputs['Distance'].default_value=.001;nd.links.new(nz.outputs[0],bp.inputs['Height']);nd.links.new(bp.outputs[0],gl.inputs['Normal'])
    nf=lambda x,y,z:noise.fractal(Vector((x,y,z)),1,2,3);S6=1/1.05
    def cube(sd):
        def f(v):
            d=v.normalized();r=1/(abs(d.x)**7+abs(d.y)**7+abs(d.z)**7)**(1/7);r*=1+.07*nf(d.x*2+sd,d.y*2,d.z*2);return Vector((d.x*r,d.y*r*.95,d.z*r*.9))*.0122
        return f
    for i,(x,y,z,r) in enumerate(((-.012,-.006,.084,(.3,.2,.4)),(.0135,-.002,.082,(-.25,.35,1.1)),(.001,.0165,.083,(.15,-.3,2.)),(.002,-.0165,.0665,(.6,.5,.3)),(-.0135,.008,.060,(-.5,.2,1.4)),(.011,.0125,.0575,(.3,.7,.6)))):
        o=ico('ic',1,6,I,cube(i*5+1),(x,y,z));o.rotation_euler=r
        for j in range(26):
            q=Vector((random.gauss(0,.0032),random.gauss(0,.0032),random.gauss(0,.0036)));k=put(b,(0,0,0))[0];w_=random.uniform(.0002,.0005);k.matrix_world=Matrix.Translation(Vector((x,y,z))+q)@Matrix.Diagonal((w_,w_,w_*random.uniform(1,3),1))
    cuts=dict(i3=dict(cam=move(dict(loc=(.13,-.235,.125),to=(0,0,.074),lens=66,fstop=6.3,focus=.245),dict(loc=(.03,-.245,.115),to=(0,0,.072),lens=66,fstop=6.3,focus=.225)),keys=4))
if END:
    hdri('lythwood_room','2k',.55,rot=165);light('AREA',(-.75,.55,.30),(0,0,.05),17,.35,(1,.66,.34))
    cuts=dict(
     l1=dict(vcam=move(dict(loc=(-.14,-.46,.105),to=(0,0,.064),lens=62,fstop=3.5,focus=.45),dict(loc=(0,-.42,.10),to=(0,0,.064),lens=62,fstop=3.5,focus=.39)),cam=move(dict(loc=(-.16,-.40,.10),to=(0,0,.066),lens=62,fstop=3.5,focus=.40),dict(loc=(-.02,-.36,.095),to=(0,0,.066),lens=62,fstop=3.5,focus=.335)),keys=4),
     l3=dict(vcam=move(dict(loc=(.06,-.20,.110),to=(0,0,.078),lens=70,fstop=8,focus=.18),dict(loc=(.02,-.215,.10),to=(0,0,.078),lens=70,fstop=8,focus=.185)),cam=move(dict(loc=(.085,-.115,.108),to=(-.002,0,.080),lens=70,fstop=8,focus=.112),dict(loc=(.035,-.135,.100),to=(0,0,.078),lens=70,fstop=8,focus=.112)),keys=4),
     l5=dict(vcam=move(dict(loc=(0,-.36,.09),to=(0,0,.066),lens=60,fstop=4,focus=.33),dict(loc=(.06,-.60,.16),to=(0,0,.06),lens=60,fstop=4,focus=.58)),cam=move(dict(loc=(.0,-.30,.085),to=(0,0,.068),lens=60,fstop=4,focus=.275),dict(loc=(.05,-.56,.15),to=(0,0,.062),lens=60,fstop=4,focus=.545)),keys=4))
shoot('a',cuts,spp=52)
