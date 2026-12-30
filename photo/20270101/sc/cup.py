import sys,os;sys.path.insert(0,os.environ['PHOTO_LIB'])
from mz import *
import numpy as np
# 器の底のコイン。水を入れると、光が曲がって見えてくる（光の計算のとおり）
s=reset();hdri('lythwood_room','2k',.85,rot=120);random.seed(3)
tb=pbr('hinoki_planks',sc=.9,rough=-.05,tint=(.80,.62,.46));grid('table',3,3,1,1,tb)
m,t,o=nt('cer');p=prin(t,Roughness=.16);p.inputs['Base Color'].default_value=(.115,.155,.215,1);p.inputs['Coat Weight'].default_value=.7;p.inputs['Coat Roughness'].default_value=.05;g=N(t,'NewGeometry');n=N(t,'TexNoise',Scale=60,Detail=8);t.links.new(g.outputs['Position'],n.inputs['Vector']);r=ramp(t,(.35,(.055,.085,.135)),(.7,(.16,.21,.29)));t.links.new(n.outputs[0],r.inputs[0]);t.links.new(r.outputs[0],p.inputs['Base Color']);b=N(t,'Bump');b.inputs['Strength'].default_value=.12;b.inputs['Distance'].default_value=.002;t.links.new(n.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal']);t.links.new(p.outputs[0],o.inputs[0])
R=.050;dp=.046;fz=.008   # 内のり半径・深さ・底の高さ
lathe('cup',[(0,.0),(.030,.0),(.031,.002),(.032,.004),(.046,.010),(.0535,.022),(.0545,.040),(.0545,fz+dp-.001),(.0532,fz+dp+.0008),(.0512,fz+dp+.0006),(R,fz+dp-.0012),(R-.0002,fz+.012),(R-.003,fz+.004),(R-.008,fz+.0006),(R-.012,fz),(0,fz)],m,160)
# コイン（架空のもの）
g_,t,o=nt('gold');q=prin(t,Metallic=1,Roughness=.24);q.inputs['Base Color'].default_value=(.90,.58,.22,1);g=N(t,'TexCoord');n=N(t,'TexNoise',Scale=400,Detail=5);t.links.new(g.outputs['Object'],n.inputs['Vector']);b=N(t,'Bump');b.inputs['Strength'].default_value=.10;b.inputs['Distance'].default_value=.0004;t.links.new(n.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],q.inputs['Normal']);t.links.new(q.outputs[0],o.inputs[0])
cr=.0125;co=lathe('coin',[(0,0),(cr-.0003,0),(cr,.0003),(cr,.0016),(cr-.0003,.0019),(cr-.0012,.0019),(cr-.0016,.0014)]+[(cr-.0016-(cr-.0016-.0002)*i/60,.0014) for i in range(1,61)],g_,220)
for v in co.data.vertices:   # 模様: 日の出と波
    if v.co.z>.00138 and math.hypot(v.co.x,v.co.y)<cr-.0018:
        x,y=v.co.x/cr,v.co.y/cr;d=math.hypot(x,y+.12);a=math.atan2(y+.12,x);h=0
        if y>-.12:h=.0004 if d<.30 else (.00032 if .40<d<.80 and math.cos(a*16)>.15 else 0)
        else:h=.0003 if math.sin((y*9+.22*math.sin(x*11))*4)>.1 else 0
        v.co.z+=h
co.location=(.0,.0085,fz+.0001);co.rotation_euler=(0,0,.25)
W=glass('w',1.333,(.985,.995,1));na=150;nr=46;wm=None
def pour(u,k):
    global wm,st
    e=min(1,max(0,(u-.10)/.70));lv=.0006+(dp-.0050)*e;zz=fz+lv;amp=(.0009 if .1<u<.80 else .0009*math.exp(-(u-.8)*22) if u>=.8 else 0);tm=u*7
    if wm:D.objects.remove(wm);wm=None
    if st:D.objects.remove(st);st=None
    if e<=0:return
    sx,sy=.026,.024
    def f(x,y):d=math.hypot(x-sx,y-sy);return amp*(math.sin(d*700-tm*34)*math.exp(-d*38)+.35*noise.noise(Vector((x*70,y*70,tm*2.2))))
    def wall(z):z-=fz;return R+.0002 if z>.012 else R-.0002-.0118*max(0,1-z/.012)**2.2+.0002
    V=[(0,0,fz-.0002)];F=[];rings=[]
    for i in range(1,9):rings.append((wall(fz)*i/8,fz-.0002,0))
    for i in range(1,15):z=fz+(lv+.0007)*i/14;rings.append((wall(z),z,0))
    for i in range(nr):q=1-i/nr;rings.append(((R-.0003)*q if e>0 else 0,zz+.0007*max(0,(q-.95)/.05)**2,1))
    for r,z,w in rings:
        for j in range(na):a=2*math.pi*j/na;x,y=r*math.cos(a),r*math.sin(a);V.append((x,y,z+(f(x,y) if w else 0)))
    V.append((0,0,zz+f(0,0)));L=len(V)-1
    for j in range(na):F.append((0,1+(j+1)%na,1+j))
    for i in range(len(rings)-1):
        for j in range(na):A=1+i*na;F.append((A+j,A+(j+1)%na,A+na+(j+1)%na,A+na+j))
    A=1+(len(rings)-1)*na
    for j in range(na):F.append((A+j,A+(j+1)%na,L))
    wm=mesh('water',V,F,W)
    if .06<u<.80:   # 注がれる水のすじ
        n=70;P=[]
        for i in range(n+1):
            q=i/n;z=zz+.24*q;w=.0023*(1+.55*q**.5)*(1+.10*math.sin(q*42-tm*30)+.05*math.sin(q*97-tm*51))*(1+1.3*math.exp(-q*70));P.append((w,z))
        st=lathe('st',P,W,32)
        for v in st.data.vertices:v.co.x+=sx+.0008*math.sin(v.co.z*60+tm*3);v.co.y+=sy
st=None;light('AREA',(-.35,.35,.45),(0,0,.03),7,.28,(1,.93,.82));light('AREA',(.5,-.1,.35),(0,0,.03),2,.3,(.7,.85,1))
import mathutils
el=math.radians(33.2);yb=.0085+cr+.0085   # 手前のふちごしに見える底の点
dv=Vector((0,-math.cos(el),math.sin(el)));B_=Vector((0,yb,fz));cp=B_+dv*.42
pour(1,0)
shoot('n',dict(n1=dict(exp=.1,cam=move(dict(loc=tuple(cp),to=(0,.004,fz+.030),lens=70,fstop=9,focus=.40),dict(loc=tuple(cp),to=(0,.004,fz+.030),lens=70,fstop=9,focus=.40)),vcam=move(dict(loc=tuple(cp),to=(0,.004,fz+.030),lens=70,fstop=9,focus=.40),dict(loc=tuple(cp),to=(0,.004,fz+.030),lens=70,fstop=9,focus=.40)),nk=48,anim=True,pre=pour)),spp=48)
