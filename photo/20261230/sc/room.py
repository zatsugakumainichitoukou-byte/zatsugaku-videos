from common import *
# 冬の日ざしが入る木の部屋
s=reset();random.seed(5);hdri('snowy_field','2k',.55,rot=20);fl=pbr('wood_table_worn',sc=1.7,rough=-.05) if 0 else pbr('brown_planks_03',sc=1.5,disp=.0,rough=-.12,tint=(1.05,.9,.75));grid('fl',7,7,2,2,fl,None,(0,1.5,0))
wl=flat('wall',(.72,.68,.62),.9);fr=flat('fr',(.62,.58,.52),.5)
x0=-1.9
for a,b,c,d in((-2,.55,0,2.6),(1.75,5,0,2.6),(.55,1.75,0,.55),(.55,1.75,2.05,2.6)):box('w',(.16,b-a,d-c),(x0,(a+b)/2,(c+d)/2),wl,bev=0)
box('bw',(7,.1,2.6),(1.6,3.6,1.3),wl,bev=0);box('ce',(7,7,.1),(1.6,1.5,2.65),wl,bev=0);box('sk',(7,.03,.10),(1.6,3.54,.05),fr)
for y in(.57,.95,1.35,1.73):box('m',(.05,.045,1.5),(x0,y,1.3),fr)
for z in(.57,1.05,1.55,2.03):box('m',(.05,1.2,.045),(x0,1.15,z),fr)
box('sill',(.34,1.36,.05),(x0+.12,1.15,.54),fr)
def cur(x,y0,y1):   # うすいカーテン
    m,t,o=nt('cu');d=N(t,'BsdfDiffuse');d.inputs[0].default_value=(.86,.82,.74,1);tr=N(t,'BsdfTranslucent');tr.inputs[0].default_value=(.9,.85,.75,1);q=N(t,'MixShader');q.inputs[0].default_value=.6;t.links.new(d.outputs[0],q.inputs[1]);t.links.new(tr.outputs[0],q.inputs[2]);t.links.new(q.outputs[0],o.inputs[0]);n=160;V=[];F=[]
    for j in range(13):
        for i in range(n+1):u=i/n;V.append((x+.035*math.sin(u*38+.3*j*.2)*(1+.05*j)+.01*nf(u*6,j*.4,1,3),y0+(y1-y0)*u,.12+2.2*j/12))
    for j in range(12):
        for i in range(n):a=j*(n+1)+i;F.append((a,a+1,a+n+2,a+n+1))
    mesh('cu',V,F,m)
cur(x0+.22,.12,.52);cur(x0+.22,1.80,2.25)
ch=imp('WoodenChair_01') if os.path.exists(AS+'WoodenChair_01') else imp('wooden_stool_01');put(ch,(.75,2.75,0),2.2,1);put(imp('potted_plant_01'),(-1.45,2.75,0),.4,1);put(imp('book_encyclopedia_set_01'),(.17,2.48,.46),.9,.8) if 0 else 0
l=light('SUN',(-6,-.9,3.6),(0,1.2,0),15,.6,(1,.86,.66));light('AREA',(x0+.2,1.15,1.3),(0,1.2,.6),14,1.2,(.85,.92,1))
shoot('d',dict(d1=dict(exp=.25,cam=move(dict(loc=(1.55,-.55,.62),to=(-.55,1.75,.35),lens=30,fstop=4,focus=2.4),dict(loc=(1.05,-.35,.55),to=(-.75,1.75,.35),lens=30,fstop=4,focus=2.2)),keys=4)),spp=60)
