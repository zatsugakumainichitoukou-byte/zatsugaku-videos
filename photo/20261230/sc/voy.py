from common import *
# ボイジャー（形は公開資料をもとに自作）。単位m。皿の向き=+z 側
s=reset();random.seed(8)
w=C.scene.world.node_tree;w.nodes.clear();o=w.nodes.new('ShaderNodeOutputWorld');b=N(w,'Background');g=N(w,'TexCoord');n=N(w,'TexNoise',Scale=1.6,Detail=3);w.links.new(g.outputs['Generated'],n.inputs['Vector']);r=ramp(w,(.35,(0,0,0)),(.7,(.030,.034,.042)));w.links.new(n.outputs[0],r.inputs[0]);lp_=N(w,'LightPath');mu=N(w,'Math',operation='SUBTRACT');mu.inputs[0].default_value=1;w.links.new(lp_.outputs['Is Camera Ray'],mu.inputs[1]);w.links.new(mu.outputs[0],b.inputs['Strength']);w.links.new(r.outputs[0],b.inputs[0]);w.links.new(b.outputs[0],o.inputs[0])
wh=flat('white',(.78,.77,.74),.55);dk=flat('dark',(.02,.02,.022),.45);al=flat('alu',(.55,.55,.56),.35,1);gold=flat('au',(.95,.62,.24),.22,1);blk=flat('mli',(.012,.012,.014),.28)
def crumple(m,sc,st):   # 断熱シートのしわ
    t=m.node_tree;p=t.nodes[m['p']];g=N(t,'TexCoord');v=N(t,'TexVoronoi',Scale=sc);v.feature='DISTANCE_TO_EDGE';q=N(t,'TexNoise',Scale=sc*.7,Detail=5);t.links.new(g.outputs['Object'],q.inputs['Vector']);t.links.new(q.outputs['Color'],v.inputs['Vector']) if 0 else t.links.new(g.outputs['Object'],v.inputs['Vector']);a=N(t,'Math',operation='ADD');t.links.new(v.outputs[0],a.inputs[0]);t.links.new(q.outputs[0],a.inputs[1]);b=N(t,'Bump');b.inputs['Strength'].default_value=st;b.inputs['Distance'].default_value=.03;t.links.new(a.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal'])
crumple(gold,9,.9);crumple(blk,7,1.)
# 皿（直径3.7m）
f_=1.0;R=1.85;pr=[(.0,0.)]+[(R*i/40,(R*i/40)**2/(4*f_)) for i in range(1,41)];pr+=[(R+.012,pr[-1][1]+.01)]+[(r+.004,z-.035-.02*(1-r/R)) for r,z in reversed(pr[1:])]+[(0,-.055)]
D1=lathe('dish',pr,wh,160);T=Matrix.Translation((0,0,.55))
def tr(o,M=T):o.matrix_world=M@o.matrix_world;return o
P=[D1]
def cy(*a,**k):o=cyl('c',*a,**k);P.append(o);return o
def bx(*a,**k):o=box('b',*a,**k);P.append(o);return o
for i in range(3):   # 副鏡の支え
    a=2*math.pi*i/3+.3;cy((1.0*math.cos(a),1.0*math.sin(a),.27),(.20*math.cos(a),.20*math.sin(a),1.02),.018,wh,10)
P.append(lathe('sub',[(0,.98),(.26,1.02),(.27,1.05),(.20,1.13),(.08,1.18),(0,1.19)],wh,48));cy((0,0,0),(0,0,.34),.11,wh);P.append(lathe('horn',[(0,.33),(.12,.33),(.17,.46),(.15,.46),(.10,.36),(0,.36)],al,32))
for i in range(20):   # 皿の裏の骨
    a=2*math.pi*i/20;[cy((q*math.cos(a),q*math.sin(a),q*q/4-.055),((q+.24)*math.cos(a),(q+.24)*math.sin(a),(q+.24)**2/4-.055),.012,wh,6) for q in(.55,.79,1.03,1.27,1.51)]
for i in range(10):   # 十角形の本体
    a=2*math.pi*(i+.5)/10;o=bx((.52,.10,.44),(.80*math.cos(a),.80*math.sin(a),-.42),(blk if i not in(2,7) else dk),a+math.pi/2,bev=.02)
    if i in(1,4,6,9):
        for k in range(6):bx((.44,.012,.045),(.86*math.cos(a),.86*math.sin(a),-.59+k*.066),(al if i%2 else wh),a+math.pi/2,bev=.002)
P.append(lathe('ring',[(.0,-.18),(.78,-.18),(.86,-.20),(.86,-.23),(.78,-.23),(0,-.23)],blk,10));P.append(lathe('bot',[(.0,-.62),(.82,-.62),(.84,-.64),(.78,-.68),(0,-.68)],blk,10));cy((0,0,-.68),(0,0,-.95),.30,gold,40,r2=.24)
# 黄金のレコードのふた
a=2*math.pi*7.5/10;d=Vector((math.cos(a),math.sin(a),0));rc=cy(d*.862+Vector((0,0,-.42)),d*.885+Vector((0,0,-.42)),.19,gold if 0 else flat('rec',(1.,.70,.28),.16,1),64)
for i in range(6):   # 足の骨組み
    a=2*math.pi*i/6;b_=2*math.pi*(i+.5)/6;cy((.62*math.cos(a),.62*math.sin(a),-.66),(.40*math.cos(b_),.40*math.sin(b_),-1.25),.018,al,8);cy((.62*math.cos(a),.62*math.sin(a),-.66),(.40*math.cos(b_-math.pi/3),.40*math.sin(b_-math.pi/3),-1.25),.018,al,8)
def truss(A,B,r0,n,m=al,t=.008):   # 三角の骨組みの腕
    A,B=Vector(A),Vector(B);d=(B-A).normalized();u=d.cross(Vector((0,0,1)) if abs(d.z)<.9 else Vector((1,0,0))).normalized();v=d.cross(u);Q=[]
    for i in range(n+1):Q.append([A+(B-A)*i/n+(u*math.cos(k*2.0944)+v*math.sin(k*2.0944))*r0 for k in range(3)])
    for k in range(3):cy(Q[0][k],Q[-1][k],t,m,6)
    for i in range(n):
        for k in range(3):cy(Q[i][k],Q[i][(k+1)%3],t*.6,m,5);cy(Q[i][k],Q[i+1][(k+1)%3],t*.6,m,5)
truss((-.8,0,-.45),(-12.5,1.2,-.1),.12,40,flat('fg',(.75,.70,.58),.5),.007);bx((.16,.16,.14),(-6.6,.62,-.28),gold);bx((.18,.18,.16),(-12.6,1.2,-.1),gold)   # 磁力計
truss((.8,0,-.45),(3.1,-.3,-.62),.10,8);   # 観測機器の腕
S0=Vector((3.25,-.32,-.62));cy(S0+Vector((0,0,-.35)),S0+Vector((0,0,.30)),.07,al);bx((.5,.35,.30),S0+Vector((.12,0,-.42)),blk);bx((.35,.3,.25),S0+Vector((.05,0,.36)),wh)
cy(S0+Vector((.0,-.12,-.42)),S0+Vector((.02,-1.02,-.40)),.105,wh);cy(S0+Vector((.02,-1.02,-.40)),S0+Vector((.02,-1.03,-.40)),.09,dk);cy(S0+Vector((.30,-.12,-.42)),S0+Vector((.32,-.62,-.41)),.08,wh);cy(S0+Vector((.32,-.62,-.41)),S0+Vector((.32,-.63,-.41)),.07,dk);cy(S0+Vector((.12,-.10,-.1)),S0+Vector((.12,-.62,-.1)),.25,gold,40);bx((.22,.4,.2),S0+Vector((-.2,.1,-.3)),gold)
truss((0,.8,-.5),(.35,2.6,-.85),.09,6)   # 原子力電池
for i in range(3):
    a=Vector((.35+.02*i,2.5+.62*i,-.85-.10*i));d=Vector((.03,.56,-.09));cy(a,a+d,.155,dk,24)
    for k in range(6):
        q=2*math.pi*k/6;n_=Vector((math.cos(q),0,math.sin(q)));V=[a+n_*.15,a+d+n_*.15,a+d+n_*.21,a+n_*.21];P.append(mesh('fin',[tuple(x) for x in V],[(0,1,2,3)],dk,False))
for sx in(-1,1):cy((.3*sx,-.75,-.6),(4.6*sx,-6.5,-2.2),.007,al,6)   # アンテナ
RT=Matrix.Rotation(math.radians(128),4,'X')@Matrix.Rotation(math.radians(25),4,'Z')
C.view_layer.update()
for o in P:o.matrix_world=RT@o.matrix_world
light('SUN',(3.5,-6,3.2),(0,0,0),5.5,.3,(1,.97,.92));light('AREA',(-7,2,-3),(0,0,0),160,5,(.45,.6,1))
shoot('v',dict(
 v1=dict(cam=move(dict(loc=(3.4,-6.6,1.5),to=(.35,0,.1),lens=36,fstop=8,focus=7),dict(loc=(.8,-7.0,2.2),to=(.2,0,.0),lens=36,fstop=8,focus=7)),vcam=move(dict(loc=(3.0,-8.4,1.8),to=(.2,0,.1),lens=36),dict(loc=(1.0,-8.8,2.4),to=(.1,0,.1),lens=36)),keys=5),
 v2=dict(exp=.35,cam=move(dict(loc=(1.9,.5,3.7),to=(.05,.1,-.05),lens=36),dict(loc=(.7,1.4,4.0),to=(.05,.1,-.05),lens=36)),keys=5),
 v3=dict(cam=move(dict(loc=(-9,-13,4),to=(2.5,3,-1),lens=40),dict(loc=(-15,-22,7),to=(3.5,3,-1.5),lens=40)),keys=5)),spp=40)
