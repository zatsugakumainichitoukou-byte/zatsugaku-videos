from common import *
which=sys.argv[1];s=reset();random.seed(12)
if which=='foot':   # 泥に残った恐竜の足あと（夜明け前）
    night(hor=(.050,.042,.056),zen=(.005,.010,.026),amb=3.2,stars=starhdr(200) if 0 else None);md=pbr('brown_mud_dry',sc=1.7,disp=.022,wet=.75,nor=1.3,tint=(.85,.75,.68))
    ST=[(-.34,1.55,.10),(.36,3.05,-.06),(-.30,4.7,.07),(.40,6.4,-.02),(-.24,8.2,.08),(.44,10.1,.0),(-.2,12.2,.05)];sz=.52
    def seg(px,py,ax,ay,bx,by,r0,r1):
        dx,dy=bx-ax,by-ay;u=max(0,min(1,((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy)));return math.hypot(px-ax-u*dx,py-ay-u*dy)-(r0+(r1-r0)*u)
    def pr(x,y):   # 三本指。負=中
        d=9
        for k in(-1,0,1):
            a=k*.62;L=.60 if k==0 else .50;ox=.05*k;d2=seg(x,y,ox,.02,ox+math.sin(a)*L*.72,.02+math.cos(a)*L*.72,.088,.066);d2=min(d2,seg(x,y,ox+math.sin(a)*L*.72,.02+math.cos(a)*L*.72,ox+math.sin(a)*L*1.05,.02+math.cos(a)*L*1.05,.060,.006));k_=.045;h=max(k_-abs(d-d2),0)/k_;d=min(d,d2)-h*h*k_*.25
        d2=math.hypot(x*1.05,(y+.10)*.86)-.125;k_=.07;h=max(k_-abs(d-d2),0)/k_;return min(d,d2)-h*h*k_*.25
    def H(x,y):
        v=.10*nf(x*.12,y*.12,1,3)*min(1,max(0,y-1)/14)+.018*nf(x*.9,y*.9,4,4)+.006*nf(x*5,y*5,2,3)
        for fx,fy,ro in ST:
            if abs(x-fx)<.95 and abs(y-fy)<1.05:
                c,q=math.cos(ro),math.sin(ro);X,Y=(x-fx)*c+(y-fy)*q,-(x-fx)*q+(y-fy)*c;d=pr(X/sz*.62,Y/sz*.62)*sz/.62;d+=.012*nf(x*7,y*7,8,3)
                k=max(0,min(1,.5-d/.085));v+=-.070*k*k*(3-2*k)+.030*math.exp(-((d-.050)/.040)**2)
        return v
    grid('g',8,14,900,1500,md,H,(0,6.4,0));grid('far',120,110,400,360,md,lambda x,y:H(x,y)-.05-(0 if y>13.2 or abs(x)>3.9 else .5)+max(0,y-45)*.012*(1+nf(x*.03,y*.03,1,3)),(0,62,0))
    wt=flat('wt',(.012,.013,.012),.02);t=wt.node_tree;t.nodes[wt['p']].inputs['IOR'].default_value=1.333;grid('w',120,110,2,2,wt,None,(0,60,-.052))
    fn=imp('fern_02')
    for i in range(420):
        x=random.choice((-1,1))*random.uniform(2.6,17);y=random.uniform(4,34);h=H(x,y)
        if h<-.04:continue
        put(random.choice(fn),(x,y,h-.03),random.random()*6.28,random.uniform(1.2,2.8),center=True)
    tr=imp('dead_quiver_trunk') if os.path.exists(AS+'dead_quiver_trunk') else None
    light('SUN',(5,16,3.2),(0,0,0),.55,2,(1,.74,.60));light('AREA',(-3,-1,4),(0,3,0),60,4,(.5,.65,1))
    shoot('i',dict(i2=dict(exp=.55,cam=move(dict(loc=(.55,-.45,1.02),to=(-.05,4.2,.05),lens=27,fstop=5.6,focus=2.6),dict(loc=(-.25,.15,.92),to=(.05,5.2,.12),lens=27,fstop=5.6,focus=2.6)),vcam=move(dict(loc=(.2,-.65,1.35),to=(0,3.1,.10),lens=27,fstop=5.6,focus=2.7),dict(loc=(-.1,-.2,1.2),to=(0,3.9,.25),lens=27,fstop=5.6,focus=2.7)),keys=4)),spp=48)
elif which=='tool':   # 石を割って作った道具
    hdri('qwantani_moonrise_puresky','4k',.25,rot=30);sd=pbr('dry_ground_01',sc=1.3,disp=.02,nor=1.3);H=lambda x,y:.03*nf(x*1.2,y*1.2,1,4);grid('g',5,5,900,900,sd,H,(0,1.,0));random.seed(21)
    m=pbr('dark_rock',sc=.16,box=True,nor=1.6,rough=.22,tint=(2.5,2.15,1.8),spec=.3)
    def core(sd,sx=1.25,sy=.9,sz=.62,nfl=30):   # 川石を割り欠いた形（浅くえぐれた面の集まり）
        random.seed(sd);S=[]
        for _ in range(nfl):
            a=Vector((random.gauss(0,1),random.gauss(0,1),random.gauss(0,.8))).normalized();S.append((a,random.uniform(.62,.95),random.uniform(1.6,3.5)))
        def f(v):
            d=v.normalized();r=1+.06*nf(d.x*1.3+sd,d.y*1.3,d.z*1.3,3)
            for a,h,R_ in S:
                c=a*(h+R_);bq=d.dot(c);k=bq*bq-(c.length_squared-R_*R_)
                if bq>0 and k>0:r=min(r,max(.3,bq-math.sqrt(k)))
            r*=1+.012*nf(d.x*9,d.y*9,d.z*9+sd,4);return Vector((d.x*r*sx,d.y*r*sy,d.z*r*sz))
        return f
    X=[ico('c',.062,7,m,core(3)),ico('c',.052,7,m,core(8,1.1,1.,.66)),ico('c',.03,6,m,core(11,1.5,1.,.22,14))]
    X[0].data.transform(Matrix.Scale(.062,4)) if 0 else 0
    for o in X:
        for v in o.data.vertices:v.co=v.co*{0:.062,1:.052,2:.032}[X.index(o)]
        o.data.shade_smooth();o.hide_render=True
    put(X[0],(0,.02,H(0,.02)+.030),.5,1,(.15,.1));put(X[1],(.17,.13,H(.17,.13)+.024),2.1,1,(-.1,.2));random.seed(5)
    for i in range(60):x=random.gauss(.02,.17);y=random.gauss(.06,.16);put(X[2],(x,y,H(x,y)+.004),random.random()*6,random.uniform(.18,.95),(random.uniform(-.3,.3),random.uniform(-.3,.3)))
    R=imp('namaqualand_boulder_02')+imp('namaqualand_boulder_05')
    for i in range(26):
        x=random.uniform(-1.3,1.3);y=random.uniform(.35,2.6);k=random.choice(R);put(k,(x,y,H(x,y)-.02),random.random()*6,random.uniform(.04,.22)/max(k.dimensions),center=True)
    light('SUN',(-6,3.4,1.9),(0,0,0),4.2,1.0,(1,.70,.42));light('AREA',(.8,-.6,.7),(0,0,0),1.2,.6,(.5,.65,1))
    shoot('k',dict(k4=dict(exp=.15,cam=move(dict(loc=(.22,-.52,.20),to=(.05,.06,.02),lens=52,fstop=5.6,focus=.62),dict(loc=(-.10,-.50,.17),to=(.05,.06,.02),lens=52,fstop=5.6,focus=.60)),keys=4)),spp=48)
else:   # どこまでも続く森の幹
    hdri('snowy_forest','2k',1.15,rot=0);bk=pbr('japanese_cedar_bark',sc=1,nor=1.6,tint=(.62,.62,.64),coord='UV');sm=snowmat(2.,.05);H=lambda x,y:.30*nf(x*.09,y*.09,1,3)+.03*nf(x*.9,y*.9,3,3)
    grid('g',150,150,620,620,sm,H,(0,70,0));K=[]
    for k in range(6):
        V=[];F=[];n=26;h=16
        for j in range(61):
            z=h*(j/60)**1.4;cx=.14*nf(z*.09,k*7,1,2);cy=.14*nf(z*.09,k*7,9,2);r=.17*(1-.45*z/h)+.12*math.exp(-z*3.2)
            for i in range(n):a=2*math.pi*i/n;q=r*(1+.07*nf(math.cos(a)*1.6+k,math.sin(a)*1.6,z*.9,4));V.append((cx+q*math.cos(a),cy+q*math.sin(a),z-.25))
        for j in range(60):
            for i in range(n):F.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
        o=mesh('tk',V,F,bk);uv=o.data.uv_layers.new();
        for p_ in o.data.polygons:
            for l_ in p_.loop_indices:
                vi=o.data.loops[l_].vertex_index;jj,ii=divmod(vi,n);ff=p_.index%n;ii=ii if not(ff==n-1 and ii==0) else n;uv.data[l_].uv=(ii/n+.17*k,16*(jj/60)**1.4/1.25+.3*k)
        o.hide_render=True;K.append(o)
    bk2=[o for o in imp('dead_tree_trunk')] if 0 else [];P={}
    c=0
    for i in range(60000):
        x=random.uniform(-62,62);y=random.uniform(1.6,140)
        if abs(x)>12+y*.75 or (abs(x)<.75 and y<7):continue
        q=(int(x/1.3),int(y/1.3));r=1.25+max(0,(9-y))*.09
        if any((x-a)**2+(y-b)**2<r*r for i_ in(-1,0,1) for j_ in(-1,0,1) for a,b in P.get((q[0]+i_,q[1]+j_),())):continue
        P.setdefault(q,[]).append((x,y));put(random.choice(K),(x,y,H(x,y)),random.random()*6.28,random.uniform(.55,1.45),(random.gauss(0,.016),random.gauss(0,.016)));c+=1
        if c>5200:break
    print('trunks',c);br=imp('dry_branches_medium_01')
    for i in range(150):x=random.uniform(-9,9);y=random.uniform(1.5,24);put(random.choice(br),(x,y,H(x,y)+.01),random.random()*6.28,random.uniform(.5,1.2),center=True)
    for (x,y) in [q for v in P.values() for q in v if q[1]<30 and abs(q[0])<20]:   # 枯れ枝
        for _ in range(random.randint(2,6)):
            a=random.random()*6.28;h=random.uniform(1.6,7);put(random.choice(br),(x+.12*math.cos(a),y+.12*math.sin(a),H(x,y)+h),a,random.uniform(.5,1.3),(random.uniform(-.5,.5),random.uniform(-.6,.2)),center=True)
    light('SUN',(-14,-4,20),(0,0,0),1.5,4,(1,.95,.88))
    z0=H(0,0);shoot('l',dict(l3=dict(exp=.55,cam=move(dict(loc=(-.45,-.6,z0+1.55),to=(-.5,12,z0+2.2),lens=26,fstop=8,focus=5),dict(loc=(.35,1.5,z0+1.5),to=(1.6,14,z0+2.3),lens=26,fstop=8,focus=5)),keys=6)),spp=36)
