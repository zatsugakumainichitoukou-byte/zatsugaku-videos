# 砂丘: day=夕方の砂丘 f1,f2,f3 / vista=歩く砂漠 a3,m6 / night=雷の夜 j1(暗い)・j1L(光った) / storm=砂あらし h2
from common import *
which=sys.argv[1];s=reset();s.cycles.max_bounces=5;s.cycles.diffuse_bounces=3
CR=which in('crest','night','storm','slip')
FAR=[(-75,150,70,110,24,4,15,7),(70,190,98,130,27,4,18,8),(-10,290,84,170,32,4,22,5),(-190,330,75,180,38,4,22,6),(190,380,95,190,40,4,24,9),(0,520,82,300,50,4,30,13),(-300,560,80,300,56,4,40,14),(300,600,95,320,60,4,40,15)]
W1=[(3,48,80,62,15,3.6,7.5,3),(38,72,86,60,12,4,6,4),(-44,70,78,52,11,4,6,12)]+FAR if CR else [(0,62,8,70,19,4.2,11,3),(-70,120,-14,90,24,4,14,4),(85,135,12,95,27,4,15,7),(10,215,4,150,34,4,22,8),(-150,260,10,160,38,4,20,5),(170,300,-9,170,42,4,20,6),(-46,22,-22,40,7.5,4.4,7,9),(50,25,25,46,8,4.6,7,12),(0,420,3,300,52,4,40,13),(-240,480,-6,300,60,4,40,14),(260,520,8,320,62,4,40,15)]
H0=dunes(W1)
def h(X,Y):
    return np.maximum(H0(X,Y),-1.2+1.1*vnoise(X,Y,.02,3))+.35*vnoise(X,Y,.05,5,3)
ro=.25
if which in('day','vista','crest','slip'):
    sd=Vector((-1.0,.35,.33)) if which!='crest' else Vector((1.0,.40,.25));sd=Vector((-.55,-.85,.42)) if which=='slip' else sd
    hdri('qwantani_late_afternoon_puresky','4k',.75,sun=sd)
    M=sandmat((.66,.345,.135),(.56,.27,.10),rip=.15,ramt=.55,rdir=.15 if not CR else 1.3);light('SUN',sd*100,(0,0,0),6.0,.55,(1,.78,.52))
elif which=='night':
    M=sandmat((.46,.34,.24),(.36,.26,.18),rip=.15,ramt=.55,rdir=.15)
field(h,-34,34,-6,60,1500,1500,M,1.5);field(lambda X,Y:h(X,Y)-np.where((np.abs(X)<33.5)&(Y<59.5),2.5,0),-420,420,-6,800,1300,1300,M,1.4)
H=lambda x,y:float(h(np.array([x]),np.array([y]))[0])
z0=H(-9,2)
if which=='day':
    shoot('f',dict(
     f1=dict(cam=move(dict(loc=(-26,-4,15),to=(14,90,8),lens=32),dict(loc=(-12,2,16),to=(20,96,9),lens=32)),vcam=move(dict(loc=(-20,-4,15),to=(6,90,9),lens=30),dict(loc=(-10,2,16),to=(10,96,9),lens=30)),keys=4),
     f2=dict(cam=move(dict(loc=(30,18,H(30,18)+1.7),to=(-4,60,9),lens=40),dict(loc=(24,22,H(24,22)+1.9),to=(-6,62,10),lens=40)),keys=4),
     f3=dict(cam=move(dict(loc=(-6,16,H(-6,16)+.55),to=(2,58,13),lens=35,fstop=5.6,focus=14),dict(loc=(-1,20,H(-1,20)+.55),to=(4,60,14),lens=35,fstop=5.6,focus=14)),keys=4)),spp=30)
if which=='crest':
    shoot('f',dict(
     f3=dict(cam=move(dict(loc=(-4,-1,H(-4,-1)+9),to=(1,60,8),lens=33),dict(loc=(-9,6,H(-9,6)+8),to=(2,62,8),lens=33)),vcam=move(dict(loc=(-3,-3,H(-4,-1)+11),to=(1,60,6),lens=30),dict(loc=(-7,4,H(-9,6)+10),to=(2,62,6),lens=30)),keys=4),
     f4=dict(cam=move(dict(loc=(-30,12,H(-30,12)+2.2),to=(6,52,8),lens=30),dict(loc=(-25,16,H(-25,16)+2.4),to=(8,56,8.5),lens=30)),keys=4),
     m6=dict(cam=move(dict(loc=(-10,-5,24),to=(0,200,10),lens=35),dict(loc=(-4,2,28),to=(-6,210,12),lens=35)),vcam=move(dict(loc=(-10,-5,24),to=(0,200,12),lens=30),dict(loc=(-4,2,28),to=(-6,210,14),lens=30)),keys=4)),spp=30)
if which=='slip':
    shoot('f',dict(f4=dict(cam=move(dict(loc=(-34,8,H(-34,8)+3.0),to=(6,54,7),lens=30),dict(loc=(-29,12,H(-29,12)+3.4),to=(8,58,7.5),lens=30)),keys=4)),spp=30)
if which=='vista':
    shoot('a',dict(a3=dict(cam=move(dict(loc=(20,6,H(20,6)+1.6),to=(-30,90,14),lens=38),dict(loc=(12,10,H(12,10)+2.2),to=(-34,96,14),lens=38)),keys=4),
     m6=dict(cam=move(dict(loc=(0,-3,22),to=(-30,200,16),lens=30),dict(loc=(6,8,26),to=(-36,210,18),lens=30)),vcam=move(dict(loc=(0,-3,22),to=(-20,200,18),lens=28),dict(loc=(4,8,26),to=(-24,210,20),lens=28)),keys=4)),spp=30)

if which in('night','storm'):
    bx,by=-26.,190.   # 雷の落ちる所（画面の左寄り・奥）
    if which=='night':
        if 'lit' in sys.argv:hdri('table_mountain_2_puresky','4k',.16,sun=(.3,-1,.1),clip=1.2);light('POINT',(bx,by-30,150),(0,0,0),5.5e5,6,(.72,.80,1));light('POINT',(bx+4,by-50,30),(0,0,0),5.0e4,3,(.80,.86,1))
        else:hdri('table_mountain_2_puresky','4k',.055,sun=(.3,-1,.1),clip=1.2);light('SUN',(-60,40,45),(0,0,0),.26,2,(.62,.74,1))
        w_=C.scene.world.node_tree;b_=next(q for q in w_.nodes if q.type=='BACKGROUND');e_=b_.inputs[0].links[0].from_socket;hs_=w_.nodes.new('ShaderNodeHueSaturation');hs_.inputs['Saturation'].default_value=.45;mm_=w_.nodes.new('ShaderNodeMix');mm_.data_type='RGBA';mm_.blend_type='MULTIPLY';mm_.inputs[0].default_value=1;mm_.inputs[7].default_value=(.55,.72,1.25,1);w_.links.new(e_,hs_.inputs['Color']);w_.links.new(hs_.outputs[0],mm_.inputs[6]);w_.links.new(mm_.outputs[2],b_.inputs[0])
        n='j1L' if 'lit' in sys.argv else 'j1'
        shoot('j',{n:dict(cam=lambda u:dict(loc=(-10,-5,23),to=(-2,120,26),lens=30),vcam=lambda u:dict(loc=(-10,-5,23),to=(-16,120,38),lens=26),keys=4,exp=0 if 'lit' in sys.argv else 1.3)},spp=40)
