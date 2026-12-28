from common import *
# 雪原・もみの木・灯りのついた小屋。+y は方角142（オリオン座の方）
which=sys.argv[1];s=reset();random.seed(6);night()
def H(x,y):
    d=math.hypot(x,y);v=.55*nf(x*.05,y*.05,3,3)+.10*nf(x*.32,y*.32,7,3)+.022*nf(x*1.1+.4*y,y*.5,2,4);b=max(0,(y-55)/60)**1.5*9*(1+.5*nf(x*.02,2,2,3));return v*(.35+.65*min(1,d/12))+b
if which!='macro':grid('g',170,190,680,760,snowmat(2.4,.05),H,(0,75,0))
grid('g2',14,14,420,420,snowmat(1.6,.018 if which=='macro' else .035,spark=2.5 if which=='macro' else 1.),lambda x,y:H(x,y)+.004+(.014*nf(x*5,y*5,1,4) if which=='macro' else 0),(0,5.5,0))
T=firs(2);P=[]
def tree(x,y,q):put(random.choice(T),(x,y,H(x,y)-.15),random.random()*6.28,q,center=True)
for i in range(260):   # 奥の森
    x=random.uniform(-70,70);y=random.uniform(46,100)
    if any((x-a)**2+(y-b)**2<9 for a,b in P):continue
    P.append((x,y));tree(x,y,random.uniform(.75,1.35))
for x,y,q in((-13,25,1.15),(-16.5,29,1.3),(-10.5,33,1.),(-20,22,1.2),(16,30,1.2),(19.5,26,1.05),(13.5,37,1.1),(23,33,1.3)):tree(x,y,q)
if which=='macro':light('SUN',(-6,26,7),(0,0,0),2.2,.5,(.72,.83,1))
else:light('SUN',(-30,-22,26),(0,20,0),.62,.6,(.66,.78,1))
if which=='cab':
    rs=flat('rs',(.80,.84,.90),.75);t=rs.node_tree;p=t.nodes[rs['p']];g=N(t,'TexCoord');n=N(t,'TexNoise',Scale=2.2,Detail=9,Roughness=.55);t.links.new(g.outputs['Object'],n.inputs['Vector']);b=N(t,'Bump');b.inputs['Strength'].default_value=.45;b.inputs['Distance'].default_value=.10;t.links.new(n.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal'])
    log=pbr('brown_planks_03',sc=1.6,box=True,tint=(.55,.42,.34));cx,cy=1.2,17;z=H(cx,cy)-.1
    for i in range(12):   # 丸太の壁
        h=z+.11+i*.21
        for y0 in(-2.,2.):
            if y0<0 and 3<=i<=7:
                for a,b in((-3.1,-1.55),(-.35,.75),(1.95,3.1)):cyl('l',(cx+a,cy+y0,h),(cx+b,cy+y0,h),.108,log)
            else:cyl('l',(cx-3.1,cy+y0,h),(cx+3.1,cy+y0,h),.108,log)
        for x0 in(-2.8,2.8):cyl('l',(cx+x0,cy-2.3,h+.1),(cx+x0,cy+2.3,h+.1),.108,log)
    for sx in(-1,1):   # 屋根と雪
        a=math.radians(38)
        for nm_,th,of,mt in(('rf',.10,0,log),('sn',.30,.19,rs)):
            n_=48;V=[];F=[];W2=3.7;Lr=3.15
            for j in range(n_+1):
                for i in range(n_+1):
                    u=j/n_*Lr;x=(i/n_*2-1)*W2;e=1-max(abs(i/n_*2-1)**14,(j/n_)**14) if nm_=='sn' else 1
                    k=of+(th*.5*(e**.5)*(1+.25*nf(x*.6,u*.8,sx,3)) if nm_=='sn' else th/2);V.append((cx+x,cy+sx*(u*math.cos(a)-k*math.sin(a)*-1),z+2.75+ (3.0-0)*math.sin(a)*.72+.35-u*math.sin(a)+k*math.cos(a)))
            for j in range(n_):
                for i in range(n_):q=j*(n_+1)+i;F.append((q,q+1,q+n_+2,q+n_+1))
            mesh(nm_,V,F,mt)
    for x0 in(-2.8,2.8):   # 妻の三角
        mesh('gb',[(cx+x0,cy-2.05,z+2.6),(cx+x0,cy+2.05,z+2.6),(cx+x0,cy,z+4.35)],[(0,1,2)],log,False)
    glow=emis('win',(1,.50,.17),1.05);wd=flat('frame',(.12,.07,.04),.6)
    for a in(-.95,1.35):
        box('w',(1.12,.02,.98),(cx+a,cy-1.98,z+1.25),glow,bev=0);box('v',(.05,.07,1.0),(cx+a,cy-2.03,z+1.25),wd);box('h',(1.12,.07,.05),(cx+a,cy-2.03,z+1.25),wd)
        for dx in(-.58,.58):box('s',(.09,.12,1.12),(cx+a+dx,cy-2.04,z+1.25),wd)
        for dz in(-.52,.52):box('s',(1.25,.14,.09),(cx+a,cy-2.05,z+1.25+dz),wd)
        box('sl',(1.2,.16,.08),(cx+a,cy-2.08,z+.86),snowmat(1,.0),bev=.03)
        light('AREA',(cx+a,cy-2.15,z+1.25),(cx+a,cy-6,z+.2),42,.9,(1,.60,.28))
    light('AREA',(cx+.2,cy-.5,z+1.4),(cx+.2,cy-3,z+1),20,1,(1,.6,.3))
    for i in range(14):pass
    z0=H(0,0)
    shoot('s',dict(s3=dict(exp=1.3,cam=move(dict(loc=(-3.2,1.6,z0+1.35),to=(.6,17,z0+3.4),lens=30,fstop=8,focus=15),dict(loc=(-1.6,3.6,z0+1.30),to=(.9,17,z0+3.1),lens=30,fstop=8,focus=13)),vcam=move(dict(loc=(-2.4,1.0,z0+1.35),to=(1.0,17,z0+4.6),lens=36),dict(loc=(-1.2,2.4,z0+1.30),to=(1.1,17,z0+4.4),lens=36)),keys=4)),spp=40)
elif which=='macro':
    shoot('s',dict(
     s4=dict(exp=1.5,cam=move(dict(loc=(.2,1.6,H(.2,1.95)+.17),to=(.28,1.98,H(.28,1.98)+.01),lens=60,fstop=4,focus=.40),dict(loc=(.42,1.68,H(.42,1.95)+.17),to=(.46,2.06,H(.46,2.06)+.01),lens=60,fstop=4,focus=.40)),keys=4)),spp=48)
else:
    z0=H(0,0)
    shoot('s',dict(
     s1=dict(exp=1.3,cam=move(dict(loc=(-1.0,-.5,z0+1.1),to=(-.6,20,z0+9.0),lens=21,fstop=8,focus=9),dict(loc=(.8,2.2,z0+1.25),to=(1.4,20,z0+11.5),lens=21,fstop=8,focus=9)),vcam=move(dict(loc=(0,-.5,z0+1.2),to=(0,20,z0+12.0),lens=24),dict(loc=(0,1.5,z0+1.3),to=(0,20,z0+14),lens=24)),keys=4),
     s2=dict(exp=1.3,cam=move(dict(loc=(6,4,z0+.9),to=(-14,27,z0+7.5),lens=27,fstop=8,focus=12),dict(loc=(3.2,5.4,z0+1.1),to=(-14,27,z0+9),lens=27,fstop=8,focus=12)),keys=4)),spp=40)
